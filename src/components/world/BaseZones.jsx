
import baseLocations from "../../game/config/baseLocations";

function BaseZones() {
  return (
    <group>
      {baseLocations.map((position, index) => (
        <group key={index} position={position}>
          {/* Base platform */}
          <mesh position={[0, 0.12, 0]} receiveShadow>
            <cylinderGeometry args={[5, 5, 0.24, 12]} />
            <meshStandardMaterial color="#526b82" />
          </mesh>

          {/* Outer boundary ring */}
          <mesh
            position={[0, 0.27, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[5.1, 5.5, 16]} />
            <meshStandardMaterial
              color="#f4d35e"
              emissive="#f4d35e"
              emissiveIntensity={0.25}
              side={2}
            />
          </mesh>

          {/* Centre marker */}
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.3, 8]} />
            <meshStandardMaterial color="#f4d35e" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default BaseZones;
