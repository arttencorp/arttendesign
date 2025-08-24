"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"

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

export default function Globe() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef = useRef<OrbitControls | null>(null)
  const earthRef = useRef<THREE.Mesh | null>(null)
  const markersRef = useRef<THREE.Group | null>(null)

  // Convert latitude and longitude to 3D coordinates
  const latLngToVector3 = (lat: number, lng: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)
    const x = -radius * Math.sin(phi) * Math.cos(theta)
    const z = radius * Math.sin(phi) * Math.sin(theta)
    const y = radius * Math.cos(phi)
    return new THREE.Vector3(x, y, z)
  }

  // Create a marker for a location
  const createMarker = (location: Location, radius: number) => {
    const position = latLngToVector3(location.lat, location.lng, radius)

    // Create marker
    const markerGeometry = new THREE.SphereGeometry(0.04, 16, 16)
    const markerMaterial = new THREE.MeshBasicMaterial({ color: location.color })
    const marker = new THREE.Mesh(markerGeometry, markerMaterial)
    marker.position.copy(position)

    // Create glow effect
    const glowGeometry = new THREE.SphereGeometry(0.06, 16, 16)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: location.color,
      transparent: true,
      opacity: 0.4,
    })
    const glow = new THREE.Mesh(glowGeometry, glowMaterial)
    glow.position.copy(position)

    // Create pulse animation
    const pulseGeometry = new THREE.SphereGeometry(0.02, 16, 16)
    const pulseMaterial = new THREE.MeshBasicMaterial({
      color: location.color,
      transparent: true,
      opacity: 0.6,
    })
    const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial)
    pulse.position.copy(position)
    pulse.userData = {
      initialScale: 1,
      pulseSpeed: 0.02 + Math.random() * 0.03,
      maxScale: 2 + Math.random() * 1,
      growing: true,
    }

    const group = new THREE.Group()
    group.add(marker)
    group.add(glow)
    group.add(pulse)
    group.userData = { name: location.name }

    return group
  }

  // Initialize Three.js scene
  useEffect(() => {
    setIsMounted(true)

    if (!containerRef.current) return

    // Create scene
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Create camera
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000)
    camera.position.z = 5
    cameraRef.current = camera

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setClearColor(0x000000, 0)
    rendererRef.current = renderer

    // Add controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.rotateSpeed = 0.5
    controls.enablePan = false
    controls.minDistance = 3
    controls.maxDistance = 8
    controlsRef.current = controls

    // Create Earth
    const earthGeometry = new THREE.SphereGeometry(1, 64, 64)

    // Load Earth texture
    const textureLoader = new THREE.TextureLoader()
    textureLoader.load("/earth-blue-marble.jpg", (texture) => {
      const earthMaterial = new THREE.MeshPhongMaterial({
        map: texture,
        specular: new THREE.Color(0x333333),
        shininess: 5,
        bumpScale: 0.02,
      })

      const earth = new THREE.Mesh(earthGeometry, earthMaterial)
      earthRef.current = earth
      scene.add(earth)

      // Add ambient light
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.2)
      scene.add(ambientLight)

      // Add directional light
      const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
      directionalLight.position.set(5, 3, 5)
      scene.add(directionalLight)

      // Create markers for locations
      const markersGroup = new THREE.Group()
      locations.forEach((location) => {
        const marker = createMarker(location, 1.02)
        markersGroup.add(marker)
      })
      scene.add(markersGroup)
      markersRef.current = markersGroup

      setIsLoading(false)
    })

    // Append renderer to container
    containerRef.current.appendChild(renderer.domElement)

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return

      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight

      camera.aspect = width / height
      camera.updateProjectionMatrix()

      renderer.setSize(width, height)
    }

    // Initial size
    handleResize()

    window.addEventListener("resize", handleResize)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      if (earthRef.current) {
        earthRef.current.rotation.y += 0.001
      }

      // Animate markers
      if (markersRef.current) {
        markersRef.current.children.forEach((group) => {
          const pulse = group.children[2]
          const { initialScale, pulseSpeed, maxScale, growing } = pulse.userData

          if (growing) {
            pulse.scale.set(pulse.scale.x + pulseSpeed, pulse.scale.y + pulseSpeed, pulse.scale.z + pulseSpeed)

            if (pulse.scale.x >= maxScale) {
              pulse.userData.growing = false
            }
          } else {
            pulse.scale.set(pulse.scale.x - pulseSpeed, pulse.scale.y - pulseSpeed, pulse.scale.z - pulseSpeed)

            if (pulse.scale.x <= initialScale) {
              pulse.userData.growing = true
            }
          }
        })
      }

      if (controlsRef.current) {
        controlsRef.current.update()
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current)
      }
    }

    animate()

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)

      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement)
      }

      if (controlsRef.current) {
        controlsRef.current.dispose()
      }
    }
  }, [])

  // Update renderer size when component mounts
  useEffect(() => {
    if (isMounted && containerRef.current && rendererRef.current) {
      rendererRef.current.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }
  }, [isMounted])

  return (
    <div className="relative w-full h-[500px] md:h-[600px]">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
        </div>
      )}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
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
