"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Clock } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  const categories = [
    { name: "Breakfast", icon: "🥣", color: "bg-yellow-100" },
    { name: "Vegan", icon: "🥗", color: "bg-green-100" },
    { name: "Desserts", icon: "🍰", color: "bg-pink-100" },
    { name: "Quick Meals", icon: "⚡", color: "bg-orange-100" },
  ]

  const trendingRecipes = [
    {
      id: 1,
      title: "Creamy Mushroom Risotto",
      image: "/creamy-mushroom-risotto.jpg",
      category: "Main Course",
      rating: 4.8,
      reviews: 234,
      time: "45 min",
      difficulty: "Medium",
    },
    {
      id: 2,
      title: "Chocolate Lava Cake",
      image: "/chocolate-lava-cake.png",
      category: "Dessert",
      rating: 4.9,
      reviews: 456,
      time: "30 min",
      difficulty: "Medium",
    },
    {
      id: 3,
      title: "Fresh Green Salad",
      image: "/fresh-green-salad-vegan.jpg",
      category: "Vegan",
      rating: 4.6,
      reviews: 189,
      time: "15 min",
      difficulty: "Easy",
    },
    {
      id: 4,
      title: "Spicy Thai Curry",
      image: "/spicy-thai-red-curry.jpg",
      category: "Main Course",
      rating: 4.7,
      reviews: 312,
      time: "35 min",
      difficulty: "Hard",
    },
  ]

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-b-3xl">
          <Image src="/beautiful-food-cooking-scene-kitchen.jpg" alt="Food cooking scene" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-pretty">
              Discover, Share, and Cook Delicious Recipes
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl opacity-90">
              Explore thousands of recipes from around the world, share your culinary creations, and connect with food
              lovers.
            </p>
            <div className="flex gap-4">
              <Link
                href="/recipes"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition"
              >
                Browse Recipes
              </Link>
              <Link
                href="/submit"
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition"
              >
                Submit a Recipe
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 px-4 md:px-8 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Featured Categories</h2>
          <p className="text-muted-foreground mb-10">Browse recipes by category</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link href={`/recipes?category=${cat.name.toLowerCase()}`} key={cat.name}>
                <div className={`${cat.color} p-8 rounded-xl hover:shadow-lg transition cursor-pointer text-center`}>
                  <div className="text-4xl mb-3">{cat.icon}</div>
                  <h3 className="font-semibold text-foreground">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Trending Recipes Section */}
        <section className="py-16 px-4 md:px-8 bg-secondary">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Trending Recipes</h2>
                <p className="text-muted-foreground">Top-rated recipes loved by our community</p>
              </div>
              <Link
                href="/recipes"
                className="text-primary hover:text-primary/80 font-semibold flex items-center gap-2"
              >
                View All <ChevronRight size={20} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingRecipes.map((recipe) => (
                <Link href={`/recipes/${recipe.id}`} key={recipe.id}>
                  <div className="bg-card rounded-xl overflow-hidden hover:shadow-lg transition duration-300 cursor-pointer h-full flex flex-col">
                    <div className="relative h-40 overflow-hidden bg-muted">
                      <Image
                        src={recipe.image || "/placeholder.svg"}
                        alt={recipe.title}
                        fill
                        className="object-cover hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <p className="text-xs font-semibold text-primary mb-2">{recipe.category.toUpperCase()}</p>
                      <h3 className="font-bold text-foreground mb-3 line-clamp-2">{recipe.title}</h3>
                      <div className="flex gap-4 text-xs text-muted-foreground mb-3 mt-auto">
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          {recipe.time}
                        </div>
                        <div className="flex items-center gap-1">
                          <span>⭐ {recipe.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">({recipe.reviews} reviews)</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 md:px-8 bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Have a Recipe to Share?</h2>
            <p className="text-lg mb-8 opacity-90">
              Submit your favorite recipe and help inspire other home cooks around the world.
            </p>
            <Link
              href="/submit"
              className="bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:bg-accent transition inline-block"
            >
              Share Your Recipe
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
