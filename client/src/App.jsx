import { BrowserRouter, Routes, Route } from 'react-router-dom'

import RecipeDetails from './pages/RecipeDetails'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Discover from './pages/Discover.jsx'
import RecipeResults from './pages/RecipeResults.jsx'

function ComingSoon({ title }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zaika-batter px-6 text-center">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-zaika-caramel">
          ZaikaAI
        </p>

        <h1 className="mt-5 font-display text-5xl text-zaika-cocoa">
          {title}
        </h1>

        <p className="mt-4 text-zaika-cocoa/70">
          Something delicious is coming soon.
        </p>
      </div>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zaika-bg text-zaika-text">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/recipes" element={<RecipeResults />} />
          <Route path="/recipes/:recipeId" element={<RecipeDetails />} />
          <Route path="/kitchen" element={<ComingSoon title="My Kitchen" />} />
          <Route path="/saved" element={<ComingSoon title="Saved Recipes" />} />
          <Route path="/login" element={<ComingSoon title="Welcome Back" />} />
          <Route path="*" element={<ComingSoon title="Page not found" />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App