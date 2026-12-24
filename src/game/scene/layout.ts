export type AreaId = 'director' | 'employees' | 'meeting' | 'lounge' | 'restroom' | 'outdoor'
export type StationKind = 'desk' | 'seat' | 'point'

export interface Station {
  id: string
  label: string
  kind: StationKind
  area: AreaId
  position: [number, number]
  heading: number
  footprint: [number, number]
  approach: { position: [number, number]; radius: number }
}

export interface CameraView {
  id: string
  label: string
  area: AreaId | 'all'
  target: [number, number, number]
  offset: [number, number, number]
  minDistance: number
  maxDistance: number
  minAzimuthAngle: number
  maxAzimuthAngle: number
  minPolarAngle: number
  maxPolarAngle: number
}

export const floorBounds = { minX: -14, maxX: 14, minZ: -10, maxZ: 10 }

export interface WallSegment { id: string; x: number; z: number; width: number; depth: number; height: number; color?: string }

export const wallSegments: WallSegment[] = [
  { id: 'outer-north', x: 0, z: -9.9, width: 28, depth: 0.2, height: 2.6 },
  { id: 'outer-west', x: -13.9, z: 0, width: 0.2, depth: 20, height: 2.6 },
  { id: 'outer-east', x: 13.9, z: 0, width: 0.2, depth: 20, height: 1.2, color: '#7b9b83' },
  { id: 'outer-south', x: 0, z: 9.9, width: 28, depth: 0.2, height: 1.2, color: '#7b9b83' },
  { id: 'director-front-west', x: -11, z: -2, width: 6, depth: 0.16, height: 2.7 },
  { id: 'director-front-east', x: -6, z: -2, width: 2, depth: 0.16, height: 2.7 },
  { id: 'meeting-front-west', x: -10.5, z: 4, width: 5, depth: 0.15, height: 2.35 },
  { id: 'meeting-front-east', x: -5, z: 4, width: 2, depth: 0.15, height: 2.35 },
  { id: 'lounge-front-west', x: -2, z: 4, width: 4, depth: 0.15, height: 2.35 },
  { id: 'lounge-front-east', x: 3.25, z: 4, width: 3.5, depth: 0.15, height: 2.35 },
  { id: 'restroom-front-west', x: 5.65, z: 4, width: 1.3, depth: 0.15, height: 2.35 },
  { id: 'restroom-front-east', x: 8.25, z: 4, width: 1.5, depth: 0.15, height: 2.35 },
  { id: 'meeting-lounge-divider', x: -4, z: 6.9, width: 0.15, depth: 5.8, height: 2.35 },
  { id: 'lounge-restroom-divider', x: 5, z: 6.9, width: 0.15, depth: 5.8, height: 2.35 },
  { id: 'restroom-outdoor-divider', x: 9, z: 6.9, width: 0.15, depth: 5.8, height: 2.35 },
]

export const glassSegments = [
  { id: 'director-glass-north', z: -7.25, length: 3.5 },
  { id: 'director-glass-south', z: -4.65, length: 1.7 },
]

export const doorways = [
  { id: 'director-glass-door', boundary: 'x' as const, coordinate: -5, from: -3.8, to: -2.2 },
  { id: 'director-corridor-door', boundary: 'z' as const, coordinate: -2, from: -8, to: -7 },
  { id: 'meeting-door', boundary: 'z' as const, coordinate: 4, from: -8, to: -6 },
  { id: 'lounge-door', boundary: 'z' as const, coordinate: 4, from: 0, to: 1.5 },
  { id: 'restroom-door', boundary: 'z' as const, coordinate: 4, from: 6.3, to: 7.5 },
  { id: 'outdoor-opening', boundary: 'z' as const, coordinate: 4, from: 9, to: 13.8 },
]

const employeeXs = [-2, 2, 6, 10]
const employeeZs = [-6, -1.5]

const employeeStations: Station[] = employeeZs.flatMap((z, row) =>
  employeeXs.flatMap((x, col) => {
    const n = String(row * 4 + col + 1).padStart(2, '0')
    return [
      { id: `employee-desk-${n}`, label: `Bàn nhân viên ${n}`, kind: 'desk' as const, area: 'employees' as const, position: [x, z] as [number, number], heading: 0, footprint: [2, 1.1] as [number, number], approach: { position: [x, z + 1.55] as [number, number], radius: 0.45 } },
      { id: `employee-seat-${n}`, label: `Ghế nhân viên ${n}`, kind: 'seat' as const, area: 'employees' as const, position: [x, z + 1] as [number, number], heading: Math.PI, footprint: [0.65, 0.65] as [number, number], approach: { position: [x, z + 1.55] as [number, number], radius: 0.4 } },
    ]
  }),
)

