
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import PlayerModel from "./PlayerModel";

function PlayerControls({ socket, playerId }) {
  const playerRef = useRef(null);
  const keys = useRef({});
  const velocityY = useRef(0);
  const isGrounded = useRef(true);

  const cameraAngle = useRef(0);
  const cameraPitch = useRef(0.35);
  const cameraDistance = useRef(7);

  const serverPosition = useRef(null);
  const inputTimer = useRef(0);

  const { camera, gl } = useThree();

  useEffect(() => {
    const handleKeyDown = (e) => {
      keys.current[e.key.toLowerCase()] = true;

      if (e.code === "Space" && isGrounded.current) {
        e.preventDefault();
        velocityY.current = 7;
        isGrounded.current = false;
      }
    };

    const handleKeyUp = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    const handleMouseMove = (e) => {
      if (document.pointerLockElement === gl.domElement) {
        cameraAngle.current -= e.movementX * 0.003;

        cameraPitch.current = Math.max(
          -1.1,
          Math.min(1.1, cameraPitch.current + e.movementY * 0.003)
        );
      }
    };

    const handleWheel = (e) => {
      cameraDistance.current = Math.max(
        3,
        Math.min(12, cameraDistance.current + e.deltaY * 0.01)
      );
    };

    const handleClick = () => {
      if (document.pointerLockElement !== gl.domElement) {
        gl.domElement.requestPointerLock();
      }
    };

    const handleBlur = () => {
      keys.current = {};
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("mousemove", handleMouseMove);
    gl.domElement.addEventListener("wheel", handleWheel);
    gl.domElement.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("mousemove", handleMouseMove);
      gl.domElement.removeEventListener("wheel", handleWheel);
      gl.domElement.removeEventListener("click", handleClick);
    };
  }, [gl]);

  // Receive authoritative position updates from the backend.
  useEffect(() => {
    if (!socket) return;

    const handleGameState = ({ players }) => {
      const me = players?.find(
        (player) => player.playerId === playerId
      );

      if (me) {
        serverPosition.current = me.position;
      }
    };

    socket.on("game:state", handleGameState);

    return () => {
      socket.off("game:state", handleGameState);
    };
  }, [socket, playerId]);

  useFrame((state, delta) => {
    if (!playerRef.current) return;

    const pos = playerRef.current.position;

    let forward = 0;
    let right = 0;

    if (keys.current.w) forward += 1;
    if (keys.current.s) forward -= 1;
    if (keys.current.d) right -= 1;
    if (keys.current.a) right += 1;

    // Backend movement is sent at 20 updates per second.
    inputTimer.current += delta;

    if (inputTimer.current >= 0.05) {
      inputTimer.current = 0;

      if (socket?.connected) {
        socket.emit("player:input", {
          forward,
          right,
          yaw: cameraAngle.current + Math.PI,
        });
      }
    }

    // Smoothly follow the server-authoritative horizontal position.
    if (serverPosition.current) {
      const target = serverPosition.current;
      const alpha = 1 - Math.exp(-12 * delta);

      pos.x += (target[0] - pos.x) * alpha;
      pos.z += (target[2] - pos.z) * alpha;
      playerRef.current.rotation.y +=
        (Math.atan2(
          Math.sin(cameraAngle.current + Math.PI - playerRef.current.rotation.y),
          Math.cos(cameraAngle.current + Math.PI - playerRef.current.rotation.y)
        )) * alpha;
    }

    // Local jumping and gravity.
    velocityY.current -= 18 * delta;
    pos.y += velocityY.current * delta;

    if (pos.y <= 0) {
      pos.y = 0;
      velocityY.current = 0;
      isGrounded.current = true;
    }

    // Follow camera.
    const angle = cameraAngle.current;
    const pitch = cameraPitch.current;
    const distance = cameraDistance.current;

    const horizontalDistance = distance * Math.cos(pitch);

    const targetCamera = new Vector3(
      pos.x + Math.sin(angle) * horizontalDistance,
      pos.y + 1 + Math.sin(pitch) * distance,
      pos.z + Math.cos(angle) * horizontalDistance
    );

    camera.position.lerp(
      targetCamera,
      1 - Math.exp(-8 * delta)
    );

    camera.lookAt(pos.x, pos.y + 1, pos.z);
  });

  return <PlayerModel playerRef={playerRef} />;
}

export default PlayerControls;
