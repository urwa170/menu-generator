const API_BASE = 'https://menu-generator-production-9e42ede7.up.railway.app/api'

export const fetchMenuTemplates = async () => {
  const res = await fetch(`${API_BASE}/menu-templates`)
  if (!res.ok) throw new Error('Failed to fetch templates')
  return res.json()
}

export const generateMenu = async (data) => {
  const res = await fetch(`${API_BASE}/generate-menu`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error || 'Failed to generate menu')
  }
  return res.json()
}

export const downloadPDF = async (menuData) => {
  const res = await fetch(`${API_BASE}/download-pdf`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(menuData)
  })
  if (!res.ok) throw new Error('Failed to download PDF')
  return res.blob()
}