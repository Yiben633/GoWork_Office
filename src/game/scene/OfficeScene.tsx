import { useLayoutEffect } from 'react'
import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { glassSegments, stations, wallSegments, type CameraView, type Station } from './layout'

function Block({ position, size, color, metalness = 0, transparent = false, opacity = 1 }: {
  position: [number, number, number]
  size: [number, number, number]
  color: string
  metalness?: number
  transparent?: boolean
  opacity?: number
}) {
  return <mesh position={position} castShadow={!transparent} receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} metalness={metalness} roughness={0.75} transparent={transparent} opacity={opacity} depthWrite={!transparent} />
  </mesh>
}

function Floor() {
  return <>
    <Block position={[0, -0.22, 0]} size={[28, 0.4, 20]} color="#243e3c" />
    <Block position={[-9, 0.01, -5.6]} size={[8, 0.04, 7.4]} color="#7c7567" />
    <Block position={[4.4, 0.01, -2.8]} size={[17.7, 0.04, 13]} color="#849390" />
    <Block position={[-9, 0.01, 6.7]} size={[8.8, 0.04, 5.2]} color="#675f58" />
    <Block position={[0.5, 0.01, 6.7]} size={[8.8, 0.04, 5.2]} color="#b38e67" />
    <Block position={[7, 0.01, 6.7]} size={[4, 0.04, 5.2]} color="#86999a" />
    <Block position={[11.3, 0.01, 6.7]} size={[4.4, 0.04, 5.2]} color="#687f61" />
    <Block position={[-8.8, 0.035, -5.6]} size={[4.8, 0.012, 4]} color="#938976" />
    <Block position={[-9, 0.035, 6.5]} size={[5.4, 0.012, 3.6]} color="#514b4d" />
    <Block position={[0.5, 0.035, 6.7]} size={[4.5, 0.012, 3.5]} color="#bfa17d" />
    <gridHelper args={[20, 20, '#526f6c', '#526f6c']} position={[4, 0.05, 0]} />
  </>
}

function Wall({ x, z, width, depth, height, color = '#d6d4c8' }: { x: number; z: number; width: number; depth: number; height: number; color?: string }) {
  return <Block position={[x, height / 2, z]} size={[width, height, depth]} color={color} />
}

function Walls() {
  return <>
    {wallSegments.map(wall => <Wall key={wall.id} {...wall} />)}
    {glassSegments.map(glass => <GlassWall key={glass.id} z={glass.z} length={glass.length} />)}
  </>
}

function GlassWall({ z, length }: { z: number; length: number }) {
  return <>
    <Block position={[-5, 1.35, z]} size={[0.055, 2.55, length]} color="#a8d9d3" transparent opacity={0.16} />
    <Block position={[-5, 0.08, z]} size={[0.12, 0.16, length]} color="#426766" metalness={0.5} />
    <Block position={[-5, 2.62, z]} size={[0.12, 0.12, length]} color="#426766" metalness={0.5} />
    <Block position={[-5, 1.35, z - length / 2]} size={[0.12, 2.7, 0.08]} color="#426766" metalness={0.5} />
    <Block position={[-5, 1.35, z + length / 2]} size={[0.12, 2.7, 0.08]} color="#426766" metalness={0.5} />
  </>
}

function Desk({ station }: { station: Station }) {
  const [x, z] = station.position
  const [width, depth] = station.footprint
  const meeting = station.id === 'meeting-table'
  const lounge = station.id === 'lounge-table'
  const dark = station.area === 'director' || meeting
  const top = dark ? '#725744' : lounge ? '#7f634c' : '#bd9768'
  return <group position={[x, 0, z]} rotation={[0, station.heading, 0]}>
    <Block position={[0, 0.76, 0]} size={[width, 0.14, depth]} color={top} />
    {[-1, 1].flatMap(sideX => [-1, 1].map(sideZ =>
      <Block key={`${sideX}-${sideZ}`} position={[sideX * (width / 2 - 0.14), 0.37, sideZ * (depth / 2 - 0.14)]} size={[0.11, 0.7, 0.11]} color="#34434a" metalness={0.25} />,
    ))}
    {!meeting && !lounge && <>
      <Block position={[0, 1.12, -0.16]} size={[0.9, 0.56, 0.07]} color="#172c35" metalness={0.2} />
      <Block position={[0, 1.12, -0.115]} size={[0.76, 0.43, 0.012]} color="#437f8a" />
      <Block position={[0, 0.83, -0.15]} size={[0.1, 0.1, 0.1]} color="#34434a" />
      <Block position={[0, 0.84, 0.2]} size={[0.72, 0.025, 0.23]} color="#33434a" />
    </>}
  </group>
}

