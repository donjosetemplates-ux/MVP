
import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  useGLTF,
  Bounds,
  Html,
  Environment,
  useTexture,
} from '@react-three/drei'

function ShirtModel({
  model,
  color,
  logoImages,
  logoSettings,
  logoColors,
}: {
  model: string
  color: string
  logoImages?: Partial<Record<string, string>>
  logoSettings?: Record<string, {
    size: number
    y: number
    x: number
    rotation: number
  }>
  logoColors?: Record<string, string>
}) {
  const { scene } = useGLTF(model)
  void logoColors

  const names = [
    'Marca',
    'Escudo',
    'Patrocinio frontal',
    'Patrocinio espalda',
    'Patrocinio manga derecha',
    'Patrocinio manga izquierda',
  ]

  const placeholder = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3C/svg%3E"
  const logoTextures = useTexture(
    names.map(name => logoImages?.[name] || placeholder)
  )

  const coloredScene = useMemo(() => {
    const clonedScene = scene.clone(true)
    const canvas = document.createElement('canvas')
    canvas.width = 4096
    canvas.height = 4096
    const ctx = canvas.getContext('2d')

 if (ctx) {
  ctx.scale(4, 4)
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
      const placements = [
        { name: 'Marca', x: 83, y: 950, size: 40 },
        { name: 'Escudo', x: 183, y: 950, size: 40 },
        { name: 'Patrocinio frontal', x: 133, y: 890, size: 130 },
        { name: 'Patrocinio espalda', x: 401, y: 730, size: 130 },
        { name: 'Patrocinio manga derecha', x: 703, y: 878, size: 30 },
        { name: 'Patrocinio manga izquierda', x: 703, y: 690, size: 30 },
      ]

      placements.forEach((placement, index) => {
        const image = logoTextures[index].image as HTMLImageElement
        if (!image || !image.naturalWidth) return

        const settings = logoSettings?.[placement.name] ?? {
          size: 100, x: 0, y: 0, rotation: 0,
        }

        const ratio = image.naturalWidth / image.naturalHeight
        const scale = settings.size / 100
        let width = placement.size * scale
        let height = placement.size * scale

        if (ratio > 1) height = width / ratio
        else width = height * ratio

        ctx.save()
        ctx.translate(
          placement.x + settings.x * 0.1,
          placement.y - settings.y * 0.1
        )
        ctx.rotate((settings.rotation + 180) * Math.PI / 180)

const isSleeve =
  placement.name === 'Patrocinio manga derecha' ||
  placement.name === 'Patrocinio manga izquierda'

ctx.scale(isSleeve ? 1 : -1, 1)

ctx.drawImage(image, -width / 2, -height / 2, width, height)
        ctx.restore()
      })
    }

    const overlayTexture = new THREE.CanvasTexture(canvas)
    overlayTexture.colorSpace = THREE.SRGBColorSpace

    clonedScene.traverse((object) => {
      const mesh = object as THREE.Mesh
      if (!mesh.isMesh) return

      const applyColor = (material: THREE.Material) => {
        const clonedMaterial = material.clone()
        if ('color' in clonedMaterial) {
          ;(clonedMaterial as THREE.MeshStandardMaterial).color.set(color)
        }
        return clonedMaterial
      }

      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map(applyColor)
        : applyColor(mesh.material)

      if (
        (model === '/camiseta_paneles.glb' || model === '/Larga.glb') &&
        ['frente', 'espalda', 'manga_der', 'manga_izq'].includes(mesh.name)
      ) {
        const logoMaterial = new THREE.MeshBasicMaterial({
          map: overlayTexture,
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          side: THREE.DoubleSide,
        })
        const logoMesh = new THREE.Mesh(mesh.geometry, logoMaterial)
        mesh.add(logoMesh)
      }
    })

    return clonedScene
  }, [scene, color, model, logoTextures, logoSettings])

  return <primitive object={coloredScene} />
}

export default function Jersey3D({
  model,
  color,
  lighting,
  freeView = false,
  logoImages,
  logoSettings,
  logoColors,
}: {
  model: string
  color: string
  lighting: string
  freeView?: boolean
  logoImages?: Partial<Record<string, string>>
  logoSettings?: Record<string, {
    size: number
    y: number
    x: number
    rotation: number
  }>
  logoColors?: Record<string, string>
}) {

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 40 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#17191d']} />

      {lighting === 'HDR1' && (
  <>
    <Environment
      files="/industrial_workshop_foundry_4k.hdr"
      background={false}
    />
    <ambientLight intensity={0.15} />
    <directionalLight position={[5, 6, 5]} intensity={0.2} />
    <directionalLight position={[-5, 3, -5]} intensity={0.1} />
  </>
)}

{lighting === 'DIA_FRENTE' && (
  <>
    <ambientLight intensity={0.9} color="#ffffff" />
<directionalLight position={[0, 5, 6]} intensity={3.5} color="#ffffff" />
  </>
)}

{lighting === 'DIA_DERECHA' && (
  <>
    <ambientLight intensity={0.9} color="#ffffff" />
<directionalLight position={[6, 4, 1]} intensity={3.5} color="#ffffff" />
  </>
)}

{lighting === 'DIA_IZQUIERDA' && (
  <>
    <ambientLight intensity={0.9} color="#ffffff" />
<directionalLight position={[-6, 4, 1]} intensity={3.5} color="#ffffff" />
  </>
)}

{lighting === 'NOCHE_FRENTE' && (
  <>
    <ambientLight intensity={0.17} color="#ffffff" />
<directionalLight position={[0, 5, 6]} intensity={4.0} color="#ffffff" />
  </>
)}

{lighting === 'NOCHE_DERECHA' && (
  <>
    <ambientLight intensity={0.17} color="#ffffff" />
<directionalLight position={[6, 4, 1]} intensity={4.0} color="#ffffff" />
  </>
)}

{lighting === 'NOCHE_IZQUIERDA' && (
  <>
    <ambientLight intensity={0.17} color="#ffffff" />
<directionalLight position={[-6, 4, 1]} intensity={4.0} color="#ffffff" />
  </>
)}

{lighting === 'STUDIO' && (
  <>
    <ambientLight intensity={0.35} />
    <directionalLight position={[0, 5, 6]} intensity={3.3} />
    <directionalLight position={[-5, 3, 2]} intensity={3.1} />
    <directionalLight position={[5, 3, -2]} intensity={3.1} />
  </>
)}

      <Suspense
        fallback={
          <Html center>
            <span style={{ color: 'white', whiteSpace: 'nowrap' }}>
              Cargando camiseta...
            </span>
          </Html>
        }
      >
        <Bounds
  fit={!freeView}
  clip
  observe={!freeView}
  margin={1.4}
>
  <ShirtModel
  model={model}
  color={color}
  logoImages={logoImages}
  logoSettings={logoSettings}
  logoColors={logoColors}
/>

</Bounds>
      </Suspense>

      <OrbitControls
  makeDefault
  enablePan={freeView}
  enableZoom
  minDistance={freeView ? 0.5 : 2}
  maxDistance={freeView ? 15 : 10}
  minPolarAngle={0}
  maxPolarAngle={Math.PI}
/>
    </Canvas>
  )
}

useGLTF.preload('/camiseta_paneles.glb')
useGLTF.preload('/Larga.glb')
