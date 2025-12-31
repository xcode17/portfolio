import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Torus } from "@react-three/drei";

const HeroCanvas = () => {
    return (
        <Canvas>
            <Suspense fallback={null}>
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                <ambientLight intensity={0.5} />
                <directionalLight position={[3, 2, 1]} />

                {/* Central Blob */}
                <Sphere args={[1, 100, 200]} scale={2.4}>
                    <MeshDistortMaterial
                        color='#915eff'
                        attach='material'
                        distort={0.5}
                        speed={2}
                    />
                </Sphere>

                {/* Outer Ring */}
                <Torus args={[3, 0.2, 16, 100]} rotation={[1.5, 0, 0]}>
                    <meshStandardMaterial color="#ffffff" wireframe />
                </Torus>

                {/* Another Ring */}
                <Torus args={[3.5, 0.1, 16, 100]} rotation={[0, 1.5, 0]}>
                    <meshStandardMaterial color="#915eff" transparent opacity={0.5} />
                </Torus>

            </Suspense>
        </Canvas>
    );
};

export default HeroCanvas;
