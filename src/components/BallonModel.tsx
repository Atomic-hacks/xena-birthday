// components/BalloonModel.tsx
import { useGLTF } from "@react-three/drei";
import type { JSX } from "react/jsx-dev-runtime";

export function BalloonModel(props: JSX.IntrinsicElements["group"]) {
  const { scene } = useGLTF("/models/Balloons.glb");
  return <primitive object={scene} {...props} />;
}

useGLTF.preload("/models/Balloons.glb");
