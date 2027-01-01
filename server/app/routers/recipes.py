from fastapi import APIRouter, Query
from app.services.mealdb import search_meals
from app.utils.recipes import extract_ingredients

router = APIRouter(
    prefix="/api/recipes",
    tags=["Recipes"]
)

@router.get("/search")
async def search_recipes(q: str = Query(...)):
    meals = await search_meals(q)
    results=[]
    for meal in meals:
        results.append({
            "id":meal.get("idMeal"),
            "name": meal.get("strMeal"),
            "category":meal.get("strCategory"),
            "area":meal.get("strArea"),
            "image":meal.get("strMealThumb"),
            "ingredients": extract_ingredients(meal)
            })
    return results
    
    