const recipes = [
  {
    id: '1',
    name: 'Paneer Butter Masala',
    description:
      'Rich, creamy tomato gravy with soft paneer and aromatic Indian spices.',

    time: '30 min',
    prepTime: '10 min',
    cookTime: '20 min',
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Indian',

    mealTypes: ['Lunch', 'Dinner'],

    dietaryPreferences: ['Vegetarian'],

    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1200',

    ingredients: [
      { name: 'Paneer', quantity: '200 g' },
      { name: 'Tomatoes', quantity: '3 medium' },
      { name: 'Onion', quantity: '1 medium' },
      { name: 'Butter', quantity: '2 tbsp' },
      { name: 'Fresh cream', quantity: '3 tbsp' },
      { name: 'Ginger-garlic paste', quantity: '1 tbsp' },
      { name: 'Garam masala', quantity: '1 tsp' },
    ],

    instructions: [
      'Heat butter in a pan. Add chopped onions and cook until soft.',
      'Add ginger-garlic paste and chopped tomatoes. Cook until the tomatoes soften.',
      'Blend the mixture into a smooth gravy.',
      'Return the gravy to the pan. Add spices, salt and a little water.',
      'Add paneer cubes and simmer for 5–7 minutes.',
      'Finish with fresh cream and serve hot.',
    ],
  },

  {
    id: '2',
    name: 'Vegetable Stir Fry',
    description:
      'Fresh, colourful vegetables tossed in a flavourful Asian-inspired sauce.',

    time: '20 min',
    prepTime: '10 min',
    cookTime: '10 min',
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Chinese',

    mealTypes: ['Lunch', 'Dinner'],

    dietaryPreferences: ['Vegetarian', 'Vegan'],

    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200',

    ingredients: [
      { name: 'Broccoli', quantity: '1 cup' },
      { name: 'Bell peppers', quantity: '1 cup' },
      { name: 'Carrot', quantity: '1 medium' },
      { name: 'Soy sauce', quantity: '2 tbsp' },
      { name: 'Garlic', quantity: '3 cloves' },
      { name: 'Cooking oil', quantity: '1 tbsp' },
    ],

    instructions: [
      'Wash and cut all vegetables into bite-sized pieces.',
      'Heat oil in a wok or large pan.',
      'Add garlic and sauté briefly.',
      'Add the vegetables and stir-fry over high heat.',
      'Add soy sauce and toss everything together.',
      'Cook until the vegetables are tender but still slightly crunchy.',
    ],
  },

  {
    id: '3',
    name: 'Creamy Tomato Pasta',
    description:
      'A comforting Italian-inspired pasta tossed in a rich and creamy tomato sauce.',

    time: '25 min',
    prepTime: '10 min',
    cookTime: '15 min',
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Italian',

    mealTypes: ['Lunch', 'Dinner'],

    dietaryPreferences: ['Vegetarian'],

    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200',

    ingredients: [
      { name: 'Pasta', quantity: '200 g' },
      { name: 'Tomatoes', quantity: '3 medium' },
      { name: 'Garlic', quantity: '3 cloves' },
      { name: 'Fresh cream', quantity: '¼ cup' },
      { name: 'Olive oil', quantity: '1 tbsp' },
      { name: 'Parmesan cheese', quantity: '¼ cup' },
      { name: 'Italian seasoning', quantity: '1 tsp' },
    ],

    instructions: [
      'Boil pasta in salted water according to the packet instructions.',
      'Heat olive oil in a pan and sauté chopped garlic.',
      'Add tomatoes and cook until they break down into a sauce.',
      'Stir in fresh cream and Italian seasoning.',
      'Add the cooked pasta and toss until coated.',
      'Finish with Parmesan cheese and serve warm.',
    ],
  },
]

export default recipes
