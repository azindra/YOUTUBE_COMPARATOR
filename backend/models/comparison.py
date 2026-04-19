from pydantic import BaseModel
from models.channel import ChannelData

class ChannelMetrics(BaseModel):
    avg_engagement_rate: float
    avg_views_per_video: float
    upload_frequency_per_week: float
    best_posting_day: str
    best_posting_hour: int
    top_topics: list[str]
    short_vs_long_ratio: float
    channel_health_score: float

class ContentGap(BaseModel):
    topic: str
    found_in: str       # "channel_a" or "channel_b"
    avg_views: int

class ComparisonResult(BaseModel):
    channel_a: ChannelData
    channel_b: ChannelData
    metrics_a: ChannelMetrics
    metrics_b: ChannelMetrics
    content_gaps: list[ContentGap]
    ai_insights: dict
