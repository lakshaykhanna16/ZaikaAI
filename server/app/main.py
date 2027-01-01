from fastapi import FastAPI
from fastapi import APIRouter
from app.services.mealdb import search_meals
from app.utils.recipes import extract_ingredients

from app.routers.recipes import router as recipes_router

app = FastAPI(
    title="ZaikaAI API",
    description="Your personal AI cooking companion",
    version="0.1.0",
)

app.include_router(recipes_router)
router = APIRouter(
    prefix="/api/recipes",
    tags=["Recipes"]
)


@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "application": "ZaikaAI API",
    }