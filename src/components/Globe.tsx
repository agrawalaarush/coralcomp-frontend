"use client";

import "@/lib/cesium";
import { Viewer } from "resium";

export default function Globe() {
  return (
    <Viewer
      full
      animation={false}
      timeline={false}
    />
  );
}