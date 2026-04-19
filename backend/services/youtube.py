import os
import httpx
from dotenv import load_dotenv

load_dotenv()

YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY")
BASE_URL = "https://www.googleapis.com/youtube/v3"

async def resolve_channel_id(url_or_handle: str) -> str:
    handle = url_or_handle.strip()
    if "youtube.com/channel/" in handle:
        return handle.split("youtube.com/channel/")[1].split("/")[0]
    if handle.startswith("UC") and len(handle) == 24:
        return handle
    if "youtube.com/@" in handle:
        handle = "@" + handle.split("youtube.com/@")[1].split("/")[0]
    elif not handle.startswith("@"):
        handle = "@" + handle

    async with httpx.AsyncClient() as client:
        res = await client.get(f"{BASE_URL}/search", params={
            "part": "snippet",
            "q": handle,
            "type": "channel",
            "key": YOUTUBE_API_KEY
        })
        res.raise_for_status()
        items = res.json().get("items", [])
        if not items:
            raise ValueError(f"Channel not found: {handle}")
        return items[0]["snippet"]["channelId"]

async def fetch_channel_metadata(channel_id: str) -> dict:
    async with httpx.AsyncClient() as client:
        res = await client.get(f"{BASE_URL}/channels", params={
            "part": "snippet,statistics",
            "id": channel_id,
            "key": YOUTUBE_API_KEY
        })
        res.raise_for_status()
        items = res.json().get("items", [])
        if not items:
            raise ValueError(f"Channel not found: {channel_id}")
        item = items[0]
        snippet = item["snippet"]
        stats = item["statistics"]
        return {
            "channel_id": channel_id,
            "name": snippet.get("title", ""),
            "handle": snippet.get("customUrl", ""),
            "description": snippet.get("description", ""),
            "subscriber_count": int(stats.get("subscriberCount", 0)),
            "total_views": int(stats.get("viewCount", 0)),
            "video_count": int(stats.get("videoCount", 0)),
            "joined_date": snippet.get("publishedAt", ""),
            "thumbnail_url": snippet["thumbnails"]["default"]["url"],
            "videos": []
        }

async def fetch_videos(channel_id: str, max_results: int = 50) -> list:
    async with httpx.AsyncClient() as client:
        channel_res = await client.get(f"{BASE_URL}/channels", params={
            "part": "contentDetails",
            "id": channel_id,
            "key": YOUTUBE_API_KEY
        })
        channel_res.raise_for_status()
        uploads_playlist = channel_res.json()["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]

        video_ids = []
        next_page_token = None
        while len(video_ids) < max_results:
            params = {
                "part": "snippet",
                "playlistId": uploads_playlist,
                "maxResults": min(50, max_results - len(video_ids)),
                "key": YOUTUBE_API_KEY
            }
            if next_page_token:
                params["pageToken"] = next_page_token
            playlist_res = await client.get(f"{BASE_URL}/playlistItems", params=params)
            playlist_res.raise_for_status()
            data = playlist_res.json()
            video_ids += [item["snippet"]["resourceId"]["videoId"] for item in data.get("items", [])]
            next_page_token = data.get("nextPageToken")
            if not next_page_token:
                break

        videos = []
        for i in range(0, len(video_ids), 50):
            batch = video_ids[i:i+50]
            stats_res = await client.get(f"{BASE_URL}/videos", params={
                "part": "snippet,statistics,contentDetails",
                "id": ",".join(batch),
                "key": YOUTUBE_API_KEY
            })
            stats_res.raise_for_status()
            for item in stats_res.json().get("items", []):
                stats = item.get("statistics", {})
                videos.append({
                    "video_id": item["id"],
                    "title": item["snippet"].get("title", ""),
                    "description": item["snippet"].get("description", "")[:500],
                    "tags": item["snippet"].get("tags", []),
                    "view_count": int(stats.get("viewCount", 0)),
                    "like_count": int(stats.get("likeCount", 0)),
                    "comment_count": int(stats.get("commentCount", 0)),
                    "published_at": item["snippet"].get("publishedAt", ""),
                    "duration": item["contentDetails"].get("duration", "")
                })
        return videos

async def get_full_channel_data(channel_url: str) -> dict:
    channel_id = await resolve_channel_id(channel_url)
    metadata = await fetch_channel_metadata(channel_id)
    videos = await fetch_videos(channel_id)
    metadata["videos"] = videos
    return metadata