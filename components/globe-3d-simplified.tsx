"use client"

import { useRef, useState, useEffect, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Stars } from "@react-three/drei"
import * as THREE from "three"

// Definir las ubicaciones como en el componente original
interface Location {
  name: string
  lat: number
  lng: number
  color: string
}

const locations: Location[] = [
  { name: "Estados Unidos", lat: 37.0902, lng: -95.7129, color: "#4ade80" },
  { name: "México", lat: 23.6345, lng: -102.5528, color: "#fb7185" },
  { name: "Perú", lat: -9.19, lng: -75.0152, color: "#60a5fa" },
  { name: "Australia", lat: -25.2744, lng: 133.7751, color: "#f59e0b" },
  { name: "Alemania", lat: 51.1657, lng: 10.4515, color: "#8b5cf6" },
  { name: "Rusia", lat: 61.524, lng: 105.3188, color: "#ec4899" },
]

// Convertir latitud y longitud a coordenadas 3D
const latLngToVector3 = (lat: number, lng: number, radius: number) => {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  const x = -radius * Math.sin(phi) * Math.cos(theta)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  return [x, y, z]
}

// Datos simplificados de continentes (puntos que definen los contornos)
const continentsData = [
  // América del Norte
  [
    { lat: 83, lng: -75 },
    { lat: 70, lng: -125 },
    { lat: 50, lng: -125 },
    { lat: 35, lng: -120 },
    { lat: 30, lng: -115 },
    { lat: 25, lng: -105 },
    { lat: 15, lng: -95 },
    { lat: 15, lng: -85 },
    { lat: 25, lng: -80 },
    { lat: 45, lng: -75 },
    { lat: 55, lng: -65 },
    { lat: 70, lng: -65 },
    { lat: 83, lng: -75 },
  ],
  // América del Sur
  [
    { lat: 15, lng: -85 },
    { lat: 5, lng: -80 },
    { lat: -5, lng: -80 },
    { lat: -20, lng: -70 },
    { lat: -35, lng: -75 },
    { lat: -55, lng: -70 },
    { lat: -55, lng: -65 },
    { lat: -35, lng: -55 },
    { lat: -20, lng: -40 },
    { lat: -5, lng: -35 },
    { lat: 5, lng: -50 },
    { lat: 15, lng: -60 },
    { lat: 15, lng: -85 },
  ],
  // Europa
  [
    { lat: 70, lng: 30 },
    { lat: 60, lng: 30 },
    { lat: 50, lng: 40 },
    { lat: 40, lng: 40 },
    { lat: 35, lng: 25 },
    { lat: 35, lng: -10 },
    { lat: 45, lng: -10 },
    { lat: 55, lng: 0 },
    { lat: 65, lng: 15 },
    { lat: 70, lng: 30 },
  ],
  // África
  [
    { lat: 35, lng: -10 },
    { lat: 30, lng: 35 },
    { lat: 10, lng: 50 },
    { lat: -30, lng: 40 },
    { lat: -35, lng: 20 },
    { lat: -30, lng: 15 },
    { lat: -5, lng: 10 },
    { lat: 5, lng: -10 },
    { lat: 20, lng: -15 },
    { lat: 35, lng: -10 },
  ],
  // Asia
  [
    { lat: 70, lng: 30 },
    { lat: 70, lng: 180 },
    { lat: 50, lng: 180 },
    { lat: 20, lng: 120 },
    { lat: 0, lng: 100 },
    { lat: 0, lng: 80 },
    { lat: 10, lng: 70 },
    { lat: 30, lng: 60 },
    { lat: 40, lng: 40 },
    { lat: 60, lng: 30 },
    { lat: 70, lng: 30 },
  ],
  // Oceanía
  [
    { lat: 0, lng: 100 },
    { lat: -10, lng: 150 },
    { lat: -30, lng: 155 },
    { lat: -45, lng: 170 },
    { lat: -30, lng: 120 },
    { lat: -15, lng: 110 },
    { lat: 0, lng: 100 },
  ],
  // Antártida (simplificado)
  [
    { lat: -60, lng: -180 },
    { lat: -60, lng: -90 },
    { lat: -60, lng: 0 },
    { lat: -60, lng: 90 },
    { lat: -60, lng: 180 },
    { lat: -90, lng: 180 },
    { lat: -90, lng: -180 },
    { lat: -60, lng: -180 },
  ],
]

