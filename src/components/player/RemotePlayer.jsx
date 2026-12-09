
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function RemotePlayer({ player }) {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current || !player) return;

    const targetPosition = player.position;

    groupRef.current.position.lerp(
      {
        x: targetPosition[0],
        y: targetPosition[1],
        z: targetPosition[2],
      },
      Math.min(1, delta * 12)
    );

    groupRef.current.rotation.y +=
      (player.rotationY - groupRef.current.rotation.y) *
      Math.min(1, delta * 12);
  });

  return (
    <group
      ref={groupRef}
      position={player.position}
      rotation={[0, player.rotationY, 0]}
    >
      {/* Body */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.65, 1, 0.35]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <sphereGeometry args={[0.3, 12, 12]} />
        <meshStandardMaterial color="#e6b98a" />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.43, 1.1, 0]} castShadow>
        <boxGeometry args={[0.18, 0.8, 0.2]} />
        <meshStandardMaterial color="#e6b98a" />
      </mesh>

      {/* Right arm */}
      <mesh position={[0.43, 1.1, 0]} castShadow>
        <boxGeometry args={[0.18, 0.8, 0.2]} />
        <meshStandardMaterial color="#e6b98a" />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.17, 0.35, 0]} castShadow>
        <boxGeometry args={[0.2, 0.7, 0.25]} />
        <meshStandardMaterial color="#263746" />
      </mesh>

      <mesh position={[0.17, 0.35, 0]} castShadow>
        <boxGeometry args={[0.2, 0.7, 0.25]} />
        <meshStandardMaterial color="#263746" />
      </mesh>
    </group>
  );
}

export default RemotePlayer;
