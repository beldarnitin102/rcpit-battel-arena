function TeamBase({ position = [0, 0, 0], teamNumber = 1 }) {
  return (
    <group position={position}>

      {/* Base platform */}
      <mesh position={[0, 0.15, 0]} receiveShadow>
        <boxGeometry args={[10, 0.3, 10]} />
        <meshStandardMaterial color="#526b82" />
      </mesh>

      {/* Main shelter */}
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[5, 3.7, 4]} />
        <meshStandardMaterial color="#d6d0c2" />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 4, 0]} castShadow>
        <boxGeometry args={[5.8, 0.4, 4.8]} />
        <meshStandardMaterial color="#263746" />
      </mesh>

      {/* Entrance */}
      <mesh position={[0, 1.25, 2.02]}>
        <boxGeometry args={[1.3, 2.2, 0.12]} />
        <meshStandardMaterial color="#263746" />
      </mesh>

      {/* Team flag pole */}
      <mesh position={[3.5, 3, -3]}>
        <cylinderGeometry args={[0.08, 0.08, 5, 8]} />
        <meshStandardMaterial color="#d5d5d5" />
      </mesh>

      {/* Team flag */}
      <mesh position={[4.2, 4.5, -3]}>
        <boxGeometry args={[1.4, 0.8, 0.08]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Team number marker */}
      <mesh position={[0, 4.8, 0]}>
        <boxGeometry args={[2, 0.6, 0.2]} />
        <meshStandardMaterial color="#f4d35e" />
      </mesh>

    </group>
  );
}

export default TeamBase;