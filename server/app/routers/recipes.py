from fastapi import APIRouter, Query, HTTPException
from app.services.mealdb import (
    search_meals,
    lookup_meal,
    get_categories,
    get_areas,
    filter_meals,
    get_discover_meals
)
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

@router.get("/filter")
async def filter_recipes(type: str = Query(...), value: str = Query(...)):
    if type not in ["i", "c", "a"]:
        raise HTTPException(status_code=400, detail="Invalid filter type")

    results = await filter_meals(type, value)
    formatted_results = []

    for meal in results:
        formatted_results.append({
            "id": meal.get("idMeal"),
            "name": meal.get("strMeal"),
            "image": meal.get("strMealThumb")
        })

    return formatted_results
        
@router.get("/categories")
async def list_categories():
    categories = await get_categories()
    return categories

@router.get("/cuisines")
async def list_cuisines():
    cuisines = await get_areas()
    return cuisines

@router.get("/discover")
async def discover_recipes():
    meals = await get_discover_meals()

    results = []

    for meal in meals:
        results.append({
            "id": meal.get("idMeal"),
            "name": meal.get("strMeal"),
            "image": meal.get("strMealThumb")
        })

    return results

@router.get("/{recipe_id}")
async def get_recipe_details(recipe_id: str):
    meal = await lookup_meal(recipe_id)

    if not meal:
        raise HTTPException(status_code=404, detail="Recipe not found")

    return {
        "id": meal.get("idMeal"),
        "name": meal.get("strMeal"),
        "category": meal.get("strCategory"),
        "area": meal.get("strArea"),
        "image": meal.get("strMealThumb"),
        "instructions": meal.get("strInstructions"),
        "ingredients": extract_ingredients(meal)
    }
    