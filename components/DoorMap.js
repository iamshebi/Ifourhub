"use client";
import dynamic from "next/dynamic";
import { mapLabels } from "./MapStory";
const MapScene = dynamic(() => import("./three/MapScene"), { ssr: false });
export default function DoorMap() {
  return <div className="doormap" role="img" aria-label="Map: free doorstep visits within 5 km of the shop, a small fuel charge beyond"><MapScene labels={mapLabels} /></div>;
}
