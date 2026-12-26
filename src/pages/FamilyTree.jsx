import { useState, useRef, useEffect, useCallback } from 'react'
import { useImages } from '../hooks/useImages'
import { getPortrait } from '../api/images'
import FamilyNode from '../components/FamilyNode'
import familiesData from '../data/families.json'

// Build a SWAPI-style URL from an id so getPortrait works the same way as everywhere else
function buildUrl(id) {
  return `https://swapi.dev/api/people/${id}/`
}

export default function FamilyTree() {
  const [selectedId, setSelectedId] = useState(familiesData.families[0].id)
  const { imageMap, nameMap } = useImages()

  const family = familiesData.families.find((f) => f.id === selectedId)

  // Group nodes by generation
  const generations = []
  family.nodes.forEach((node) => {
    if (!generations[node.generation]) generations[node.generation] = []
    generations[node.generation].push(node)
  })

  // Refs for each node — keyed by node id — so we can read their screen positions
  const nodeRefs = useRef({})
  const containerRef = useRef(null)

  // SVG lines state — recalculated after render
  const [lines, setLines] = useState([])

  const calculateLines = useCallback(() => {
    if (!containerRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()

    const getCenter = (id) => {
      const el = nodeRefs.current[id]
      if (!el) return null
      const rect = el.getBoundingClientRect()
      return {
        x: rect.left + rect.width / 2 - containerRect.left,
        y: rect.top + rect.height / 2 - containerRect.top,
        top: rect.top - containerRect.top,
        bottom: rect.bottom - containerRect.top,
      }
    }

    const newLines = []

    // Partner lines — horizontal line between partners
    family.partners.forEach(({ person1, person2 }) => {
      const a = getCenter(person1)
      const b = getCenter(person2)
      if (!a || !b) return
      newLines.push({ type: 'partner', x1: a.x, y1: a.y, x2: b.x, y2: b.y })
    })

    // Parent-child lines — from parent bottom down to child top
    family.parentChild.forEach(({ parent, child }) => {
      const p = getCenter(parent)
      const c = getCenter(child)
      if (!p || !c) return
      newLines.push({
        type: 'parentChild',
        x1: p.x,
        y1: p.bottom,
        x2: c.x,
        y2: c.top,
      })
    })

    setLines(newLines)
  }, [family])

  useEffect(() => {
    // Small delay lets the DOM settle before measuring
    const id = setTimeout(calculateLines, 50)
    return () => clearTimeout(id)
  }, [calculateLines, selectedId, imageMap])

  // Recalculate if the window resizes
  useEffect(() => {
    window.addEventListener('resize', calculateLines)
    return () => window.removeEventListener('resize', calculateLines)
  }, [calculateLines])

  return (
    <div className="p-6">
      <h1 className="text-[#FFE81F] text-4xl font-bold text-center mb-6 tracking-wide">
        Family Tree
      </h1>

      {/* Family selector */}
      <div className="flex justify-center gap-3 mb-12 flex-wrap">
        {familiesData.families.map((f) => (
          <button
            key={f.id}
            onClick={() => setSelectedId(f.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              f.id === selectedId
                ? 'bg-[#FFE81F] text-black'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>

      {/* Tree */}
      <div ref={containerRef} className="relative">
        {/* SVG layer for connection lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ overflow: 'visible' }}
        >
          {lines.map((line, i) => {
            if (line.type === 'partner') {
              return (
                <line
                  key={i}
                  x1={line.x1} y1={line.y1}
                  x2={line.x2} y2={line.y2}
                  stroke="#FFE81F"
                  strokeWidth="2"
                  strokeOpacity="0.6"
                />
              )
            }
            // Parent-child: elbow line (down then across)
            const midY = (line.y1 + line.y2) / 2
            return (
              <path
                key={i}
                d={`M ${line.x1} ${line.y1} L ${line.x1} ${midY} L ${line.x2} ${midY} L ${line.x2} ${line.y2}`}
                fill="none"
                stroke="#6b7280"
                strokeWidth="2"
              />
            )
          })}
        </svg>

        {/* Generations */}
        <div className="flex flex-col gap-16">
          {generations.map((gen, genIndex) => (
            <div key={genIndex} className="flex justify-center gap-12 flex-wrap">
              {gen.map((node) => {
                const url = buildUrl(node.id)
                const portrait = getPortrait(url, node.name, imageMap, nameMap)
                return (
                  <FamilyNode
                    key={node.id}
                    id={node.id}
                    name={node.name}
                    portrait={portrait}
                    nodeRef={(el) => { nodeRefs.current[node.id] = el }}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
