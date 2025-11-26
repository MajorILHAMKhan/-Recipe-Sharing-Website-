"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Plus, X, Upload } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function SubmitRecipePage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "main",
    difficulty: "medium",
    cookingTime: "",
    servings: "",
    description: "",
    ingredients: [{ name: "", quantity: "", unit: "g" }],
    steps: [""],
    image: null as File | null,
    imagePreview: "",
  })

  const categories = ["Breakfast", "Main Course", "Vegan", "Dessert", "Appetizer", "Salad", "Soup"]
  const difficulties = ["Easy", "Medium", "Hard"]
  const units = ["g", "kg", "ml", "l", "tbsp", "tsp", "cup", "piece", "whole"]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file),
      }))
    }
  }

  const handleIngredientChange = (index: number, field: string, value: string) => {
    const newIngredients = [...formData.ingredients]
    newIngredients[index] = { ...newIngredients[index], [field]: value }
    setFormData((prev) => ({ ...prev, ingredients: newIngredients }))
  }

  const addIngredient = () => {
    setFormData((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, { name: "", quantity: "", unit: "g" }],
    }))
  }

  const removeIngredient = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index),
    }))
  }

  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...formData.steps]
    newSteps[index] = value
    setFormData((prev) => ({ ...prev, steps: newSteps }))
  }

  const addStep = () => {
    setFormData((prev) => ({
      ...prev,
      steps: [...prev.steps, ""],
    }))
  }

  const removeStep = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Validation
    if (!formData.title || !formData.cookingTime || !formData.servings) {
      alert("Please fill in all required fields.")
      return
    }
    if (formData.ingredients.some((ing) => !ing.name || !ing.quantity)) {
      alert("Please fill in all ingredient details.")
      return
    }
    if (formData.steps.some((step) => !step.trim())) {
      alert("Please fill in all cooking steps.")
      return
    }

    // Submit to backend
    console.log("Submitting recipe:", formData)
    alert("Recipe submitted successfully!")
    // Reset form or redirect
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-primary/5 py-12 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-2">Submit Your Recipe</h1>
            <p className="text-muted-foreground">
              Share your culinary creation with our community. Fill in the details below and submit your recipe.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="py-12 px-4 md:px-8">
          <form onSubmit={handleSubmit} className="max-w-4xl mx-auto bg-card border border-border rounded-xl p-8">
            {/* Recipe Title */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-foreground mb-2">
                Recipe Title <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Classic Chocolate Chip Cookies"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                required
              />
            </div>

            {/* Recipe Description */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-foreground mb-2">Recipe Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your recipe, its origin, and why you love it..."
                rows={4}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
              />
            </div>

            {/* Recipe Image */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-foreground mb-2">Recipe Image</label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                {formData.imagePreview ? (
                  <div className="relative">
                    <img
                      src={formData.imagePreview || "/placeholder.svg"}
                      alt="Preview"
                      className="h-64 object-cover rounded-lg mx-auto"
                    />
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, image: null, imagePreview: "" }))}
                      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                    >
                      <X size={18} />
                    </button>
                  </div>
                ) : (
                  <div>
                    <Upload className="mx-auto mb-3 text-muted-foreground" size={32} />
                    <p className="text-foreground font-semibold mb-2">Upload your recipe image</p>
                    <p className="text-muted-foreground text-sm mb-4">JPG, PNG up to 10MB</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-input"
                    />
                    <label
                      htmlFor="image-input"
                      className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg cursor-pointer hover:bg-primary/90 font-semibold"
                    >
                      Choose Image
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Basic Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Category <span className="text-accent">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat.toLowerCase()}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Difficulty <span className="text-accent">*</span>
                </label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  required
                >
                  {difficulties.map((diff) => (
                    <option key={diff} value={diff.toLowerCase()}>
                      {diff}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Cooking Time (min) <span className="text-accent">*</span>
                </label>
                <input
                  type="number"
                  name="cookingTime"
                  value={formData.cookingTime}
                  onChange={handleInputChange}
                  placeholder="e.g., 30"
                  min="1"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Servings <span className="text-accent">*</span>
                </label>
                <input
                  type="number"
                  name="servings"
                  value={formData.servings}
                  onChange={handleInputChange}
                  placeholder="e.g., 4"
                  min="1"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  required
                />
              </div>
            </div>

            {/* Ingredients Section */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">Ingredients</h2>
              <div className="space-y-3">
                {formData.ingredients.map((ingredient, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ingredient name"
                      value={ingredient.name}
                      onChange={(e) => handleIngredientChange(idx, "name", e.target.value)}
                      className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    />
                    <input
                      type="number"
                      placeholder="Quantity"
                      value={ingredient.quantity}
                      onChange={(e) => handleIngredientChange(idx, "quantity", e.target.value)}
                      className="w-24 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    />
                    <select
                      value={ingredient.unit}
                      onChange={(e) => handleIngredientChange(idx, "unit", e.target.value)}
                      className="w-20 px-2 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    >
                      {units.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeIngredient(idx)}
                      className="p-2 hover:bg-muted rounded-lg transition text-foreground"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addIngredient}
                className="mt-4 flex items-center gap-2 px-4 py-2 text-primary hover:bg-primary/10 rounded-lg font-semibold transition"
              >
                <Plus size={18} />
                Add Ingredient
              </button>
            </div>

            {/* Cooking Steps Section */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">Cooking Steps</h2>
              <div className="space-y-3">
                {formData.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <textarea
                      value={step}
                      onChange={(e) => handleStepChange(idx, e.target.value)}
                      placeholder={`Step ${idx + 1}: Describe this cooking step in detail...`}
                      rows={2}
                      className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    />
                    <button
                      type="button"
                      onClick={() => removeStep(idx)}
                      className="p-2 hover:bg-muted rounded-lg transition text-foreground"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addStep}
                className="mt-4 flex items-center gap-2 px-4 py-2 text-primary hover:bg-primary/10 rounded-lg font-semibold transition"
              >
                <Plus size={18} />
                Add Step
              </button>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-8 border-t border-border">
              <button
                type="submit"
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary/90 transition"
              >
                Submit Recipe
              </button>
              <Link
                href="/recipes"
                className="flex-1 py-3 border border-border text-foreground rounded-lg font-bold hover:bg-muted transition text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </>
  )
}
