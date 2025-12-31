import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Sphere, MeshDistortMaterial } from "@react-three/drei";

const Earth = () => {
    const earthRef = useRef();

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (earthRef.current) {
            earthRef.current.rotation.y = t * 0.2;
        }
    });

    return (
        <mesh ref={earthRef} scale={2.5}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial
                color="#4b0082"
                roughness={0.7}
                metalness={0.5}
                flatShading={false}
            />
            {/* Atmosphere glue */}
            <mesh scale={1.1}>
                <sphereGeometry args={[1, 64, 64]} />
                <meshNormalMaterial transparent opacity={0.3} wireframe />
            </mesh>
        </mesh>
    );
};

const EarthCanvas = () => {
    return (
        <Canvas
            shadows
            frameloop='demand'
            gl={{ preserveDrawingBuffer: true }}
            camera={{
                fov: 45,
                near: 0.1,
                far: 200,
                position: [-4, 3, 6],
            }}
        >
            <Suspense fallback={null}>
                <OrbitControls
                    autoRotate
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={2} />
                <Earth />
            </Suspense>
            <Preload all />
        </Canvas>
    );
};

export default EarthCanvas;
