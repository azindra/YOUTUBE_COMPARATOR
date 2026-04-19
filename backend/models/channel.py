from pydantic import BaseModel
from typing import Optional

class Video(BaseModel):
    video_id: str
    title: str
    description: str
    tags: list[str] = []
    view_count: int
    like_count: int
    comment_count: int
    published_at: str
    duration: str

class ChannelData(BaseModel):
    channel_id: str
    name: str
    handle: str
    description: str
    subscriber_count: int
    total_views: int
    video_count: int
    joined_date: str
    thumbnail_url: str
    videos: list[Video] = []
