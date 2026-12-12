import React from 'react'
import { ChefHat, Download, RotateCw, X } from 'lucide-react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function MenuDisplay({ menu, onNewMenu }) {
  const wrapperRef = React.useRef(null)

  const handleDownloadPDF = async () => {
    if (!wrapperRef.current) return

    const menuElement = wrapperRef.current
    const canvas = await html2canvas(menuElement, {
      scale: 2,
      useCORS: true,
      backgroundColor: null
    })
    const imgData = canvas.toDataURL('image/png')

    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    const imgProps = pdf.getImageProperties(imgData)
    const imgWidth = pdfWidth
    const imgHeight = (imgProps.height * imgWidth) / imgProps.width

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
    pdf.save(`${menu.restaurantName.replace(/\s+/g, '_')}_Menu.pdf`)
  }

  const getItemIcon = () => {
    const icons = ['🍽️', '🥘', '🍳', '🥗', '🍤', '🥪', '🍛', '🥘']
    return icons[Math.floor(Math.random() * icons.length)]
  }

  return (
    <div ref={wrapperRef} className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Menu Header */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white p-6 md:p-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">{menu.restaurantName}</h2>
        <p className="text-primary-100 text-lg">{menu.cuisine} Cuisine</p>
        <div className="mt-4 text-3xl">{getItemIcon()}</div>
      </div>

      {/* Menu Sections */}
      <div className="p-6 md:p-8">
        {menu.sections.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-100">
              {section.title}
            </h3>
            <ul className="space-y-3">
              {section.items.map((item, idx) => (
                <li key={idx} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{item.name}</div>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  </div>
                  <span className="ml-4 text-lg font-bold text-primary-600">
                    ${item.price.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="p-6 md:p-8 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={onNewMenu}
          className="flex items-center gap-2 px-5 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-all"
        >
          <RotateCw className="w-4 h-4" />
          Create New Menu
        </button>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Ready to share?</span>
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-all"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  )
}