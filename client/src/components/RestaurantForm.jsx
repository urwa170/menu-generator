import React, { useState, useEffect } from 'react'
import { ChefHat, Utensils, List, Loader2, AlertCircle } from 'lucide-react'
import { fetchMenuTemplates } from '../services/api.js'

const cuisineIcons = {
  Italian: '🍝',
  Mexican: '🌮',
  Japanese: '🍣',
  American: '🍔',
  Mediterranean: '🥗',
  Indian: '🍛',
  Chinese: '🥟',
  French: '🥖'
}

const categoryLabels = {
  starters: 'Starters & Appetizers',
  mainCourse: 'Main Course',
  desserts: 'Desserts',
  drinks: 'Drinks'
}

export default function RestaurantForm({ onSubmit, loading, error }) {
  const [restaurantName, setRestaurantName] = useState('')
  const [cuisine, setCuisine] = useState('')
  const [categories, setCategories] = useState(['all'])
  const [templates, setTemplates] = useState([])

  useEffect(() => {
    fetchMenuTemplates()
      .then(setTemplates)
      .catch(() => setTemplates(['Italian', 'Mexican', 'Japanese', 'American', 'Mediterranean']))
  }, [])

  const handleCategoryChange = (cat) => {
    if (categories.includes(cat)) {
      setCategories(categories.filter(c => c !== cat))
    } else {
      if (categories.length < 4) {
        setCategories([...categories, cat])
      }
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!restaurantName || !cuisine) return
    onSubmit({ restaurantName, cuisine, categories })
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-2xl mx-auto">
      <form onSubmit={handleSubmit}>
        {/* Restaurant Name */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Restaurant Name
          </label>
          <div className="relative">
            <Utensils className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={restaurantName}
              onChange={(e) => setRestaurantName(e.target.value)}
              placeholder="e.g. Bella Vita Trattoria"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Cuisine Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Cuisine Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {templates.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCuisine(c)}
                disabled={loading}
                className={`p-4 bg-gray-50 border-2 rounded-lg transition-all ${
                  cuisine === c
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">{cuisineIcons[c] || '🍽️'}</div>
                <div className="text-sm font-medium text-gray-700">{c}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Menu Categories */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Menu Sections
          </label>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <label key={key} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <input
                  type="checkbox"
                  checked={categories.includes(key)}
                  onChange={() => handleCategoryChange(key)}
                  disabled={loading}
                  className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !restaurantName || !cuisine}
          className="w-full py-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <ChefHat className="w-5 h-5" />
          )}
          Generate My Menu
        </button>
      </form>
    </div>
  )
}