function Chair({ station }: { station: Station }) {
  const [x, z] = station.position
  const sofa = station.id === 'lounge-sofa'
  const bench = station.id === 'outdoor-bench'
  const [width, depth] = station.footprint
  const color = station.area === 'director' ? '#294f50' : station.area === 'meeting' ? '#4f5860' : sofa ? '#577366' : bench ? '#936f4c' : '#3d5960'
  return <group position={[x, 0, z]} rotation={[0, station.heading, 0]}>
    <Block position={[0, sofa ? 0.42 : 0.5, 0]} size={[width, 0.15, depth]} color={color} />
    <Block position={[0, sofa ? 0.73 : 0.86, -depth / 2 + 0.07]} size={[width, sofa ? 0.65 : 0.7, 0.14]} color={color} />
    {[-1, 1].map(side => <Block key={side} position={[side * (width / 2 - 0.12), 0.23, 0]} size={[0.12, 0.45, 0.12]} color={bench ? '#5d584a' : '#263b3f'} />)}
  </group>
}

function Amenities() {
  return <>
    <Block position={[3.5, 0.9, 8.75]} size={[2.4, 1.7, 0.75]} color="#4a675b" />
    <Block position={[3.5, 1.78, 8.75]} size={[2.5, 0.08, 0.82]} color="#d8cab0" />
    <Block position={[2.9, 1.92, 8.75]} size={[0.55, 0.2, 0.55]} color="#394c50" />
    {[6.2, 7.8].map(x => <group key={x}>
      <Block position={[x, 1.1, 8.6]} size={[1.35, 2.15, 0.11]} color="#dce2d9" />
      <Block position={[x - 0.67, 1.1, 7.7]} size={[0.1, 2.15, 1.7]} color="#dce2d9" />
      <Block position={[x + 0.67, 1.1, 7.7]} size={[0.1, 2.15, 1.7]} color="#dce2d9" />
      <Block position={[x, 0.75, 7.35]} size={[0.75, 0.55, 0.8]} color="#f1f1e8" />
    </group>)}
    <Plant x={-12.4} z={-7.9} />
    <Plant x={-3.1} z={-8.2} />
    <Plant x={-12.1} z={8.3} />
    <Plant x={3.4} z={5.2} />
    <Plant x={11.8} z={5.1} />
    <Plant x={12.3} z={8.8} />
    <Block position={[11.1, 0.055, 5.2]} size={[2.4, 0.03, 0.12]} color="#dcc693" />
  </>
}

function Plant({ x, z }: { x: number; z: number }) {
  return <group position={[x, 0, z]}>
    <mesh position={[0, 0.34, 0]} castShadow><cylinderGeometry args={[0.27, 0.22, 0.65, 8]} /><meshStandardMaterial color="#b87e5e" /></mesh>
    <mesh position={[0, 1.1, 0]} castShadow><coneGeometry args={[0.62, 1.4, 7]} /><meshStandardMaterial color="#3d755b" /></mesh>
  </group>
}

function CameraRig({ view }: { view: CameraView }) {
  const { camera, size } = useThree()
  const overviewScale = view.id === 'overview' ? Math.max(1, 0.9 / (size.width / Math.max(size.height, 1))) : 1
  useLayoutEffect(() => {
    camera.position.set(view.target[0] + view.offset[0] * overviewScale, view.target[1] + view.offset[1] * overviewScale, view.target[2] + view.offset[2] * overviewScale)
    camera.lookAt(...view.target)
    camera.updateProjectionMatrix()
  }, [camera, view, overviewScale])
  return <OrbitControls
    key={view.id}
    target={view.target}
    minDistance={view.minDistance * overviewScale}
    maxDistance={view.maxDistance * overviewScale}
    minAzimuthAngle={view.minAzimuthAngle}
    maxAzimuthAngle={view.maxAzimuthAngle}
    minPolarAngle={view.minPolarAngle}
    maxPolarAngle={view.maxPolarAngle}
    enablePan={false}
    enableDamping
    dampingFactor={0.09}
  />
}

export function OfficeScene({ view }: { view: CameraView }) {
  return <>
    <color attach="background" args={['#c5d5d3']} />
    <hemisphereLight args={['#e5f3ef', '#4b6761', 2]} />
    <directionalLight position={[-7, 16, 9]} intensity={2.5} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20} />
    <Floor />
    <Walls />
    {stations.filter(item => item.kind === 'desk').map(item => <Desk key={item.id} station={item} />)}
    {stations.filter(item => item.kind === 'seat').map(item => <Chair key={item.id} station={item} />)}
    <Amenities />
    <CameraRig view={view} />
  </>
}
