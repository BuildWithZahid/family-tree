export type Entity = {
  id: string
  kind: 'Individual' | 'Business' | 'Trust'
  name: string
}

export type RelType = 'Family' | 'Financial' | 'Legal'

export type Rel = {
  id: string
  from: string
  to: string
  type: RelType
  label: string
}

export type Pos = { x: number; y: number }

export const entities: Entity[] = [
  { id: 'alice', kind: 'Individual', name: 'Alice Bennett' },
  { id: 'marco', kind: 'Individual', name: 'Marco Bennett' },
  { id: 'selene', kind: 'Individual', name: 'Selene Bennett' },
  { id: 'ivy', kind: 'Individual', name: 'Ivy Bennett' },
  { id: 'bbank', kind: 'Business', name: 'BrightBank' },
  { id: 'medtrust', kind: 'Trust', name: 'Bennett Medical Trust' },
  { id: 'cora', kind: 'Individual', name: 'Cora Bennett' },
  { id: 'atlasllc', kind: 'Business', name: 'Atlas Renovations' },
]

export const rels: Rel[] = [
  { id: 'r1', from: 'marco', to: 'alice', type: 'Family', label: 'Married' },
  { id: 'r2', from: 'alice', to: 'selene', type: 'Family', label: 'Mother' },
  { id: 'r3', from: 'marco', to: 'selene', type: 'Family', label: 'Father' },
  { id: 'r4', from: 'alice', to: 'ivy', type: 'Family', label: 'Guardian' },
  { id: 'r5', from: 'cora', to: 'ivy', type: 'Family', label: 'Adoptive Mother' },
  { id: 'r6', from: 'alice', to: 'bbank', type: 'Financial', label: 'Co-Borrower' },
  { id: 'r7', from: 'marco', to: 'bbank', type: 'Financial', label: 'Co-Borrower' },
  { id: 'r8', from: 'selene', to: 'medtrust', type: 'Legal', label: 'Medical POA' },
  { id: 'r9', from: 'cora', to: 'atlasllc', type: 'Financial', label: 'Investor' },
  { id: 'r10', from: 'atlasllc', to: 'bbank', type: 'Legal', label: 'Lien' },
  { id: 'r11', from: 'marco', to: 'cora', type: 'Family', label: 'Estranged Father' },
]
