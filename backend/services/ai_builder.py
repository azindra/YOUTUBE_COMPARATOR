import httpx
import json
from models.channel import ChannelData
from models.comparison import ChannelMetrics, ContentGap

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3.2"

def build_prompt(channel_a: dict, metrics_a: dict, channel_b: dict, metrics_b: dict, content_gaps: list) -> str:
    return f"""You are a YouTube strategy expert. Compare these two channels and return ONLY valid JSON, no other text.

Channel A: {channel_a.get('name')}
- Subscribers: {channel_a.get('subscriber_count')}
- Avg Engagement Rate: {metrics_a.get('avg_engagement_rate')}%
- Avg Views per Video: {metrics_a.get('avg_views_per_video')}
- Upload Frequency: {metrics_a.get('upload_frequency_per_week')} per week
- Top Topics: {', '.join(metrics_a.get('top_topics', [])[:5])}
- Health Score: {metrics_a.get('channel_health_score')}

Channel B: {channel_b.get('name')}
- Subscribers: {channel_b.get('subscriber_count')}
- Avg Engagement Rate: {metrics_b.get('avg_engagement_rate')}%
- Avg Views per Video: {metrics_b.get('avg_views_per_video')}
- Upload Frequency: {metrics_b.get('upload_frequency_per_week')} per week
- Top Topics: {', '.join(metrics_b.get('top_topics', [])[:5])}
- Health Score: {metrics_b.get('channel_health_score')}

Return ONLY this JSON structure with no extra text:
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
  "verdict": "One paragraph comparing both channels overall",
  "winner_engagement": "channel_a",
  "winner_consistency": "channel_b",
  "winner_growth": "channel_a"
}}"""

async def get_ai_insights(channel_a: dict, metrics_a: dict, channel_b: dict, metrics_b: dict, content_gaps: list) -> dict:
    prompt = build_prompt(channel_a, metrics_a, channel_b, metrics_b, content_gaps)
    
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            res = await client.post(OLLAMA_URL, json={
                "model": MODEL,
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
            "verdict": f"AI analysis failed: {str(e)}. Check if Ollama is running.",
            "winner_engagement": "tie",
            "winner_consistency": "tie", 
            "winner_growth": "tie",
            "channel_a": {
                "strengths": ["Data fetched successfully"],
                "weaknesses": ["AI analysis unavailable"],
                "suggestions": ["Make sure Ollama is running with: ollama serve"]
            },
            "channel_b": {
                "strengths": ["Data fetched successfully"],
                "weaknesses": ["AI analysis unavailable"],
                "suggestions": ["Make sure Ollama is running with: ollama serve"]
            }
        }