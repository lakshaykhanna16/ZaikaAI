import asyncio
import httpx

BASE_URL = "https://www.themealdb.com/api/json/v1/1"

async def search_meals(query: str):

    url = f"{BASE_URL}/search.php"

    async with httpx.AsyncClient() as client:
        response=await client.get(
            url,params={"s":query}
        )
        response.raise_for_status()
        data=response.json()

        return data.get("meals") or []