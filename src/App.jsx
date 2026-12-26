import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import CharacterGrid from './pages/CharacterGrid'
import Navbar from './components/Navbar'

const CharacterDetail = React.lazy(() => import('./pages/CharacterDetail'))
const FamilyTree = React.lazy(() => import('./pages/FamilyTree'))

const suspense = (children) => (
  <Suspense
    fallback={
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-400">Loading…</p>
      </div>
    }
  >
    {children}
  </Suspense>
)

export default function App() {
  return (
    <div className="min-h-screen bg-black pt-8">
      <Navbar />
      <div className="px-32">
      <Routes>
        <Route path="/" element={<CharacterGrid />} />
        <Route path="/character/:id" element={suspense(<CharacterDetail />)} />
        <Route path="/family-tree" element={suspense(<FamilyTree />)} />
      </Routes>
      </div>
    </div>
  )
}
