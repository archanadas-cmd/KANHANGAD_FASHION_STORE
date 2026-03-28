"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import Image from "next/image";
import { FadeIn } from "../MotionComponents";

/**
 * 3D Product Card Rotating Shape
 * A subtle 3D shape that appears on hover
 */
function Rotating3DShape({ color = "#c49b63" }: { color?: string }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
        }
    });

    return (
        <mesh ref={meshRef}>
            <torusKnotGeometry args={[0.8, 0.2, 100, 16]} />
            <meshStandardMaterial
                color={color}
                metalness={0.8}
                roughness={0.2}
                emissive={color}
                emissiveIntensity={0.2}
            />
        </mesh>
    );
}

/**
 * 3D Hover Effect for Product Cards
 * Shows a rotating 3D shape behind the card on hover
 */
export function Product3DHoverEffect({ isHovered, color }: { isHovered: boolean; color?: string }) {
    if (!isHovered) return null;

    return (
        <div className="absolute inset-0 -z-10 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Rotating3DShape color={color} />
            </Canvas>
        </div>
    );
}

/**
 * Enhanced Product Card with 3D Hover Effect
 */
interface Product3DCardProps {
    product: {
        id: number;
        name: string;
        price: number;
        image: string;
        size?: string[];
    };
    onReserve?: () => void;
}

export function Product3DCard({ product, onReserve }: Product3DCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <FadeIn>
        <div
            className="group relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* 3D Background Effect */}
            <Product3DHoverEffect isHovered={isHovered} color="#c49b63" />

            {/* Product Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-3 rounded-lg">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={`object-cover transition-all duration-700 ${isHovered ? "scale-110 brightness-110" : "scale-100"
                        }`}
                    style={{
                        transform: isHovered ? "translateZ(20px)" : "translateZ(0)",
                    }}
                />

                {/* Overlay with depth effect */}
                <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"
                        }`}
                />

                {/* Reserve Button - Animated entrance */}
                <div
                    className={`absolute bottom-4 left-4 right-4 transition-all duration-500 ${isHovered
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                        }`}
                >
                    <button
                        onClick={onReserve}
                        className="w-full text-center bg-white text-gray-900 py-2.5 text-sm font-medium hover:bg-gray-100 transition-all duration-300 rounded-lg shadow-lg transform hover:scale-105"
                    >
                        Reserve Now
                    </button>
                </div>
            </div>

            {/* Product Info with 3D lift effect */}
            <div
                className={`transition-all duration-300 ${isHovered ? "transform -translate-y-1" : ""
                    }`}
            >
                <h3 className="text-base font-medium text-gray-900 mb-1 line-clamp-2">
                    {product.name}
                </h3>
                {product.size && (
                    <p className="text-sm text-gray-500 mb-1">
                        Available in: {product.size.join(", ")}
                    </p>
                )}
                <p className="text-lg font-semibold text-gray-900">
                    ₹{product.price}
                </p>
            </div>

            {/* 3D Shadow Effect */}
            <div
                className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-primary/20 blur-xl transition-all duration-500 rounded-full ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-50"
                    }`}
            />
        </div>
        </FadeIn>
    );
}

/**
 * 3D Store Card with Tilt Effect
 */
interface Store3DCardProps {
    store: {
        id: string | number;
        name: string;
        description: string;
        image: string;
        location: string;
    };
    onClick?: () => void;
}

export function Store3DCard({ store, onClick }: Store3DCardProps) {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const tiltX = ((y - centerY) / centerY) * -10; // Max 10deg tilt
        const tiltY = ((x - centerX) / centerX) * 10;

        setTilt({ x: tiltX, y: tiltY });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
        setIsHovered(false);
    };

    return (
        <FadeIn>
        <div
            className="relative group perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            {/* Card with 3D transform */}
            <div
                className="relative bg-white overflow-hidden cursor-pointer transition-all duration-300 rounded-lg shadow-lg hover:shadow-2xl"
                style={{
                    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isHovered ? "translateZ(20px)" : "translateZ(0)"
                        }`,
                    transition: "transform 0.1s ease-out",
                }}
            >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                        src={store.image}
                        alt={store.name}
                        fill
                        className={`object-cover transition-all duration-700 ${isHovered ? "scale-110" : "scale-100"
                            }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{store.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{store.description}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {store.location}
                    </p>
                </div>

                {/* Shine effect on hover */}
                <div
                    className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 ${isHovered ? "translate-x-full" : "-translate-x-full"
                        }`}
                    style={{ pointerEvents: "none" }}
                />
            </div>

            {/* 3D Floating Shadow */}
            <div
                className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-12 bg-gray-900/20 blur-2xl transition-all duration-500 rounded-full ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
            />
        </div>
        </FadeIn>
    );
}