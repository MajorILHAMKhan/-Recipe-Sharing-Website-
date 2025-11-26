import Link from "next/link"
import { Mail, Facebook, Twitter, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">🍳 RecipeHub</h3>
            <p className="text-sm opacity-80">Discover, share, and cook delicious recipes from around the world.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/recipes" className="hover:underline">
                  Recipes
                </Link>
              </li>
              <li>
                <Link href="/submit" className="hover:underline">
                  Submit
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/recipes?category=breakfast" className="hover:underline">
                  Breakfast
                </Link>
              </li>
              <li>
                <Link href="/recipes?category=vegan" className="hover:underline">
                  Vegan
                </Link>
              </li>
              <li>
                <Link href="/recipes?category=desserts" className="hover:underline">
                  Desserts
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@recipehub.com" className="hover:underline">
                  info@recipehub.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm opacity-80">&copy; 2025 RecipeHub. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-accent transition">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="hover:text-accent transition">
              <Twitter size={20} />
            </Link>
            <Link href="#" className="hover:text-accent transition">
              <Instagram size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
