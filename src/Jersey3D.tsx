
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Center } from '@react-three/drei'
import { Suspense } from 'react'

function ShirtModel({ model }: { model: string }) {
  const { scene } = useGLTF(model)

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  )
}

export default function Jersey3D({ model }: { model: string }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 35 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <directionalLight position={[-5, 3, -5]} intensity={1} />

      <Suspense fallback={null}>
        <ShirtModel model={model} />
      </Suspense>

      <OrbitControls
        enablePan={false}
        minDistance={2}
        maxDistance={8}
      />
    </Canvas>
  )
}

useGLTF.preload('/Camiseta.glb')
useGLTF.preload('/Larga.glb')
