import { describe, expect, it } from 'vitest'
import { cameraViews, doorways, floorBounds, glassSegments, stations, wallSegments } from '../../src/game/scene/layout'

const inside = ([x, z]: [number, number]) => x > floorBounds.minX && x < floorBounds.maxX && z > floorBounds.minZ && z < floorBounds.maxZ

describe('mặt bằng văn phòng P01', () => {
  it('có đúng 8 bàn/ghế nhân viên, bàn/ghế giám đốc, ghế tiếp khách và mọi khu vực', () => {
    expect(stations.filter(item => item.id.startsWith('employee-desk-'))).toHaveLength(8)
    expect(stations.filter(item => item.id.startsWith('employee-seat-'))).toHaveLength(8)
    expect(stations.map(item => item.id)).toContain('director-guest-seat')
    expect(new Set(stations.map(item => item.area))).toEqual(new Set(['director', 'employees', 'meeting', 'lounge', 'restroom', 'outdoor']))
  })

  it('mọi điểm có ID duy nhất, tọa độ/điểm tiếp cận trên sàn', () => {
    expect(new Set(stations.map(item => item.id)).size).toBe(stations.length)
    for (const item of stations) {
      expect(inside(item.position), item.id).toBe(true)
      expect(inside(item.approach.position), item.id).toBe(true)
      expect(item.approach.radius, item.id).toBeGreaterThan(0)
      expect(Number.isFinite(item.heading), item.id).toBe(true)
    }
  })

  it('footprint bàn và ghế không chồng lấn', () => {
    const furniture = stations.filter(item => item.kind !== 'point')
    for (let i = 0; i < furniture.length; i++) {
      for (let j = i + 1; j < furniture.length; j++) {
        const a = furniture[i]
        const b = furniture[j]
        const overlapX = Math.abs(a.position[0] - b.position[0]) < (a.footprint[0] + b.footprint[0]) / 2
        const overlapZ = Math.abs(a.position[1] - b.position[1]) < (a.footprint[1] + b.footprint[1]) / 2
        expect(overlapX && overlapZ, `${a.id} / ${b.id}`).toBe(false)
      }
    }
  })

  it('camera có anchor cho từng bàn và khu vực, giới hạn khoảng cách/góc', () => {
    expect(cameraViews.filter(view => view.area === 'employees')).toHaveLength(8)
    expect(new Set(cameraViews.map(view => view.area))).toEqual(new Set(['all', 'director', 'employees', 'meeting', 'lounge', 'restroom', 'outdoor']))
    for (const view of cameraViews) {
      expect(view.minDistance).toBeGreaterThan(0)
      expect(view.maxDistance).toBeGreaterThan(view.minDistance)
      expect(view.minPolarAngle).toBeGreaterThan(0)
      expect(view.maxPolarAngle).toBeLessThan(Math.PI / 2)
      expect(view.maxAzimuthAngle).toBeGreaterThan(view.minAzimuthAngle)
    }
  })

  it('các cửa đủ rộng và không bị tường/khung kính chặn', () => {
    expect(new Set(wallSegments.map(wall => wall.id)).size).toBe(wallSegments.length)
    for (const door of doorways) {
      expect(door.to - door.from, door.id).toBeGreaterThanOrEqual(1)
      const blockers = door.boundary === 'z'
        ? wallSegments.filter(wall => Math.abs(wall.z - door.coordinate) < 0.02 && wall.width > wall.depth).map(wall => [wall.x - wall.width / 2, wall.x + wall.width / 2])
        : glassSegments.map(glass => [glass.z - glass.length / 2, glass.z + glass.length / 2])
      for (const [from, to] of blockers) {
        expect(Math.min(door.to, to) - Math.max(door.from, from), door.id).toBeLessThanOrEqual(0.001)
      }
    }
  })

  it('các giới hạn camera gần không đặt camera trong tường đặc', () => {
    for (const view of cameraViews.filter(item => item.id !== 'overview')) {
      for (const distance of [view.minDistance, view.maxDistance]) {
        for (const polar of [view.minPolarAngle, view.maxPolarAngle]) {
          for (const azimuth of [view.minAzimuthAngle, view.maxAzimuthAngle]) {
            const x = view.target[0] + distance * Math.sin(polar) * Math.sin(azimuth)
            const y = view.target[1] + distance * Math.cos(polar)
            const z = view.target[2] + distance * Math.sin(polar) * Math.cos(azimuth)
            expect(inside([x, z]), view.id).toBe(true)
            for (const wall of wallSegments) {
              const inWall = Math.abs(x - wall.x) < wall.width / 2 && Math.abs(z - wall.z) < wall.depth / 2 && y < wall.height
              expect(inWall, `${view.id} / ${wall.id}`).toBe(false)
            }
            for (const item of stations.filter(station => station.kind !== 'point')) {
              const inFurniture = Math.abs(x - item.position[0]) < item.footprint[0] / 2 && Math.abs(z - item.position[1]) < item.footprint[1] / 2 && y < 1.5
              expect(inFurniture, `${view.id} / ${item.id}`).toBe(false)
            }
          }
        }
      }
    }
  })
})
