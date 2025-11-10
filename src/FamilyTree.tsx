import { useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { computeAutoLayout } from './computeAutoLayout'
import type { Pos, RelType } from './data'
import { entities, rels } from './data'

const colors: Record<RelType, string> = {
  Family: '#111',
  Financial: '#1565c0',
  Legal: '#6a1b9a',
}

const svgSize = { width: 1200, height: 760 }
const dashedPattern = /ex|estranged/i

type DragState = { id: string; offsetX: number; offsetY: number } | null

export function FamilyTree() {
  const [positions, setPositions] = useState<Record<string, Pos>>({})
  const [visible, setVisible] = useState<Record<RelType, boolean>>({
    Family: true,
    Financial: true,
    Legal: true,
  })
  const [dragging, setDragging] = useState<DragState>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    setPositions(computeAutoLayout(entities, rels))
  }, [])

  const pointer = (evt: ReactMouseEvent<Element, MouseEvent>) => {
    const rect = svgRef.current?.getBoundingClientRect()
    return rect
      ? { x: evt.clientX - rect.left, y: evt.clientY - rect.top }
      : { x: 0, y: 0 }
  }

  const toggle = (type: RelType) =>
    setVisible((prev) => ({ ...prev, [type]: !prev[type] }))

  const startDrag = (id: string) => (evt: ReactMouseEvent<SVGGElement>) => {
    evt.stopPropagation()
    const pos = positions[id]
    if (!pos) return
    const p = pointer(evt)
    setDragging({ id, offsetX: pos.x - p.x, offsetY: pos.y - p.y })
  }

  const updateDrag = (evt: ReactMouseEvent<SVGSVGElement>) => {
    if (!dragging) return
    const p = pointer(evt)
    setPositions((prev) => ({
      ...prev,
      [dragging.id]: { x: p.x + dragging.offsetX, y: p.y + dragging.offsetY },
    }))
  }

  const stopDrag = () => setDragging(null)

  const reset = () => setPositions(computeAutoLayout(entities, rels))

  return (
    <div className="shell">
      <div className="controls">
        {(Object.keys(visible) as RelType[]).map((type) => (
          <button
            key={type}
            onClick={() => toggle(type)}
            aria-pressed={visible[type]}
          >
            {visible[type] ? 'Hide' : 'Show'} {type}
          </button>
        ))}
        <button onClick={reset}>Reset</button>
      </div>
      <svg
        ref={svgRef}
        {...svgSize}
        onMouseMove={updateDrag}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        role="group"
      >
        {rels
          .filter((rel) => visible[rel.type])
          .map((rel) => {
            const from = positions[rel.from]
            const to = positions[rel.to]
            if (!from || !to) return null
            return (
              <line
                key={rel.id}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={colors[rel.type]}
                strokeWidth={2}
                strokeDasharray={
                  rel.type === 'Family' && dashedPattern.test(rel.label)
                    ? '6,6'
                    : undefined
                }
              />
            )
          })}
        {entities.map((entity) => {
          const pos = positions[entity.id]
          if (!pos) return null
          return (
            <g
              key={entity.id}
              transform={`translate(${pos.x - 80}, ${pos.y - 35})`}
              onMouseDown={startDrag(entity.id)}
              className="node-group"
              tabIndex={0}
            >
              <rect
                width={160}
                height={70}
                rx={12}
                fill="#fff"
                stroke="#424242"
                strokeWidth={1.5}
                className="node"
              />
              <text x={80} y={30} textAnchor="middle" fontWeight={600}>
                {entity.name}
              </text>
              <text x={80} y={48} textAnchor="middle" fontSize={13} fill="#555">
                {entity.kind}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
