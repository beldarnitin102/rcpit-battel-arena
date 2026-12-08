
function AcademicBuilding({ position = [25, 0, -20] }) {
  const pillarPositions = [-12, -6, 0, 6, 12];

  return (
    <group position={position}>
      {/* Main building structure */}
      <mesh position={[0, 6, 0]} castShadow receiveShadow>
        <boxGeometry args={[28, 12, 14]} />
        <meshStandardMaterial color="#e8dfca" />
      </mesh>

      {/* Front facade */}
      <mesh position={[0, 6, 7.08]}>
        <boxGeometry args={[28, 12, 0.15]} />
        <meshStandardMaterial color="#f4eee2" />
      </mesh>

      {/* Floor separation bands */}
      {[0.5, 4.5, 8.5, 12].map((y) => (
        <mesh key={y} position={[0, y, 7.2]} castShadow>
          <boxGeometry args={[28.5, 0.3, 0.5]} />
          <meshStandardMaterial color="#b7a68b" />
        </mesh>
      ))}

      {/* Front pillars */}
      {pillarPositions.map((x) => (
        <mesh key={x} position={[x, 6, 7.5]} castShadow>
          <boxGeometry args={[0.5, 12, 0.6]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}

      {/* Windows on all three floors */}
      {[2.5, 6.5, 10.5].map((y) =>
        [-9, -3, 3, 9].map((x) => (
          <mesh key={`${x}-${y}`} position={[x, y, 7.18]}>
            <boxGeometry args={[3.5, 2.2, 0.12]} />
            <meshStandardMaterial
              color="#527d96"
              metalness={0.2}
              roughness={0.3}
            />
          </mesh>
        ))
      )}

      {/* Main entrance */}
      <mesh position={[0, 1.6, 7.3]}>
        <boxGeometry args={[4, 3.2, 0.2]} />
        <meshStandardMaterial color="#34495e" />
      </mesh>

      {/* Entrance stairs */}
      {[0, 1, 2].map((step) => (
        <mesh
          key={step}
          position={[0, 0.15 + step * 0.15, 9 + step * 0.6]}
          receiveShadow
        >
          <boxGeometry args={[7, 0.3, 0.7]} />
          <meshStandardMaterial color="#c5b9a5" />
        </mesh>
      ))}

      {/* Roof slab */}
      <mesh position={[0, 12.2, 0]} castShadow>
        <boxGeometry args={[29, 0.5, 15]} />
        <meshStandardMaterial color="#d2c4ad" />
      </mesh>

      {/* Roof parapet */}
      <mesh position={[0, 12.9, -6.8]}>
        <boxGeometry args={[29, 1, 0.3]} />
        <meshStandardMaterial color="#e8dfca" />
      </mesh>

      {/* Building name board */}
      <mesh position={[0, 4, 7.4]}>
        <boxGeometry args={[8, 0.9, 0.2]} />
        <meshStandardMaterial color="#183b59" />
      </mesh>
    </group>
  );
}

export default AcademicBuilding;
