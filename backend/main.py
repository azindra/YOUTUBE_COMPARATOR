from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import compare, channel

app = FastAPI(title="YouTube Comparator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(compare.router, prefix="/api")
app.include_router(channel.router, prefix="/api")

@app.get("/")
def root():
    return {"status": "YouTube Comparator API is running"}
