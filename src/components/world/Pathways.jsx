
function Pathways() {
  const paths = [
    { position: [0, 0.06, 18], size: [5, 0.12, 30] },
    { position: [-22, 0.06, -20], size: [5, 0.12, 22] },
    { position: [25, 0.06, -20], size: [5, 0.12, 22] },
    { position: [0, 0.06, -48], size: [50, 0.12, 5] },
  ];

  return (
    <group>
      {paths.map((path, index) => (
        <mesh
          key={index}
          position={path.position}
          receiveShadow
        >
          <boxGeometry args={path.size} />
          <meshStandardMaterial color="#c8c5bd" />
        </mesh>
      ))}
    </group>
  );
}

export default Pathways;
