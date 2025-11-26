"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Edit2, LogOut, Trash2, Eye, Settings } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function UserProfilePage() {
  const [activeTab, setActiveTab] = useState<"saved" | "submitted">("saved")
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileData, setProfileData] = useState({
    username: "Alex Johnson",
    email: "alex@example.com",
    bio: "Food lover and home cook passionate about sharing delicious recipes.",
    profileImage: "/placeholder.svg?key=profile",
    joinDate: "January 2024",
    recipesCount: 12,
    followersCount: 234,
  })

  const [editFormData, setEditFormData] = useState(profileData)

  // Mock saved recipes
  const savedRecipes = [
    {
      id: 1,
      title: "Creamy Mushroom Risotto",
      category: "Main Course",
      rating: 4.8,
      image: "/placeholder.svg?key=saved1",
    },
    { id: 2, title: "Chocolate Lava Cake", category: "Dessert", rating: 4.9, image: "/placeholder.svg?key=saved2" },
    { id: 3, title: "Fresh Green Salad", category: "Vegan", rating: 4.6, image: "/placeholder.svg?key=saved3" },
    { id: 4, title: "Spicy Thai Curry", category: "Main Course", rating: 4.7, image: "/placeholder.svg?key=saved4" },
    { id: 5, title: "Blueberry Pancakes", category: "Breakfast", rating: 4.5, image: "/placeholder.svg?key=saved5" },
    { id: 6, title: "Vegan Buddha Bowl", category: "Vegan", rating: 4.7, image: "/placeholder.svg?key=saved6" },
  ]

  // Mock submitted recipes
  const submittedRecipes = [
    {
      id: 101,
      title: "Homemade Pasta from Scratch",
      category: "Main Course",
      rating: 4.6,
      reviews: 89,
      image: "/placeholder.svg?key=sub1",
      status: "Published",
    },
    {
      id: 102,
      title: "Quick Weeknight Stir Fry",
      category: "Main Course",
      rating: 4.4,
      reviews: 45,
      image: "/placeholder.svg?key=sub2",
      status: "Published",
    },
    {
      id: 103,
      title: "Vegan Chocolate Mousse",
      category: "Dessert",
      rating: 4.8,
      reviews: 126,
      image: "/placeholder.svg?key=sub3",
      status: "Published",
    },
    {
      id: 104,
      title: "Tropical Smoothie Bowl",
      category: "Breakfast",
      rating: 0,
      reviews: 0,
      image: "/placeholder.svg?key=sub4",
      status: "Pending",
    },
  ]

  const handleSaveProfile = () => {
    setProfileData(editFormData)
    setIsEditingProfile(false)
  }

  const handleDeleteRecipe = (id: number) => {
    alert(`Recipe ${id} has been deleted.`)
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Profile Header */}
        <section className="bg-gradient-to-br from-primary/20 to-accent/20 py-12 px-4 md:px-8 border-b border-border">
          <div className="max-w-6xl mx-auto">
            {isEditingProfile ? (
              <div className="bg-card rounded-xl p-8 border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-6">Edit Profile</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Username</label>
                    <input
                      type="text"
                      value={editFormData.username}
                      onChange={(e) => setEditFormData({ ...editFormData, username: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      value={editFormData.email}
                      onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Bio</label>
                    <textarea
                      value={editFormData.bio}
                      onChange={(e) => setEditFormData({ ...editFormData, bio: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveProfile}
                      className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setIsEditingProfile(false)}
                      className="flex-1 py-2 border border-border rounded-lg font-semibold hover:bg-muted transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Profile Image */}
                <div className="flex-shrink-0">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-lg">
                    <Image
                      src={profileData.profileImage || "/placeholder.svg"}
                      alt={profileData.username}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Profile Info */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-foreground mb-1">{profileData.username}</h1>
                      <p className="text-muted-foreground">Joined {profileData.joinDate}</p>
                    </div>
                    <button
                      onClick={() => setIsEditingProfile(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
                    >
                      <Edit2 size={18} />
                      Edit Profile
                    </button>
                  </div>

                  <p className="text-foreground mb-6 max-w-md">{profileData.bio}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-6 mb-6">
                    <div className="bg-card border border-border p-4 rounded-lg">
                      <p className="text-muted-foreground text-sm font-semibold uppercase">Recipes</p>
                      <p className="text-2xl font-bold text-primary mt-1">{profileData.recipesCount}</p>
                    </div>
                    <div className="bg-card border border-border p-4 rounded-lg">
                      <p className="text-muted-foreground text-sm font-semibold uppercase">Followers</p>
                      <p className="text-2xl font-bold text-accent mt-1">{profileData.followersCount}</p>
                    </div>
                    <div className="bg-card border border-border p-4 rounded-lg">
                      <p className="text-muted-foreground text-sm font-semibold uppercase">Email</p>
                      <p className="text-sm font-bold text-foreground mt-1 truncate">{profileData.email}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-semibold">
                      <Settings size={18} />
                      Settings
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-semibold text-destructive">
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Tabs */}
        <section className="py-8 px-4 md:px-8 bg-secondary border-b border-border">
          <div className="max-w-6xl mx-auto">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab("saved")}
                className={`pb-4 font-semibold border-b-2 transition ${
                  activeTab === "saved"
                    ? "text-primary border-b-primary"
                    : "text-muted-foreground border-b-transparent hover:text-foreground"
                }`}
              >
                Saved Recipes ({savedRecipes.length})
              </button>
              <button
                onClick={() => setActiveTab("submitted")}
                className={`pb-4 font-semibold border-b-2 transition ${
                  activeTab === "submitted"
                    ? "text-primary border-b-primary"
                    : "text-muted-foreground border-b-transparent hover:text-foreground"
                }`}
              >
                Submitted Recipes ({submittedRecipes.length})
              </button>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            {activeTab === "saved" ? (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Your Saved Recipes</h2>
                {savedRecipes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedRecipes.map((recipe) => (
                      <Link href={`/recipes/${recipe.id}`} key={recipe.id}>
                        <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition duration-300 cursor-pointer h-full flex flex-col">
                          <div className="relative h-40 overflow-hidden bg-muted">
                            <Image
                              src={recipe.image || "/placeholder.svg"}
                              alt={recipe.title}
                              fill
                              className="object-cover hover:scale-105 transition duration-300"
                            />
                          </div>
                          <div className="p-4 flex flex-col flex-1">
                            <p className="text-xs font-semibold text-primary uppercase mb-2">{recipe.category}</p>
                            <h3 className="font-bold text-foreground mb-3 line-clamp-2">{recipe.title}</h3>
                            <div className="flex items-center gap-1 mt-auto">
                              <span className="text-sm font-semibold">⭐ {recipe.rating}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-muted-foreground">
                      No saved recipes yet.{" "}
                      <Link href="/recipes" className="text-primary hover:underline">
                        Browse recipes
                      </Link>{" "}
                      to start saving.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Your Submitted Recipes</h2>
                {submittedRecipes.length > 0 ? (
                  <div className="space-y-4">
                    {submittedRecipes.map((recipe) => (
                      <div
                        key={recipe.id}
                        className="bg-card border border-border rounded-xl p-6 flex gap-6 items-center hover:shadow-md transition"
                      >
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={recipe.image || "/placeholder.svg"}
                            alt={recipe.title}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-bold text-lg text-foreground">{recipe.title}</h3>
                              <p className="text-sm text-muted-foreground">{recipe.category}</p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                recipe.status === "Published"
                                  ? "bg-primary/10 text-primary"
                                  : "bg-accent/10 text-accent"
                              }`}
                            >
                              {recipe.status}
                            </span>
                          </div>

                          {recipe.status === "Published" && (
                            <div className="flex gap-4 text-sm text-muted-foreground">
                              <span>⭐ {recipe.rating}</span>
                              <span>{recipe.reviews} reviews</span>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2 flex-shrink-0">
                          <Link href={`/recipes/${recipe.id}`} className="p-2 hover:bg-muted rounded-lg transition">
                            <Eye size={20} className="text-foreground" />
                          </Link>
                          <button className="p-2 hover:bg-muted rounded-lg transition">
                            <Edit2 size={20} className="text-foreground" />
                          </button>
                          <button
                            onClick={() => handleDeleteRecipe(recipe.id)}
                            className="p-2 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition"
                          >
                            <Trash2 size={20} className="text-destructive" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-muted-foreground">
                      You haven't submitted any recipes yet.{" "}
                      <Link href="/submit" className="text-primary hover:underline">
                        Submit your first recipe
                      </Link>
                      .
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
