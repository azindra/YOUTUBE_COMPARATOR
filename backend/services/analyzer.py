import pandas as pd
from collections import Counter
import re

STOPWORDS = {"the","a","an","in","of","to","and","is","it","on","for",
             "with","how","my","your","i","this","that","are","was","be",
             "at","by","from","as","or","but","not","what","you","we"}

def compute_channel_metrics(channel: dict) -> dict:
    videos = channel.get("videos", [])
    if not videos:
        return {
            "avg_engagement_rate": 0,
            "avg_views_per_video": 0,
            "upload_frequency_per_week": 0,
            "best_posting_day": "N/A",
            "best_posting_hour": 0,
            "top_topics": [],
            "short_vs_long_ratio": 0,
            "channel_health_score": 0
        }

    df = pd.DataFrame(videos)
    df["view_count"] = pd.to_numeric(df["view_count"], errors="coerce").fillna(0)
    df["like_count"] = pd.to_numeric(df["like_count"], errors="coerce").fillna(0)
    df["comment_count"] = pd.to_numeric(df["comment_count"], errors="coerce").fillna(0)
    df["published_at"] = pd.to_datetime(df["published_at"], errors="coerce")

    df["engagement_rate"] = df.apply(
        lambda r: (r["like_count"] + r["comment_count"]) / r["view_count"] * 100
        if r["view_count"] > 0 else 0, axis=1
    )

    df["day"] = df["published_at"].dt.day_name()
    df["hour"] = df["published_at"].dt.hour

    best_day = df.groupby("day")["view_count"].mean().idxmax() if not df.empty else "N/A"
    best_hour = int(df.groupby("hour")["view_count"].mean().idxmax()) if not df.empty else 0

    date_range = (df["published_at"].max() - df["published_at"].min()).days
    freq = len(df) / (date_range / 7) if date_range > 0 else 0

    all_words = []
    for title in df["title"].fillna(""):
        words = re.findall(r'\b\w+\b', title.lower())
        all_words.extend([w for w in words if w not in STOPWORDS and len(w) > 3])
    top_topics = [w for w, _ in Counter(all_words).most_common(10)]

    avg_engagement = float(df["engagement_rate"].mean())
    avg_views = float(df["view_count"].mean())
    consistency = min(freq / 3 * 100, 100)
    health_score = (avg_engagement * 40 + consistency * 30 + min(avg_views / 100000 * 30, 30)) / 100

    return {
        "avg_engagement_rate": round(avg_engagement, 2),
        "avg_views_per_video": round(avg_views, 0),
        "upload_frequency_per_week": round(freq, 2),
        "best_posting_day": best_day,
        "best_posting_hour": best_hour,
        "top_topics": top_topics,
        "short_vs_long_ratio": 0.5,
        "channel_health_score": round(health_score, 2)
    }

def find_content_gaps(channel_a: dict, channel_b: dict) -> list:
    def get_topics(channel):
        words = []
        for v in channel.get("videos", []):
            title_words = re.findall(r'\b\w+\b', v["title"].lower())
            words.extend([w for w in title_words if w not in STOPWORDS and len(w) > 3])
        return Counter(words)

    topics_a = get_topics(channel_a)
    topics_b = get_topics(channel_b)

    gaps = []
    for topic, count in topics_b.most_common(20):
        if topic not in topics_a:
            avg_views = sum(
                v["view_count"] for v in channel_b.get("videos", [])
                if topic in v["title"].lower()
            ) // max(count, 1)
            gaps.append({"topic": topic, "found_in": "channel_b", "avg_views": avg_views})

    for topic, count in topics_a.most_common(20):
        if topic not in topics_b:
            avg_views = sum(
                v["view_count"] for v in channel_a.get("videos", [])
                if topic in v["title"].lower()
            ) // max(count, 1)
            gaps.append({"topic": topic, "found_in": "channel_a", "avg_views": avg_views})

    return sorted(gaps, key=lambda x: x["avg_views"], reverse=True)[:20]