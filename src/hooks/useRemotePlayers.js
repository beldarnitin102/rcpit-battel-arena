
import { useEffect, useState } from "react";

const useRemotePlayers = (socket, myPlayerId) => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    if (!socket) return;

    const handleInitialState = ({ players: incomingPlayers }) => {
      setPlayers(incomingPlayers || []);
    };

    const handleGameState = ({ players: incomingPlayers }) => {
      setPlayers(incomingPlayers || []);
    };

    const handlePlayerJoined = (newPlayer) => {
      setPlayers((current) => {
        const exists = current.some(
          (player) => player.playerId === newPlayer.playerId
        );

        if (exists) return current;
        return [...current, newPlayer];
      });
    };

    const handlePlayerLeft = ({ playerId }) => {
      setPlayers((current) =>
        current.filter((player) => player.playerId !== playerId)
      );
    };

    socket.on("game:initial-state", handleInitialState);
    socket.on("game:state", handleGameState);
    socket.on("player:joined", handlePlayerJoined);
    socket.on("player:left", handlePlayerLeft);

    return () => {
      socket.off("game:initial-state", handleInitialState);
      socket.off("game:state", handleGameState);
      socket.off("player:joined", handlePlayerJoined);
      socket.off("player:left", handlePlayerLeft);
    };
  }, [socket]);

  return players.filter(
    (player) => player.playerId !== myPlayerId
  );
};

export default useRemotePlayers;

