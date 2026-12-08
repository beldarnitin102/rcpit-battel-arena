
function Tree({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Tree trunk */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.28, 2.4, 6]} />
        <meshStandardMaterial color="#765033" />
      </mesh>

      {/* Lower foliage */}
      <mesh position={[0, 2.8, 0]} castShadow>
        <coneGeometry args={[1.5, 2.2, 7]} />
        <meshStandardMaterial color="#387b3d" />
      </mesh>

      {/* Middle foliage */}
      <mesh position={[0, 3.8, 0]} castShadow>
        <coneGeometry args={[1.2, 1.9, 7]} />
        <meshStandardMaterial color="#478f48" />
      </mesh>

      {/* Top foliage */}
      <mesh position={[0, 4.7, 0]} castShadow>
        <coneGeometry args={[0.8, 1.5, 7]} />
        <meshStandardMaterial color="#579b50" />
      </mesh>
    </group>
  );
}

export default Tree;