// Componente para dibujar los continentes
const Continents = ({ radius, parentRotation }: { radius: number; parentRotation: THREE.Euler | undefined }) => {
  const linesRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (linesRef.current && parentRotation) {
      linesRef.current.rotation.copy(parentRotation)
    }
  })

  return (
    <group ref={linesRef}>
      {continentsData.map((continent, index) => {
        const points = continent.map((point) => {
          const [x, y, z] = latLngToVector3(point.lat, point.lng, radius + 0.005)
          return new THREE.Vector3(x, y, z)
        })

        const lineGeometry = new THREE.BufferGeometry().setFromPoints(points)
        return (
          <line key={index} geometry={lineGeometry}>
            <lineBasicMaterial color="#ffffff" linewidth={2} />
          </line>
        )
      })}
    </group>
  )
}

// Componente para los marcadores de ubicación
const LocationMarker = ({ location, radius }: { location: Location; radius: number }) => {
  const [x, y, z] = latLngToVector3(location.lat, location.lng, radius)
  const groupRef = useRef<THREE.Group>(null)
  const pulseRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    if (pulseRef.current) {
      const scale = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.2
      pulseRef.current.scale.set(scale, scale, scale)
    }

    if (groupRef.current) {
      if (hovered) {
        groupRef.current.scale.lerp(new THREE.Vector3(1.5, 1.5, 1.5), 0.1)
      } else {
        groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
      }
    }
  })

  return (
    <group
      ref={groupRef}
      position={[x, y, z]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Marker */}
      <mesh>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color={location.color} />
      </mesh>

      {/* Glow effect */}
      <mesh>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={location.color} transparent opacity={0.4} />
      </mesh>

      {/* Pulse effect */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color={location.color} transparent opacity={0.2} />
      </mesh>
    </group>
  )
}

// Componente para la atmósfera
const Atmosphere = ({ radius }: { radius: number }) => {
  return (
    <mesh>
      <sphereGeometry args={[radius + 0.15, 64, 64]} />
      <meshBasicMaterial color="#4299e1" transparent opacity={0.1} side={THREE.BackSide} />
    </mesh>
  )
}

// Componente para el globo terráqueo
const Earth = () => {
  const earthRef = useRef<THREE.Mesh>(null)
  const radius = 2

  useFrame(({ clock }) => {
    if (earthRef.current) {
      earthRef.current.rotation.y = clock.getElapsedTime() * 0.05
    }
  })

  return (
    <group>
      {/* Estrellas de fondo */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Atmósfera */}
      <Atmosphere radius={radius} />

      {/* Océanos (globo base) */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          color="#0c4a6e"
          metalness={0.1}
          roughness={0.8}
          emissive="#082f49"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Continentes */}
      <Continents radius={radius} parentRotation={earthRef.current?.rotation} />

      {/* Marcadores de ubicación */}
      {locations.map((location, index) => (
        <LocationMarker key={index} location={location} radius={radius + 0.01} />
      ))}
    </group>
  )
}

// Componente principal exportado
export default function Globe3D() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative w-full h-[500px] md:h-[600px]">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
        </div>
      )}

      <Canvas className="w-full h-full bg-black/20 rounded-xl">
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Suspense fallback={null}>
          <Earth />
        </Suspense>
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={3}
          maxDistance={10}
          rotateSpeed={0.5}
          zoomSpeed={0.5}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
      </Canvas>

      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-3 justify-center md:justify-start">
        {locations.map((location) => (
          <div
            key={location.name}
            className="flex items-center gap-2 bg-background/50 backdrop-blur-sm px-3 py-1 rounded-full"
          >
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: location.color }} />
            <span className="text-xs font-medium">{location.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
