from fastapi import FastAPI

app = FastAPI(
    title="ZaikaAI API",
    description="Your personal AI cooking companion",
    version="0.1.0",
)


@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "application": "ZaikaAI API",
    }