
import { Canvas } from "@react-three/fiber";

import Ground from "./components/world/Ground";
import House from "./components/world/Buildings/House";
import PlayerControls from "./components/player/PlayerControls";
import Roads from "./components/world/Roads";
import AcademicBuilding from "./components/world/Buildings/AcademicBuilding";

function GameScene() {
  return (
    <Canvas camera={{ position: [5, 4, 7], fov: 50 }} shadows>
      <color attach="background" args={["#87ceeb"]} />

      <ambientLight intensity={0.8} />

      <directionalLight
        position={[10, 15, 10]}
        intensity={1.5}
        castShadow
      />

      <Ground />
      <Roads />
      <AcademicBuilding position={[25, 0, -20]} />
      <House />
      <PlayerControls />

      <gridHelper args={[200, 100, "#ffffff", "#777777"]} />
    </Canvas>
  );
}

export default GameScene;
