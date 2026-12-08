
import StreetLight from "./StreetLight";

const lightPositions = [
  [-6, 0, 18],
  [6, 0, 18],
  [-6, 0, -5],
  [6, 0, -5],
  [-30, 0, -20],
  [-14, 0, -20],
  [17, 0, -20],
  [33, 0, -20],
  [-15, 0, -48],
  [15, 0, -48],
];

function CampusLights() {
  return (
    <group>
      {lightPositions.map((position, index) => (
        <StreetLight key={index} position={position} />
      ))}
    </group>
  );
}

export default CampusLights;
