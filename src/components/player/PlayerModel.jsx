
function PlayerModel({ playerRef }) {
  return (
    <group ref={playerRef}>
      {/* Head */}
      <mesh position={[0, 2, 0]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#d99b70" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[0.65, 0.85, 0.35]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.48, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.7, 8]} />
        <meshStandardMaterial color="#d99b70" />
      </mesh>

      {/* Right arm */}
      <mesh position={[0.48, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.7, 8]} />
        <meshStandardMaterial color="#d99b70" />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.18, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 8]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      {/* Right leg */}
      <mesh position={[0.18, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 8]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
    </group>
  );
}

export default PlayerModel;
