
import Tree from "./Tree";

const treePositions = [
  [-42, 0, -5],
  [-42, 0, -18],
  [-42, 0, -38],
  [-30, 0, -42],
  [-15, 0, -42],

  [42, 0, -5],
  [42, 0, -18],
  [42, 0, -38],
  [30, 0, -42],
  [15, 0, -42],

  [-42, 0, 12],
  [-30, 0, 15],
  [-15, 0, 18],
  [15, 0, 18],
  [30, 0, 15],
  [42, 0, 12],

  [-35, 0, -55],
  [-20, 0, -55],
  [20, 0, -55],
  [35, 0, -55],
];

function CampusTrees() {
  return (
    <group>
      {treePositions.map((position, index) => (
        <Tree
          key={index}
          position={position}
          scale={0.8 + (index % 3) * 0.15}
        />
      ))}
    </group>
  );
}

export default CampusTrees;
