import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import PlayerModel from "./PlayerModel";

function PlayerControls() {
  const playerRef = useRef(null);
  const keys = useRef({});
  const velocityY = useRef(0);
  const isGrounded = useRef(true);

  const cameraAngle = useRef(0);
  const cameraPitch = useRef(0.35);
  const cameraHeight = useRef(4);
  const cameraDistance = useRef(7);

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
          Math.min(1.1, cameraPitch.current + e.movementY * 0.003),
        );
      }
    };

    const handleWheel = (e) => {
      cameraDistance.current = Math.max(
        3,
        Math.min(12, cameraDistance.current + e.deltaY * 0.01),
      );
    };

    const handleClick = () => {
      gl.domElement.requestPointerLock();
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

  useFrame((state, delta) => {
    if (!playerRef.current) return;

    const speed = keys.current.shift ? 10 : 5;

    let x = 0;
    let z = 0;

    if (keys.current.w) z -= 1;
    if (keys.current.s) z += 1;
    if (keys.current.a) x -= 1;
    if (keys.current.d) x += 1;

    if (x !== 0 || z !== 0) {
      const length = Math.hypot(x, z);
      x /= length;
      z /= length;

      const angle = cameraAngle.current;

      const moveX = x * Math.cos(angle) + z * Math.sin(angle);
      const moveZ = -x * Math.sin(angle) + z * Math.cos(angle);

      playerRef.current.position.x += moveX * speed * delta;
      playerRef.current.position.z += moveZ * speed * delta;

      playerRef.current.rotation.y = Math.atan2(moveX, moveZ);
    }

    // Gravity and jumping
    velocityY.current -= 18 * delta;
    playerRef.current.position.y += velocityY.current * delta;

    if (playerRef.current.position.y <= 0) {
      playerRef.current.position.y = 0;
      velocityY.current = 0;
      isGrounded.current = true;
    }

    // Follow camera
    // Full 360-degree camera
    const pos = playerRef.current.position;

    const angle = cameraAngle.current;
    const pitch = cameraPitch.current;
    const distance = cameraDistance.current;

    const horizontalDistance = distance * Math.cos(pitch);

    const target = new Vector3(
      pos.x + Math.sin(angle) * horizontalDistance,
      pos.y + 1 + Math.sin(pitch) * distance,
      pos.z + Math.cos(angle) * horizontalDistance,
    );

    camera.position.lerp(target, 1 - Math.exp(-8 * delta));

    camera.lookAt(pos.x, pos.y + 1, pos.z);
  });

  return <PlayerModel playerRef={playerRef} />;
}

export default PlayerControls;
