from fastapi import APIRouter, HTTPException
from services.youtube import get_full_channel_data
from services.cache import get_cached_channel, set_cached_channel
from models.channel import ChannelData

router = APIRouter()

@router.get("/channel/{channel_id}", response_model=ChannelData)
async def get_channel(channel_id: str):
    """
    Fetch a single channel by ID or handle.
    Check cache first, then YouTube API.
    Use Copilot: check cache → if miss, fetch → store in cache → return.
    """
    # TODO: implement single channel fetch with cache
    pass
