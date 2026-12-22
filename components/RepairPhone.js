"use client";
import dynamic from "next/dynamic";
const PhoneScene = dynamic(() => import("./three/PhoneScene"), { ssr: false });
export default function RepairPhone() {
  return (
    <div className="wrap repairs3d" aria-hidden="true">
      <div className="aura repairs3d__aura" />
      <PhoneScene layout="center" />
    </div>
  );
}
