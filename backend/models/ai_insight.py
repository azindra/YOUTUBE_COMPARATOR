from pydantic import BaseModel

class ChannelInsight(BaseModel):
    strengths: list[str]        # What this channel does better
    weaknesses: list[str]       # Where the competitor has the edge
    suggestions: list[str]      # 3 concrete things to do next

class AIInsights(BaseModel):
    channel_a: ChannelInsight
    channel_b: ChannelInsight
    verdict: str                # One-paragraph combined verdict
    winner_engagement: str      # "channel_a" | "channel_b" | "tie"
    winner_consistency: str
    winner_growth: str
