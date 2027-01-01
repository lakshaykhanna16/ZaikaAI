def extract_ingredients(meal):
    ingredients = []

    for i in range(1, 21):
        ingredient_key = f"strIngredient{i}"
        measurement_key = f"strMeasure{i}"

        ingredient = (meal.get(ingredient_key) or "").strip()
        measure = (meal.get(measurement_key) or "").strip()

        if ingredient != "":
            ingredients.append({
                "name": ingredient,
                "measure": measure
            })

    return ingredients