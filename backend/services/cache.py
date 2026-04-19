import os
import json
import redis
from dotenv import load_dotenv

load_dotenv()

CACHE_TTL = 60 * 60 * 24  # 24 hours in seconds

r = redis.from_url(os.getenv("REDIS_URL", "redis://localhost:6379"))

def get_cached_channel(channel_id: str) -> dict | None:
    """
    Check Redis for cached channel data.
    Use Copilot: r.get(f"channel:{channel_id}"), json.loads if found, else None.
    """
    key = f"channel:{channel_id}"
    val = r.get(key)
    if val:
        try:
            return json.loads(val)
        except Exception:
            return None
    return None

def set_cached_channel(channel_id: str, data: dict) -> None:
    """
    Store channel data in Redis with 24hr TTL.
    Use Copilot: r.setex(f"channel:{channel_id}", CACHE_TTL, json.dumps(data))
    """
    key = f"channel:{channel_id}"
    r.setex(key, CACHE_TTL, json.dumps(data))

def get_cached_comparison(id_a: str, id_b: str) -> dict | None:
    """
    Check Redis for a cached comparison result.
    Key should be sorted so (a,b) and (b,a) return same result.
    Use Copilot: sort ids, build key, r.get, json.loads.
    """
    ids = sorted([id_a, id_b])
    key = f"comparison:{ids[0]}:{ids[1]}"
    val = r.get(key)
    if val:
        try:
            return json.loads(val)
        except Exception:
            return None
    return None

def set_cached_comparison(id_a: str, id_b: str, data: dict) -> None:
    """
    Store comparison result in Redis with 24hr TTL.
    Use sorted key so order doesn't matter.
    """
    ids = sorted([id_a, id_b])
    key = f"comparison:{ids[0]}:{ids[1]}"
    r.setex(key, CACHE_TTL, json.dumps(data))
