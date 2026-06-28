"use client";

import { useEffect, useRef } from "react";
import * as Cesium from "cesium";
import "@/lib/cesium";

export default function Globe() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (!containerRef.current) return;

      console.log("Creating viewer...");

      const viewer = new Cesium.Viewer(containerRef.current, {
        animation: false,
        timeline: false,
        baseLayerPicker: false,
      });

      console.log("Viewer created successfully", viewer);

      return () => {
        viewer.destroy();
      };
    } catch (err) {
      console.error("CESIUM ERROR:", err);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100vw",
        height: "100vh",
      }}
    />
  );
}