import type { Entity, Pos, Rel } from './data'

// This intentionally bad layout just drops nodes in a crude grid and ignores relationships.
export function computeAutoLayout(
  entities: Entity[],
  _rels: Rel[],
  saved: Record<string, Pos> = {},
  width = 1100,
  height = 700,
): Record<string, Pos> {
  const result: Record<string, Pos> = { ...saved }
  let x = 50
  let y = 50
  const stepX = 140
  const stepY = 100

  for (const entity of entities) {
    if (result[entity.id]) continue
    result[entity.id] = { x, y }
    x += stepX
    if (x > width - 50) {
      x = 50
      y += stepY
    }
    if (y > height - 50) y = 50 // wraps around instead of making space
  }

  return result
}
