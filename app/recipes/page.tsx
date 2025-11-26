"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronDown, Search, Sliders } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function RecipeListPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedTime, setSelectedTime] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(true)

  // Mock recipe data
  const allRecipes = [
    {
      id: 1,
      title: "Creamy Mushroom Risotto",
      category: "main",
      time: 45,
      difficulty: "Medium",
      rating: 4.8,
      reviews: 234,
      image: "/creamy-mushroom-risotto.jpg",
    },
    {
      id: 2,
      title: "Chocolate Lava Cake",
      category: "dessert",
      time: 30,
      difficulty: "Medium",
      rating: 4.9,
      reviews: 456,
      image: "/chocolate-lava-cake.png",
    },
    {
      id: 3,
      title: "Fresh Green Salad",
      category: "vegan",
      time: 15,
      difficulty: "Easy",
      rating: 4.6,
      reviews: 189,
      image: "/fresh-green-salad.jpg",
    },
    {
      id: 4,
      title: "Spicy Thai Curry",
      category: "main",
      time: 35,
      difficulty: "Hard",
      rating: 4.7,
      reviews: 312,
      image: "/spicy-thai-curry.jpg",
    },
    {
      id: 5,
      title: "Blueberry Pancakes",
      category: "breakfast",
      time: 25,
      difficulty: "Easy",
      rating: 4.5,
      reviews: 278,
      image: "/blueberry-pancakes.png",
    },
    {
      id: 6,
      title: "Vegan Buddha Bowl",
      category: "vegan",
      time: 20,
      difficulty: "Easy",
      rating: 4.7,
      reviews: 145,
      image: "/vegan-buddha-bowl.png",
    },
    {
      id: 7,
      title: "Grilled Salmon",
      category: "main",
      time: 40,
      difficulty: "Medium",
      rating: 4.8,
      reviews: 323,
      image: "/grilled-salmon-fish.jpg",
    },
    {
      id: 8,
      title: "Strawberry Shortcake",
      category: "dessert",
      time: 50,
      difficulty: "Medium",
      rating: 4.9,
      reviews: 567,
      image: "/strawberry-shortcake.jpg",
    },
    {
      id: 9,
      title: "Quick Pasta Aglio Olio",
      category: "main",
      time: 15,
      difficulty: "Easy",
      rating: 4.6,
      reviews: 201,
      image: "/pasta-aglio-olio-garlic-oil.jpg",
    },
    {
      id: 10,
      title: "Tiramisu",
      category: "dessert",
      time: 20,
      difficulty: "Medium",
      rating: 4.8,
      reviews: 445,
      image: "/tiramisu-italian-dessert.jpg",
    },
    {
      id: 11,
      title: "Veggie Stir Fry",
      category: "vegan",
      time: 25,
      difficulty: "Easy",
      rating: 4.5,
      reviews: 167,
      image: "/vegetable-stir-fry.png",
    },
    {
      id: 12,
      title: "French Onion Soup",
      category: "main",
      time: 55,
      difficulty: "Hard",
      rating: 4.7,
      reviews: 289,
      image: "/french-onion-soup.png",
    },
  ]

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "breakfast", label: "Breakfast" },
    { value: "main", label: "Main Course" },
    { value: "vegan", label: "Vegan" },
    { value: "dessert", label: "Dessert" },
  ]

  const timeFilters = [
    { value: "all", label: "All Times" },
    { value: "30", label: "Under 30 minutes" },
    { value: "60", label: "30-60 minutes" },
    { value: "60+", label: "Over 60 minutes" },
  ]

  // Filter recipes
  const filteredRecipes = useMemo(() => {
    return allRecipes.filter((recipe) => {
      const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || recipe.category === selectedCategory
      const matchesTime =
        selectedTime === "all" ||
        (selectedTime === "30" && recipe.time <= 30) ||
        (selectedTime === "60" && recipe.time > 30 && recipe.time <= 60) ||
        (selectedTime === "60+" && recipe.time > 60)
      return matchesSearch && matchesCategory && matchesTime
    })
  }, [searchTerm, selectedCategory, selectedTime])

  const recipesPerPage = 12
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage)
  const startIndex = (currentPage - 1) * recipesPerPage
  const paginatedRecipes = filteredRecipes.slice(startIndex, startIndex + recipesPerPage)

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-primary/5 py-12 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-2">Browse Recipes</h1>
            <p className="text-muted-foreground">Discover thousands of recipes from our community</p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search recipes by title or ingredients..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-card"
              />
            </div>
          </div>

          {/* Filter Toggle for Mobile */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden mb-6 flex items-center gap-2 text-primary font-semibold"
          >
            <Sliders size={20} />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>

          <div className="flex gap-8">
            {/* Sidebar Filters */}
            {showFilters && (
              <aside className="w-full md:w-64 flex-shrink-0">
                <div className="space-y-6">
                  {/* Category Filter */}
                  <div className="bg-card p-4 rounded-xl border border-border">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      Categories
                      <ChevronDown size={18} />
                    </h3>
                    <div className="space-y-3">
                      {categories.map((cat) => (
                        <label key={cat.value} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            value={cat.value}
                            checked={selectedCategory === cat.value}
                            onChange={(e) => {
                              setSelectedCategory(e.target.value)
                              setCurrentPage(1)
                            }}
                            className="w-4 h-4 accent-primary"
                          />
                          <span className="text-foreground">{cat.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Time Filter */}
                  <div className="bg-card p-4 rounded-xl border border-border">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      Cooking Time
                      <ChevronDown size={18} />
                    </h3>
                    <div className="space-y-3">
                      {timeFilters.map((time) => (
                        <label key={time.value} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name="time"
                            value={time.value}
                            checked={selectedTime === time.value}
                            onChange={(e) => {
                              setSelectedTime(e.target.value)
                              setCurrentPage(1)
                            }}
                            className="w-4 h-4 accent-primary"
                          />
                          <span className="text-foreground">{time.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            )}

            {/* Main Content */}
            <div className="flex-1">
              {/* Results Count */}
              <div className="mb-6">
                <p className="text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{filteredRecipes.length}</span> recipes
                </p>
              </div>

              {/* Recipe Grid */}
              {paginatedRecipes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {paginatedRecipes.map((recipe) => (
                    <Link href={`/recipes/${recipe.id}`} key={recipe.id}>
                      <div className="bg-card rounded-xl overflow-hidden hover:shadow-lg transition duration-300 cursor-pointer h-full flex flex-col border border-border hover:border-primary">
                        <div className="relative h-40 overflow-hidden bg-muted">
                          <Image
                            src={recipe.image || "/placeholder.svg"}
                            alt={recipe.title}
                            fill
                            className="object-cover hover:scale-105 transition duration-300"
                          />
                        </div>
                        <div className="p-4 flex flex-col flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <p className="text-xs font-semibold text-primary capitalize">{recipe.category}</p>
                            <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded">
                              {recipe.difficulty}
                            </span>
                          </div>
                          <h3 className="font-bold text-foreground mb-3 line-clamp-2">{recipe.title}</h3>
                          <div className="flex gap-4 text-xs text-muted-foreground mb-3 mt-auto">
                            <div className="flex items-center gap-1">
                              <span>⏱️</span>
                              {recipe.time} min
                            </div>
                            <div className="flex items-center gap-1">
                              <span>⭐</span>
                              {recipe.rating}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">({recipe.reviews} reviews)</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No recipes found. Try adjusting your filters.</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 rounded-lg ${
                        currentPage === page
                          ? "bg-primary text-primary-foreground"
                          : "border border-border hover:bg-muted"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
