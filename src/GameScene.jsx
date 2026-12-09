
import { Canvas } from "@react-three/fiber";

import Ground from "./components/world/Ground";
import House from "./components/world/Buildings/House";
import PlayerControls from "./components/player/PlayerControls";
import RemotePlayer from "./components/player/RemotePlayer";

import Roads from "./components/world/Roads";
import AcademicBuilding from "./components/world/Buildings/AcademicBuilding";
import Courtyard from "./components/world/Courtyard";
import CampusTrees from "./components/world/CampusTrees";
import Pathways from "./components/world/Pathways";
import CampusLights from "./components/world/CampusLights";
import BaseZones from "./components/world/BaseZones";
import TeamBase from "./components/world/TeamBase";

import useRemotePlayers from "./hooks/useRemotePlayers";

function GameScene({ socket, playerId }) {
  const remotePlayers = useRemotePlayers(socket, playerId);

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
      <Pathways />

      <Courtyard position={[-22, 0, -20]} />
      <AcademicBuilding position={[25, 0, -20]} />

      <CampusTrees />
      <CampusLights />
      <BaseZones />

      <House />
      <PlayerControls socket={socket} playerId={playerId} />

      {remotePlayers.map((player) => (
        <RemotePlayer key={player.playerId} player={player} />
      ))}

      <TeamBase position={[45, 0, 45]} teamNumber={1} />

      <gridHelper args={[200, 100, "#ffffff", "#777777"]} />
    </Canvas>
  );
}

export default GameScene;
