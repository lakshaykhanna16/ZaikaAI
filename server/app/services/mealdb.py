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
    
async def lookup_meal(recipe_id: str):
    url = f"{BASE_URL}/lookup.php"

    async with httpx.AsyncClient() as client:
        response = await client.get(url, params={"i": recipe_id})
        response.raise_for_status()
        data = response.json()

        return (data.get("meals") or [None])[0]
    
async def get_categories():
    url = f"{BASE_URL}/list.php"

    async with httpx.AsyncClient() as client:
        response = await client.get(url, params={"c": "list"})
        response.raise_for_status()
        data = response.json()

        return data.get("meals") or []

async def get_areas():
    url = f"{BASE_URL}/list.php"
    async with httpx.AsyncClient() as client:
        response=await client.get(url, params={"a":"list"})
        response.raise_for_status()
        data = response.json()
        return data.get("meals") or []
    
async def filter_meals(filter_type: str, value: str):
    url = f"{BASE_URL}/filter.php"

    async with httpx.AsyncClient() as client:
        response = await client.get(
            url,
            params={filter_type: value}
        )
        response.raise_for_status()
        data = response.json()

        return data.get("meals") or []