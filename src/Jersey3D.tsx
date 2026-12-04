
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
import { inverse } from 'three/tsl'


function ShirtModel({
  model,
  color,
}: {
  model: string
  color: string
}) {
  const { scene } = useGLTF(model)
  const adidasTexture = useTexture('/Adidas-Logo.png')

  const coloredScene = useMemo(() => {
    const clonedScene = scene.clone(true)

    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024

    const ctx = canvas.getContext('2d')

    if (ctx) {
ctx.save()
ctx.translate(135, 850)
ctx.rotate(Math.PI / 1)
ctx.scale(-1, 1)
ctx.drawImage(
  adidasTexture.image as CanvasImageSource,
  -36,
  0,
  100,
  65
)
ctx.restore()
    }

    const overlayTexture = new THREE.CanvasTexture(canvas)
    overlayTexture.colorSpace = THREE.SRGBColorSpace

    clonedScene.traverse((object) => {
      const mesh = object as THREE.Mesh

      if (mesh.isMesh) {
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
          mesh.name === 'frente'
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
      }
    })

    return clonedScene
  }, [scene, color, model, adidasTexture])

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
  void logoImages
  void logoSettings
  void logoColors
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
  <ShirtModel model={model} color={color} />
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