export const stations: Station[] = [
  { id: 'director-desk', label: 'Bàn giám đốc', kind: 'desk', area: 'director', position: [-8.5, -5.7], heading: -Math.PI / 2, footprint: [1.3, 2], approach: { position: [-10.6, -5.7], radius: 0.5 } },
  { id: 'director-seat', label: 'Ghế giám đốc', kind: 'seat', area: 'director', position: [-10, -5.7], heading: -Math.PI / 2, footprint: [0.65, 0.65], approach: { position: [-10.6, -5.7], radius: 0.4 } },
  { id: 'director-guest-seat', label: 'Ghế tiếp khách', kind: 'seat', area: 'director', position: [-6.5, -5.7], heading: Math.PI / 2, footprint: [0.65, 0.65], approach: { position: [-6.5, -4.8], radius: 0.4 } },
  ...employeeStations,
  { id: 'meeting-table', label: 'Bàn họp', kind: 'desk', area: 'meeting', position: [-9, 6.5], heading: 0, footprint: [3, 1.4], approach: { position: [-9, 5], radius: 0.5 } },
  { id: 'meeting-seat-n', label: 'Ghế họp phía bắc', kind: 'seat', area: 'meeting', position: [-9, 5.2], heading: 0, footprint: [0.65, 0.65], approach: { position: [-9, 4.55], radius: 0.4 } },
  { id: 'meeting-seat-s', label: 'Ghế họp phía nam', kind: 'seat', area: 'meeting', position: [-9, 7.8], heading: Math.PI, footprint: [0.65, 0.65], approach: { position: [-9, 8.45], radius: 0.4 } },
  { id: 'meeting-seat-w', label: 'Ghế họp phía tây', kind: 'seat', area: 'meeting', position: [-11.1, 6.5], heading: Math.PI / 2, footprint: [0.65, 0.65], approach: { position: [-11.75, 6.5], radius: 0.4 } },
  { id: 'meeting-seat-e', label: 'Ghế họp phía đông', kind: 'seat', area: 'meeting', position: [-6.9, 6.5], heading: -Math.PI / 2, footprint: [0.65, 0.65], approach: { position: [-6.25, 6.5], radius: 0.4 } },
  { id: 'lounge-sofa', label: 'Ghế nghỉ', kind: 'seat', area: 'lounge', position: [-1, 7], heading: -Math.PI / 2, footprint: [2, 0.8], approach: { position: [-1, 6.2], radius: 0.5 } },
  { id: 'lounge-table', label: 'Bàn nghỉ', kind: 'desk', area: 'lounge', position: [1.3, 7], heading: 0, footprint: [1, 0.6], approach: { position: [1.3, 6.2], radius: 0.4 } },
  { id: 'kitchenette', label: 'Khu ăn uống', kind: 'point', area: 'lounge', position: [3.5, 8.6], heading: Math.PI, footprint: [0.6, 0.6], approach: { position: [3.5, 7.8], radius: 0.5 } },
  { id: 'restroom-stall-1', label: 'Buồng vệ sinh 1', kind: 'point', area: 'restroom', position: [6.2, 7.5], heading: 0, footprint: [0.6, 0.6], approach: { position: [6.2, 6.3], radius: 0.4 } },
  { id: 'restroom-stall-2', label: 'Buồng vệ sinh 2', kind: 'point', area: 'restroom', position: [7.8, 7.5], heading: 0, footprint: [0.6, 0.6], approach: { position: [7.8, 6.3], radius: 0.4 } },
  { id: 'outdoor-bench', label: 'Ghế ngoài trời', kind: 'seat', area: 'outdoor', position: [11.2, 7.3], heading: Math.PI, footprint: [2, 0.65], approach: { position: [11.2, 6.4], radius: 0.5 } },
]

const seatView = (x: number, z: number, n: number): CameraView => ({
  id: `employee-${String(n).padStart(2, '0')}`,
  label: `Bàn nhân viên ${String(n).padStart(2, '0')}`,
  area: 'employees', target: [x, 0.8, z], offset: [0, 2.8, 3.2],
  minDistance: 2.7, maxDistance: 3.8,
  minAzimuthAngle: -0.45, maxAzimuthAngle: 0.45,
  minPolarAngle: 0.45, maxPolarAngle: 0.9,
})

export const cameraViews: CameraView[] = [
  { id: 'overview', label: 'Toàn cảnh văn phòng', area: 'all', target: [0, 0, 0], offset: [18, 30, 21], minDistance: 32, maxDistance: 48, minAzimuthAngle: -Math.PI, maxAzimuthAngle: Math.PI, minPolarAngle: 0.2, maxPolarAngle: 0.95 },
  { id: 'director', label: 'Phòng giám đốc', area: 'director', target: [-2, 1.1, -5.7], offset: [-9.6, 2.8, 0], minDistance: 9.8, maxDistance: 10.5, minAzimuthAngle: -1.75, maxAzimuthAngle: -1.4, minPolarAngle: 1.15, maxPolarAngle: 1.3 },
  ...employeeZs.flatMap((z, row) => employeeXs.map((x, col) => seatView(x, z, row * 4 + col + 1))),
  { id: 'meeting', label: 'Phòng họp', area: 'meeting', target: [-9, 0.6, 6.5], offset: [0, 3.9, 2.5], minDistance: 4.2, maxDistance: 4.8, minAzimuthAngle: -0.35, maxAzimuthAngle: 0.35, minPolarAngle: 0.5, maxPolarAngle: 0.75 },
  { id: 'lounge', label: 'Khu nghỉ và ăn uống', area: 'lounge', target: [0, 0.5, 7], offset: [0, 3.4, 2.1], minDistance: 3.7, maxDistance: 4.1, minAzimuthAngle: -0.35, maxAzimuthAngle: 0.35, minPolarAngle: 0.45, maxPolarAngle: 0.7 },
  { id: 'restroom', label: 'Nhà vệ sinh', area: 'restroom', target: [7, 0.5, 7.5], offset: [0, 3.3, -2.5], minDistance: 3.5, maxDistance: 4.2, minAzimuthAngle: 2.85, maxAzimuthAngle: 3.43, minPolarAngle: 0.5, maxPolarAngle: 0.8 },
  { id: 'outdoor', label: 'Khu ngoài trời', area: 'outdoor', target: [11.2, 0.5, 7.3], offset: [0, 2.8, -2.5], minDistance: 3.2, maxDistance: 4.1, minAzimuthAngle: 2.8, maxAzimuthAngle: 3.48, minPolarAngle: 0.55, maxPolarAngle: 0.95 },
]

export function getCameraView(id: string): CameraView {
  return cameraViews.find(view => view.id === id) ?? cameraViews[0]
}
