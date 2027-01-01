# ZaikaAI

ZaikaAI helps you discover what to cook from the ingredients you have. Browse
recipes, narrow results by cuisine or meal preferences, and follow guided
cooking instructions with an ingredient checklist and adjustable servings.

## Features

- Ingredient-based recipe discovery with cuisine, meal, and dietary filters.
- Recipe search and recipe detail pages.
- Adjustable ingredient quantities based on servings.
- Guided cooking with step navigation, completion tracking, and timers.
- FastAPI endpoints backed by [TheMealDB](https://www.themealdb.com/).
- Responsive React interface built with Vite and Tailwind CSS.

## Project structure

```text
client/
  public/                 # Static images and favicon
  src/
    components/           # Home, discovery, and recipe page sections
    data/                 # Frontend recipe data
    pages/                # React Router pages
    utils/                # Shared frontend helpers
server/
  app/
    routers/              # FastAPI route handlers
    services/             # TheMealDB requests
    utils/                # Recipe data helpers
    main.py               # FastAPI application
  requirements.txt
vercel.json               # Vercel frontend and API routing
```

## Requirements

- Node.js and npm
- Python 3.13+

## Run locally

Start the frontend from the `client/` directory:

```bash
cd client
npm install
npm run dev
```

Start the API in a separate terminal from the repository root:

```bash
cd server
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

The frontend URL is printed by Vite. The API runs at
`http://127.0.0.1:8000`; interactive API documentation is available at
`http://127.0.0.1:8000/docs`.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check that the API is running |
| `GET` | `/api/recipes/search?q={query}` | Search meals |
| `GET` | `/api/recipes/categories` | List meal categories |
| `GET` | `/api/recipes/cuisines` | List cuisines/areas |
| `GET` | `/api/recipes/filter?type={i\|c\|a}&value={value}` | Filter meals by ingredient, category, or area |
| `GET` | `/api/recipes/{recipe_id}` | Get meal details |

The recipe endpoints make requests to TheMealDB. Network access is required
for those endpoints.

## Frontend checks

Run these commands from `client/`:

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

The root `vercel.json` configures the Vite frontend and FastAPI backend as
separate services, routing `/api/*` requests to the API.
