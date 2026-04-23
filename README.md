# YouTube Channel Comparator

AI-powered side-by-side comparison of any two YouTube channels.
Enter two channel URLs → get engagement metrics, content analysis, and AI strategy suggestions.

---
Demo vedio link : https://youtu.be/KTy7C7TJs_U?si=HGeqXAVOb4E_ZWrf

## Tech Stack

- **Frontend**: React + Vite + Recharts
- **Backend**: Python + FastAPI
- **Cache**: Redis (24hr TTL)
- **Data**: YouTube Data API v3
- **AI**: Anthropic Claude (claude-sonnet-4-20250514)

---

## Setup

### 1. Get API Keys

**YouTube Data API v3**
1. Go to https://console.cloud.google.com
2. Create a new project
3. Enable "YouTube Data API v3"
4. Create credentials → API Key
5. Copy the key

**Anthropic API**
1. Go to https://console.anthropic.com
2. Create an API key
3. Copy the key

### 2. Configure environment

```bash
cd backend
cp .env .env.local
```

Edit `.env` and fill in:
```
YOUTUBE_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here
REDIS_URL=redis://localhost:6379
```

### 3. Start Redis

```bash
# Option A: Docker (recommended)
docker run -d -p 6379:6379 redis:7-alpine

# Option B: Docker Compose (runs Redis + backend together)
docker-compose up -d
```

### 4. Start the backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at: http://localhost:8000
API docs at: http://localhost:8000/docs

### 5. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

---

## Project Structure

```
youtube-comparator/
├── backend/
│   ├── main.py                 # FastAPI app
│   ├── routers/
│   │   ├── compare.py          # POST /api/compare
│   │   └── channel.py          # GET /api/channel/:id
│   ├── services/
│   │   ├── youtube.py          # YouTube Data API calls
│   │   ├── analyzer.py         # Pandas metrics computation
│   │   ├── ai_builder.py       # LLM prompt + call
│   │   └── cache.py            # Redis cache manager
│   └── models/
│       ├── channel.py
│       ├── comparison.py
│       └── ai_insight.py
└── frontend/
    └── src/
        ├── pages/
        │   ├── Home.jsx        # URL input screen
        │   └── Result.jsx      # Full comparison screen
        ├── components/
        │   ├── ChannelCard.jsx
        │   ├── StatRow.jsx
        │   ├── WinnerBadge.jsx
        │   ├── InsightCard.jsx
        │   ├── GapMap.jsx
        │   └── charts/
        │       ├── EngagementChart.jsx
        │       ├── PostingHeatmap.jsx
        │       └── ContentCluster.jsx
        ├── hooks/
        │   ├── useComparison.js
        │   └── useChannel.js
        └── utils/
            ├── formatters.js
            └── constants.js
```

---

## API Endpoints

### `POST /api/compare`
Compare two YouTube channels.

**Request:**
```json
{
  "channel_a_url": "https://www.youtube.com/@MrBeast",
  "channel_b_url": "https://www.youtube.com/@MarkRober"
}
```

**Response:** `ComparisonResult` — full metrics, content gaps, AI insights.

### `GET /api/channel/:channel_id`
Fetch a single channel's data.

---

## YouTube API Quota

The free tier gives 10,000 units/day.
- Fetching one channel costs ~200–400 units
- Redis caching ensures the same channel is never fetched twice in 24 hours
- To check your usage: https://console.cloud.google.com → APIs & Services → Quotas

---

## Build Order (for Copilot sessions)

1. `backend/services/youtube.py` — get real data flowing
2. `backend/services/analyzer.py` — verify metrics are correct
3. `backend/services/cache.py` — add Redis caching
4. `backend/routers/compare.py` — wire everything together
5. `frontend/src/pages/Home.jsx` — input screen
6. `frontend/src/pages/Result.jsx` — results screen
7. `frontend/src/components/` — individual components
8. `frontend/src/components/charts/` — charts last
