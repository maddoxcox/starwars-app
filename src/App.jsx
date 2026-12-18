import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import CharacterGrid from './pages/CharacterGrid'

const CharacterDetail = React.lazy(() => import('./pages/CharacterDetail'))

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CharacterGrid />} />
      <Route
        path="/character/:id"
        element={
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">
                <p className="text-gray-400">Loading…</p>
              </div>
            }
          >
            <CharacterDetail />
          </Suspense>
        }
      />
    </Routes>
  )
}
