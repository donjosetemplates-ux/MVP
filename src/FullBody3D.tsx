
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

function prepareModel(scene: THREE.Group, color: string) {
  const object = scene.clone(true)

  object.traverse((child) => {
    const mesh = child as THREE.Mesh

    if (mesh.isMesh) {
      const applyColor = (material: THREE.Material) => {
        const cloned = material.clone()

        if ('color' in cloned) {
          ;(cloned as THREE.MeshStandardMaterial).color.set(color)
        }

        return cloned
      }

      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map(applyColor)
        : applyColor(mesh.material)
    }
  })

  const bounds = new THREE.Box3().setFromObject(object)
  const center = new THREE.Vector3()
  const size = new THREE.Vector3()

  bounds.getCenter(center)
  bounds.getSize(size)

  return { object, center, size }
}

function FullBodyScene({
  shirtColor,
  shortColor,
  sleeve,
}: {
  shirtColor: string
  shortColor: string
  sleeve: string
}) {
  const shirtPath =
    sleeve === 'Larga' ? '/Larga.glb' : '/camiseta_paneles.glb'

  const { scene: shirtScene } = useGLTF(shirtPath)
  const { scene: shortScene } = useGLTF('/short3D.glb')

  const shirt = useMemo(
    () => prepareModel(shirtScene, shirtColor),
    [shirtScene, shirtColor]
  )

  const shorts = useMemo(
    () => prepareModel(shortScene, shortColor),
    [shortScene, shortColor]
  )
  shorts.object.scale.setScalar(0.6075)

  const gap = -0.8

  return (
    <Bounds fit clip observe margin={1.4}>
      <group
        position={[0, shirt.size.y / 2 + gap / 2, 0]}
      >
        <primitive
          object={shirt.object}
          position={[
            -shirt.center.x,
            -shirt.center.y,
            -shirt.center.z,
          ]}
        />
      </group>

      <group
        position={[0, -(shorts.size.y / 2 + gap / 2), 0.025]}
      >
        <primitive
          object={shorts.object}
          position={[
            -shorts.center.x,
            -shorts.center.y,
            -shorts.center.z,
          ]}
        />
      </group>
    </Bounds>
  )
}

export default function FullBody3D({
  shirtColor,
  shortColor,
  sleeve,
  lighting,
}: {
  shirtColor: string
  shortColor: string
  sleeve: string
  lighting: string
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
              Cargando Full Body...
            </span>
          </Html>
        }
      >
        <FullBodyScene
          shirtColor={shirtColor}
          shortColor={shortColor}
          sleeve={sleeve}
        />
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
useGLTF.preload('/short3D.glb')
