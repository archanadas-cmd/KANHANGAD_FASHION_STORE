"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AnimatedSphere, AnimatedCube, Scene3DBackground } from "../components/3D/AnimatedShapes";

export default function Demo3DPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-white">
                {/* Hero Section with 3D Background */}
                <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                    <Scene3DBackground />
                    <div className="relative z-10 text-center px-4">
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                            3D Animations Demo
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Interactive 3D elements powered by React Three Fiber
                        </p>
                    </div>
                </section>

                {/* Animated Sphere Section */}
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                    Distorted Sphere
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    A floating, morphing sphere with metallic material.
                                    Try dragging it with your mouse to rotate the view!
                                </p>
                                <ul className="space-y-2 text-gray-700">
                                    <li>✨ Auto-floating animation</li>
                                    <li>🎨 Distortion effects</li>
                                    <li>🖱️ Interactive controls</li>
                                    <li>💎 Metallic material</li>
                                </ul>
                            </div>
                            <div>
                                <AnimatedSphere />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Animated Cube Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1">
                                <AnimatedCube />
                            </div>
                            <div className="order-1 md:order-2">
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                    Rotating Cube
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    A self-rotating cube with smooth animation.
                                    Perfect for showcasing products or creating visual interest.
                                </p>
                                <ul className="space-y-2 text-gray-700">
                                    <li>🔄 Auto-rotation</li>
                                    <li>✨ Float animation</li>
                                    <li>🎨 Customizable colors</li>
                                    <li>📱 Responsive design</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Use Cases Section */}
                <section className="py-20 bg-gray-900 text-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl font-bold text-center mb-12">
                            Where to Use 3D Animations
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
                                <h3 className="text-2xl font-bold mb-3">Hero Sections</h3>
                                <p className="text-gray-300">
                                    Add depth and visual interest to your landing pages with floating 3D backgrounds.
                                </p>
                            </div>
                            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
                                <h3 className="text-2xl font-bold mb-3">Product Viewers</h3>
                                <p className="text-gray-300">
                                    Let customers rotate and inspect products from all angles before visiting.
                                </p>
                            </div>
                            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
                                <h3 className="text-2xl font-bold mb-3">Interactive Cards</h3>
                                <p className="text-gray-300">
                                    Make store cards more engaging with 3D hover effects and transformations.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
