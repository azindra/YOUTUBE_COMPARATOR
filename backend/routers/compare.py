from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import asyncio
import httpx
import json
from services.youtube import get_full_channel_data
from services.analyzer import compute_channel_metrics, find_content_gaps

router = APIRouter()

OLLAMA_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "llama3.2"

class CompareRequest(BaseModel):
    channel_a_url: str
    channel_b_url: str

def build_prompt(channel_a, metrics_a, channel_b, metrics_b, gaps):
    return f"""You are a YouTube strategy expert. Compare these two channels and return ONLY a valid JSON object, no extra text.

Channel A: {channel_a['name']}
- Subscribers: {channel_a['subscriber_count']:,}
- Avg Views: {metrics_a['avg_views_per_video']:,.0f}
- Engagement Rate: {metrics_a['avg_engagement_rate']}%
- Upload Frequency: {metrics_a['upload_frequency_per_week']} per week
- Top Topics: {', '.join(metrics_a['top_topics'][:5])}
- Health Score: {metrics_a['channel_health_score']}

Channel B: {channel_b['name']}
- Subscribers: {channel_b['subscriber_count']:,}
- Avg Views: {metrics_b['avg_views_per_video']:,.0f}
- Engagement Rate: {metrics_b['avg_engagement_rate']}%
- Upload Frequency: {metrics_b['upload_frequency_per_week']} per week
- Top Topics: {', '.join(metrics_b['top_topics'][:5])}
- Health Score: {metrics_b['channel_health_score']}

Content Gaps: {json.dumps(gaps[:5])}

Return ONLY this JSON structure with no markdown, no explanation, just the raw JSON:
{{
  "channel_a": {{
    "strengths": ["strength 1", "strength 2", "strength 3"],
    "weaknesses": ["weakness 1", "weakness 2"],
    "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3"]
  }},
  "channel_b": {{
    "strengths": ["strength 1", "strength 2", "strength 3"],
    "weaknesses": ["weakness 1", "weakness 2"],
    "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3"]
  }},
  "verdict": "One paragraph comparing both channels and what each should do next.",
  "winner_engagement": "channel_a",
  "winner_consistency": "channel_b",
  "winner_growth": "channel_a"
}}"""

async def get_ai_insights(channel_a, metrics_a, channel_b, metrics_b, gaps):
    prompt = build_prompt(channel_a, metrics_a, channel_b, metrics_b, gaps)
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            res = await client.post(OLLAMA_URL, json={
                "model": OLLAMA_MODEL,
                "prompt": prompt,
                "stream": False
            })
            res.raise_for_status()
            response_text = res.json().get("response", "")
            start = response_text.find("{")
            end = response_text.rfind("}") + 1
            if start == -1 or end == 0:
                raise ValueError("No JSON found in response")
            json_str = response_text[start:end]
            return json.loads(json_str)
    except Exception as e:
        return {
            "verdict": f"AI analysis unavailable: {str(e)}. Make sure Ollama is running and llama3.2 is downloaded.",
            "winner_engagement": "tie",
            "winner_consistency": "tie",
            "winner_growth": "tie",
            "channel_a": {
                "strengths": ["Data analyzed successfully"],
                "weaknesses": ["Run: ollama pull llama3.2 to enable AI insights"],
                "suggestions": ["Start Ollama and pull llama3.2 model"]
            },
            "channel_b": {
                "strengths": ["Data analyzed successfully"],
                "weaknesses": ["Run: ollama pull llama3.2 to enable AI insights"],
                "suggestions": ["Start Ollama and pull llama3.2 model"]
            }
        }

@router.post("/compare")
async def compare_channels(body: CompareRequest):
    try:
        channel_a, channel_b = await asyncio.gather(
            get_full_channel_data(body.channel_a_url),
            get_full_channel_data(body.channel_b_url)
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to fetch channel data: {str(e)}")

    try:
        metrics_a = compute_channel_metrics(channel_a)
        metrics_b = compute_channel_metrics(channel_b)
        content_gaps = find_content_gaps(channel_a, channel_b)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to analyze: {str(e)}")

    ai_insights = await get_ai_insights(
        channel_a, metrics_a,
        channel_b, metrics_b,
        content_gaps
    )

    return {
        "channel_a": channel_a,
        "channel_b": channel_b,
        "metrics_a": metrics_a,
        "metrics_b": metrics_b,
        "content_gaps": content_gaps,
        "ai_insights": ai_insights
    }