
import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  useGLTF,
  Bounds,
  Html,
  Environment,
} from '@react-three/drei'

function ShirtModel({
  model,
  color,
}: {
  model: string
  color: string
}) {
  const { scene } = useGLTF(model)

  const coloredScene = useMemo(() => {
    const clonedScene = scene.clone(true)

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
      }
    })

    return clonedScene
  }, [scene, color])

  return <primitive object={coloredScene} />
}

export default function Jersey3D({
  model,
  color,
}: {
  model: string
  color: string
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 40 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#17191d']} />

      <Environment
  files="/industrial_workshop_foundry_4k.hdr"
  background={false}
/>

      <ambientLight intensity={0.15} />
<directionalLight position={[5, 6, 5]} intensity={0.2} />
<directionalLight position={[-5, 3, -5]} intensity={0.1} />

      <Suspense
        fallback={
          <Html center>
            <span style={{ color: 'white', whiteSpace: 'nowrap' }}>
              Cargando camiseta...
            </span>
          </Html>
        }
      >
        <Bounds fit clip observe margin={1.4}>
          <ShirtModel model={model} color={color} />
        </Bounds>
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={2}
        maxDistance={10}
      />
    </Canvas>
  )
}

useGLTF.preload('/camiseta_paneles.glb')
useGLTF.preload('/Larga.glb')
