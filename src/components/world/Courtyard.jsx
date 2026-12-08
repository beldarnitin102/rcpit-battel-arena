
function Courtyard({ position = [-22, 0, -20] }) {
  return (
    <group position={position}>
      {/* Main paved courtyard */}
      <mesh
        position={[0, 0.08, 0]}
        receiveShadow
      >
        <boxGeometry args={[26, 0.16, 22]} />
        <meshStandardMaterial color="#c7c2b8" />
      </mesh>

      {/* Central green area */}
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <boxGeometry args={[12, 0.08, 10]} />
        <meshStandardMaterial color="#609451" />
      </mesh>

      {/* Four garden planters */}
      {[
        [-10, -8],
        [10, -8],
        [-10, 8],
        [10, 8],
      ].map(([x, z], index) => (
        <group key={index} position={[x, 0, z]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <boxGeometry args={[4, 0.8, 3]} />
            <meshStandardMaterial color="#a18b70" />
          </mesh>

          <mesh position={[0, 0.85, 0]}>
            <boxGeometry args={[3.7, 0.15, 2.7]} />
            <meshStandardMaterial color="#477a42" />
          </mesh>
        </group>
      ))}

      {/* Benches */}
      {[-7, 7].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 0.55, 0]}>
            <boxGeometry args={[3, 0.2, 0.8]} />
            <meshStandardMaterial color="#805333" />
          </mesh>

          <mesh position={[0, 0.95, -0.3]}>
            <boxGeometry args={[3, 0.8, 0.15]} />
            <meshStandardMaterial color="#805333" />
          </mesh>

          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side, 0.25, 0]}
            >
              <boxGeometry args={[0.15, 0.5, 0.6]} />
              <meshStandardMaterial color="#444444" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export default Courtyard;
