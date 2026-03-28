"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from "@react-three/drei";

/**
 * 3D Animated Sphere Component
 * A floating, distorted sphere with interactive controls
 */
export function AnimatedSphere() {
    return (
        <div className="w-full h-[400px] md:h-[600px]">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <pointLight position={[-10, -10, -5]} intensity={0.5} />

                {/* Animated 3D Object */}
                <Float
                    speed={2} // Animation speed
                    rotationIntensity={1} // Rotation intensity
                    floatIntensity={2} // Float intensity
                >
                    <Sphere args={[1, 100, 100]} scale={2}>
                        <MeshDistortMaterial
                            color="#c49b63"
                            attach="material"
                            distort={0.4} // Distortion amount
                            speed={2} // Animation speed
                            roughness={0.2}
                            metalness={0.8}
                        />
                    </Sphere>
                </Float>

                {/* Interactive Controls - Allow user to rotate/zoom */}
                <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
        </div>
    );
}

/**
 * 3D Cube Component
 * A rotating cube with gradient material
 */
export function AnimatedCube() {
    return (
        <div className="w-full h-[400px]">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />

                <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
                    <mesh>
                        <boxGeometry args={[2, 2, 2]} />
                        <meshStandardMaterial
                            color="#a17f4a"
                            metalness={0.7}
                            roughness={0.2}
                        />
                    </mesh>
                </Float>

                <OrbitControls autoRotate autoRotateSpeed={2} enableZoom={false} />
            </Canvas>
        </div>
    );
}

/**
 * 3D Background Scene
 * Multiple floating objects for hero/background sections
 */
export function Scene3DBackground() {
    return (
        <div className="absolute inset-0 -z-10">
            <Canvas camera={{ position: [0, 0, 10] }}>
                <ambientLight intensity={0.3} />
                <pointLight position={[10, 10, 10]} />

                {/* Multiple floating spheres */}
                <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Sphere args={[0.5, 32, 32]} position={[-3, 2, 0]}>
                        <meshStandardMaterial color="#c49b63" metalness={0.8} roughness={0.2} />
                    </Sphere>
                </Float>

                <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.8}>
                    <Sphere args={[0.7, 32, 32]} position={[3, -2, -2]}>
                        <meshStandardMaterial color="#a17f4a" metalness={0.6} roughness={0.3} />
                    </Sphere>
                </Float>

                <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                    <Sphere args={[0.4, 32, 32]} position={[0, -3, -1]}>
                        <meshStandardMaterial color="#d4b896" metalness={0.7} roughness={0.2} />
                    </Sphere>
                </Float>
            </Canvas>
        </div>
    );
}
