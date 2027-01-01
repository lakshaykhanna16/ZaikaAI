import asyncio
from app.utils.recipes import extract_ingredients

from app.services.mealdb import search_meals


async def main():

    meals = await search_meals("chicken")

    print("Total recipes:", len(meals))
    ingredients = extract_ingredients(meals[0])

    print("\nIngredients:")
    for item in ingredients:
        print(item["name"], "-", item["measure"])


asyncio.run(main())