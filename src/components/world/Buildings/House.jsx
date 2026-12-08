
function House({ position = [0, 0, -9] }) {
  return (
    <group position={position}>
      {/* Interior floor */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[10, 0.1, 10]} />
        <meshStandardMaterial color="#b99b75" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 2, -5]} castShadow>
        <boxGeometry args={[10, 4, 0.3]} />
        <meshStandardMaterial color="#e8d8bd" />
      </mesh>

      {/* Side walls */}
      <mesh position={[-5, 2, 0]} castShadow>
        <boxGeometry args={[0.3, 4, 10]} />
        <meshStandardMaterial color="#d8c4a5" />
      </mesh>

      <mesh position={[5, 2, 0]} castShadow>
        <boxGeometry args={[0.3, 4, 10]} />
        <meshStandardMaterial color="#d8c4a5" />
      </mesh>

      {/* Front entrance walls */}
      <mesh position={[-3.5, 2, 5]} castShadow>
        <boxGeometry args={[3, 4, 0.3]} />
        <meshStandardMaterial color="#e8d8bd" />
      </mesh>

      <mesh position={[3.5, 2, 5]} castShadow>
        <boxGeometry args={[3, 4, 0.3]} />
        <meshStandardMaterial color="#e8d8bd" />
      </mesh>

      {/* Above entrance */}
      <mesh position={[0, 3.5, 5]}>
        <boxGeometry args={[4, 1, 0.3]} />
        <meshStandardMaterial color="#b99b75" />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 4.15, 0]} castShadow>
        <boxGeometry args={[10.6, 0.3, 10.6]} />
        <meshStandardMaterial color="#713f32" />
      </mesh>

      {/* Door frame */}
      <mesh position={[-2, 1.4, 5.2]}>
        <boxGeometry args={[0.15, 2.8, 0.2]} />
        <meshStandardMaterial color="#654321" />
      </mesh>

      <mesh position={[2, 1.4, 5.2]}>
        <boxGeometry args={[0.15, 2.8, 0.2]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
    </group>
  );
}

export default House;
