
function Roads() {
  return (
    <group>
      {/* Main vertical campus road */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.025, 0]}
        receiveShadow
      >
        <planeGeometry args={[9, 150]} />
        <meshStandardMaterial color="#34383d" />
      </mesh>

      {/* Horizontal connecting road */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.03, -30]}
        receiveShadow
      >
        <planeGeometry args={[150, 9]} />
        <meshStandardMaterial color="#34383d" />
      </mesh>

      {/* Road centre markings */}
      {Array.from({ length: 15 }, (_, i) => (
        <mesh
          key={i}
          position={[0, 0.045, 65 - i * 9]}
        >
          <boxGeometry args={[0.15, 0.02, 4]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
      ))}
    </group>
  );
}

export default Roads;
