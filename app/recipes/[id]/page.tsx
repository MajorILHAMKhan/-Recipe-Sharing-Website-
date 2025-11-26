"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, Heart, Share2, Clock, Users, AlertCircle } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function RecipeDetailPage({ params }: { params: { id: string } }) {
  const [isSaved, setIsSaved] = useState(false)
  const [userRating, setUserRating] = useState(0)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [reviewText, setReviewText] = useState("")

  // Mock recipe data
  const recipe = {
    id: params.id,
    title: "Creamy Mushroom Risotto",
    category: "Main Course",
    difficulty: "Medium",
    time: 45,
    servings: 4,
    rating: 4.8,
    reviews: 234,
    description: "A luxurious and creamy Italian rice dish infused with earthy mushrooms and aged Parmesan cheese.",
    image: "/placeholder.svg?key=mushroom",
    ingredients: [
      { name: "Arborio rice", quantity: 300, unit: "g" },
      { name: "Mixed mushrooms", quantity: 400, unit: "g" },
      { name: "Onion", quantity: 1, unit: "medium" },
      { name: "Garlic", quantity: 3, unit: "cloves" },
      { name: "White wine", quantity: 150, unit: "ml" },
      { name: "Vegetable broth", quantity: 1, unit: "L" },
      { name: "Parmesan cheese", quantity: 100, unit: "g" },
      { name: "Butter", quantity: 50, unit: "g" },
      { name: "Olive oil", quantity: 2, unit: "tbsp" },
      { name: "Salt & pepper", quantity: 1, unit: "to taste" },
    ],
    steps: [
      "Heat the vegetable broth in a separate pot and keep it at a gentle simmer.",
      "Heat olive oil in a large pan over medium heat. Sauté the diced onion until soft and translucent.",
      "Add the minced garlic and cook for another minute until fragrant.",
      "Add the rice and stir continuously for 2-3 minutes to lightly toast it.",
      "Pour in the white wine and stir until it is mostly absorbed by the rice.",
      "Begin adding the warm broth one ladle at a time, stirring frequently. Wait until each addition is absorbed before adding the next.",
      "Meanwhile, sauté the mushrooms in a separate pan with butter until golden and set aside.",
      "Continue the stirring process for about 18-20 minutes until the rice is creamy and tender yet still slightly firm.",
      "Stir in the cooked mushrooms, grated Parmesan cheese, and the remaining butter. Season with salt and pepper.",
      "Serve immediately while hot, garnished with extra Parmesan and fresh parsley if desired.",
    ],
    nutritionInfo: {
      calories: 420,
      protein: 12,
      carbs: 68,
      fat: 8,
      fiber: 3,
    },
    userReviews: [
      {
        id: 1,
        author: "Sarah M.",
        rating: 5,
        text: "Absolutely delicious! The mushrooms were so flavorful. Took my family by surprise with this one.",
        date: "2 weeks ago",
      },
      {
        id: 2,
        author: "John D.",
        rating: 4,
        text: "Great recipe but took a bit longer than expected. Still came out creamy and perfect.",
        date: "1 month ago",
      },
      {
        id: 3,
        author: "Emma L.",
        rating: 5,
        text: "Made this for a dinner party and everyone loved it. Will definitely make again!",
        date: "6 weeks ago",
      },
    ],
  }

  const handleSaveRecipe = () => {
    setIsSaved(!isSaved)
  }

  const handleSubmitReview = () => {
    if (userRating === 0 || reviewText.trim() === "") {
      alert("Please provide both a rating and a review.")
      return
    }
    // Here you would submit the review to your backend
    alert("Thank you for your review!")
    setShowReviewForm(false)
    setUserRating(0)
    setReviewText("")
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
          <Link href="/recipes" className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium">
            <ChevronLeft size={20} />
            Back to Recipes
          </Link>
        </div>

        {/* Recipe Header */}
        <section className="bg-primary/5">
          <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Recipe Image */}
              <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
                <Image src={recipe.image || "/placeholder.svg"} alt={recipe.title} fill className="object-cover" />
              </div>

              {/* Recipe Info */}
              <div className="flex flex-col justify-center">
                <p className="text-sm font-semibold text-primary uppercase mb-2">{recipe.category}</p>
                <h1 className="text-4xl font-bold text-foreground mb-4">{recipe.title}</h1>
                <p className="text-muted-foreground mb-6">{recipe.description}</p>

                {/* Rating & Stats */}
                <div className="flex gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-accent">⭐ {recipe.rating}</span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">({recipe.reviews} reviews)</p>
                    </div>
                  </div>
                </div>

                {/* Recipe Meta */}
                <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-border">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Time</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock size={18} className="text-primary" />
                      <p className="font-bold text-foreground">{recipe.time} min</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Servings</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Users size={18} className="text-primary" />
                      <p className="font-bold text-foreground">{recipe.servings}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Difficulty</p>
                    <p className="font-bold text-foreground mt-1">{recipe.difficulty}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={handleSaveRecipe}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition ${
                      isSaved ? "bg-accent text-accent-foreground" : "bg-muted text-foreground hover:bg-primary/20"
                    }`}
                  >
                    <Heart size={20} fill={isSaved ? "currentColor" : "none"} />
                    {isSaved ? "Saved" : "Save Recipe"}
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition">
                    <Share2 size={20} />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2">
              {/* Ingredients */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-6">Ingredients</h2>
                <div className="bg-card border border-border rounded-xl p-6">
                  <ul className="space-y-4">
                    {recipe.ingredients.map((ing, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 pb-4 border-b border-border last:border-b-0 last:pb-0"
                      >
                        <input type="checkbox" className="w-5 h-5 accent-primary rounded cursor-pointer" />
                        <span className="text-foreground">
                          <span className="font-semibold">{ing.quantity}</span> {ing.unit} {ing.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Instructions */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-6">Instructions</h2>
                <div className="space-y-4">
                  {recipe.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                      <p className="text-foreground pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Nutrition */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-6">Nutrition Information</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="bg-primary/10 p-4 rounded-lg text-center">
                    <p className="text-muted-foreground text-sm font-semibold uppercase">Calories</p>
                    <p className="text-2xl font-bold text-primary mt-2">{recipe.nutritionInfo.calories}</p>
                  </div>
                  <div className="bg-accent/10 p-4 rounded-lg text-center">
                    <p className="text-muted-foreground text-sm font-semibold uppercase">Protein</p>
                    <p className="text-2xl font-bold text-accent mt-2">{recipe.nutritionInfo.protein}g</p>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-lg text-center">
                    <p className="text-muted-foreground text-sm font-semibold uppercase">Carbs</p>
                    <p className="text-2xl font-bold text-primary mt-2">{recipe.nutritionInfo.carbs}g</p>
                  </div>
                  <div className="bg-accent/10 p-4 rounded-lg text-center">
                    <p className="text-muted-foreground text-sm font-semibold uppercase">Fat</p>
                    <p className="text-2xl font-bold text-accent mt-2">{recipe.nutritionInfo.fat}g</p>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-lg text-center">
                    <p className="text-muted-foreground text-sm font-semibold uppercase">Fiber</p>
                    <p className="text-2xl font-bold text-primary mt-2">{recipe.nutritionInfo.fiber}g</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-1">
              {/* Tips Box */}
              <div className="bg-secondary border border-border rounded-xl p-6 mb-6">
                <div className="flex gap-3 mb-4">
                  <AlertCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                  <h3 className="font-bold text-foreground">Pro Tips</h3>
                </div>
                <ul className="space-y-3 text-sm text-foreground">
                  <li>• Use fresh, high-quality mushrooms for best flavor</li>
                  <li>• Keep the broth warm throughout cooking</li>
                  <li>• Add broth gradually to achieve the perfect creamy texture</li>
                  <li>• Finish with fresh parsley for color and freshness</li>
                </ul>
              </div>

              {/* Related Recipes */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-foreground mb-4">Similar Recipes</h3>
                <div className="space-y-4">
                  {[
                    { title: "Seafood Risotto", icon: "🦐" },
                    { title: "Parmesan Crusted Pasta", icon: "🍝" },
                    { title: "Creamy Garlic Bread", icon: "🥖" },
                  ].map((rec, idx) => (
                    <Link
                      key={idx}
                      href="#"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition"
                    >
                      <span className="text-2xl">{rec.icon}</span>
                      <span className="font-medium text-foreground text-sm">{rec.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="bg-secondary py-12 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8">Reviews & Comments</h2>

            {/* Write Review */}
            {!showReviewForm ? (
              <button
                onClick={() => setShowReviewForm(true)}
                className="w-full mb-8 p-4 border-2 border-dashed border-primary rounded-xl text-primary font-semibold hover:bg-primary/5 transition"
              >
                + Write a Review
              </button>
            ) : (
              <div className="bg-card border border-border rounded-xl p-6 mb-8">
                <h3 className="font-bold text-foreground mb-4">Share Your Experience</h3>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-foreground mb-2">Your Rating</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setUserRating(star)}
                        className={`text-3xl transition ${userRating >= star ? "text-accent" : "text-muted"}`}
                      >
                        ⭐
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your thoughts about this recipe..."
                  className="w-full p-3 border border-border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleSubmitReview}
                    className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
                  >
                    Submit Review
                  </button>
                  <button
                    onClick={() => setShowReviewForm(false)}
                    className="flex-1 py-2 border border-border rounded-lg font-semibold hover:bg-muted transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Reviews List */}
            <div className="space-y-6">
              {recipe.userReviews.map((review) => (
                <div key={review.id} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold text-foreground">{review.author}</p>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < review.rating ? "text-accent" : "text-muted"}>
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-foreground">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
