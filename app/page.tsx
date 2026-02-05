"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const City = dynamic(() => import("../components/city"), {
  loading: () => <>...Loading</>,
  ssr: false,
});

export default function Home() {
  const [index, setIndex] = useState(0);

  return (
    <main className="w-full h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="text-center py-4 text-white text-lg">City Map Test</div>

      {/* Scene */}
      {/* Scene */}
      <div className="flex-1 w-full">
        <Canvas camera={{ position: [0, 6, 12], fov: 50 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={1} />

          <City index={index} />

          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {/* Controls */}
      <div className="py-4 flex justify-center gap-4 bg-black">
        <button
          onClick={() => setIndex((i) => (i - 1 + 6) % 6)}
          className="px-4 py-2 bg-gray-800 text-white rounded"
        >
          Prev
        </button>

        <button
          onClick={() => setIndex((i) => (i + 1) % 6)}
          className="px-4 py-2 bg-gray-800 text-white rounded"
        >
          Next
        </button>
      </div>
    </main>
  );
}
