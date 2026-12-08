
function StreetLight({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 6, 8]} />
        <meshStandardMaterial color="#343a40" />
      </mesh>

      {/* Lamp arm */}
      <mesh position={[0.65, 5.8, 0]}>
        <boxGeometry args={[1.3, 0.1, 0.1]} />
        <meshStandardMaterial color="#343a40" />
      </mesh>

      {/* Lamp head */}
      <mesh position={[1.25, 5.65, 0]}>
        <boxGeometry args={[0.6, 0.25, 0.45]} />
        <meshStandardMaterial
          color="#fff2bf"
          emissive="#ffe7a0"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

export default StreetLight;
