from fastapi import FastAPI

from app.routers.recipes import router as recipes_router

app = FastAPI(
    title="ZaikaAI API",
    description="Your personal AI cooking companion",
    version="0.1.0",
)

app.include_router(recipes_router)


@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "application": "ZaikaAI API",
    }