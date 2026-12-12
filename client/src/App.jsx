import React, { useState } from 'react'
import RestaurantForm from './components/RestaurantForm.jsx'
import MenuDisplay from './components/MenuDisplay.jsx'
import { generateMenu, fetchMenuTemplates } from './services/api.js'

export default function App() {
  const [menu, setMenu] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerateMenu = async (formData) => {
    setLoading(true)
    setError('')
    try {
      const menuData = await generateMenu(formData)
      setMenu(menuData)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const handleNewMenu = () => {
    setMenu(null)
    setError('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            🎨 AI Restaurant Menu Generator
          </h1>
          <p className="text-lg text-gray-600">
            Create professional menus in seconds
          </p>
        </header>

        {/* Form or Menu Display */}
        {!menu && (
          <RestaurantForm
            onSubmit={handleGenerateMenu}
            loading={loading}
            error={error}
          />
        )}

        {menu && (
          <MenuDisplay
            menu={menu}
            onNewMenu={handleNewMenu}
          />
        )}
      </div>
    </div>
  )
}