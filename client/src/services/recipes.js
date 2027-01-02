export async function searchRecipes(query) {
  const response = await fetch(
    `/api/recipes/search?q=${encodeURIComponent(query)}`
  )

  if (!response.ok) {
    throw new Error('Failed to search recipes')
  }

  return await response.json()
}

export async function getDiscoverRecipes() {
  const response = await fetch('/api/recipes/discover')

  if (!response.ok) {
    throw new Error('Failed to load discover recipes')
  }

  return await response.json()
}