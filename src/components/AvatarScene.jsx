import { useRef, useEffect, useMemo } from "react";
import { useGLTF, useAnimations, PerspectiveCamera, Environment } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// The Meshy/Blender export bakes shading into the base-color texture and
// also sets emissiveFactor=[1,1,1] with an emissive texture equal to that
// same texture — meant for an unlit viewer. Left alone, real scene lights
// stack on top of that emissive output and wash everything out to white.
// Zeroing just the emissive (keeping map/normalMap/roughnessMap intact)
// gives real PBR-lit shading instead of flattening to unlit.
function fixMaterial(material) {
  material.emissiveMap = null;
  material.emissive.setRGB(0, 0, 0);
  material.transparent = false;
  material.opacity = 1;
  material.depthWrite = true;
  material.needsUpdate = true;
}

export default function AvatarScene({ pointer }) {
  const group = useRef();
  const { scene, animations } = useGLTF("/models/avatar.glb");
  const { actions } = useAnimations(animations, group);

  const { basePos, camDistance } = useMemo(() => {
    scene.traverse((o) => {
      if (o.isMesh) {
        fixMaterial(o.material);
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    // Zoomed out a bit further than before so more of the shoulders and
    // upper arm read on screen, while the head-top-anchored focus point
    // still keeps the forehead safely inside the frame.
    const fov = 36;
    const camDistance = size.y * 1.15;
    const tanHalfFov = Math.tan((fov * Math.PI) / 360);
    const halfHeightVisible = camDistance * tanHalfFov;
    const headTop = box.max.y;
    const focusY = headTop - halfHeightVisible * 0.82;

    return {
      basePos: new THREE.Vector3(-center.x, -focusY, -center.z),
      camDistance,
    };
  }, [scene]);

  useEffect(() => {
    const action = actions["Mesh_0Action"] || Object.values(actions)[0];
    if (!action) return;
    action.reset();
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    action.play();
  }, [actions]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const { x, y } = pointer.current;
    // Head turn + a light positional drift so she visibly follows the
    // cursor around the box, not just tilts in place.
    const floatY = Math.sin(t * 1.3) * 0.015;
    const targetX = basePos.x + x * 0.05;
    const targetY = basePos.y + floatY + y * 0.025;
    group.current.position.x += (targetX - group.current.position.x) * 0.07;
    group.current.position.y += (targetY - group.current.position.y) * 0.07;
    group.current.position.z = basePos.z;

    const targetRotY = x * 0.2;
    const targetRotX = -y * 0.11;
    group.current.rotation.y += (targetRotY - group.current.rotation.y) * 0.08;
    group.current.rotation.x += (targetRotX - group.current.rotation.x) * 0.08;
  });

  return (
    <>
      <PerspectiveCamera makeDefault fov={36} position={[0, 0, camDistance]} near={0.1} far={50} />
      <ambientLight intensity={0.5} color="#fff2d8" />
      <directionalLight
        position={[2.2, 2.8, 3]}
        intensity={1.35}
        color="#fff4e0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Warm golden rim/backlight pair matching the CSS spotlight glow
          behind her — catches the edges of hair/shoulders for that
          studio-photograph look, per the "golden spotlight, not neon" spec. */}
      <pointLight position={[-1.6, 1.4, -2.4]} intensity={7} color="#ffd28a" distance={8} decay={2} />
      <pointLight position={[1.8, 0.6, -2.2]} intensity={5} color="#ffb84d" distance={8} decay={2} />
      <directionalLight position={[-3, 1.5, -2]} intensity={0.3} color="#ffe9c2" />
      <Environment preset="sunset" environmentIntensity={0.4} />
      <group ref={group} position={[basePos.x, basePos.y, basePos.z]}>
        <primitive object={scene} />
      </group>
    </>
  );
}

useGLTF.preload("/models/avatar.glb");
