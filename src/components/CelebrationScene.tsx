/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type HeroPhase = "intro" | "reveal" | "celebration" | "message" | "release";

interface CelebrationSceneProps {
  setPhase: (phase: HeroPhase) => void;
  persist?: boolean;
}

export default function CelebrationScene({
  setPhase,
  persist = false,
}: CelebrationSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showTitle, setShowTitle] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    let scene: any;
    let camera: any;
    let renderer: any;
    let balloonLeft: any;
    let balloonRight: any;
    let cake: any;
    let animationFrame: number;

    const initScene = async () => {
      const THREE = await import("three");

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x000000);

      camera = new THREE.PerspectiveCamera(
        75,
        containerRef.current!.clientWidth / containerRef.current!.clientHeight,
        0.1,
        1000
      );
      camera.position.z = 5;
      camera.position.y = 1;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setSize(
        containerRef.current!.clientWidth,
        containerRef.current!.clientHeight
      );
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      containerRef.current!.appendChild(renderer.domElement);

      // Simple lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
      directionalLight.position.set(5, 5, 5);
      scene.add(directionalLight);

      const { GLTFLoader } = await import(
        "three/examples/jsm/loaders/GLTFLoader.js"
      );
      const loader = new GLTFLoader();

      loader.load(
        "/models/Balloons.glb",
        (gltf: any) => {
          balloonLeft = gltf.scene.clone();
          balloonLeft.position.set(-2.5, persist ? 2 : -2, 0);
          balloonLeft.scale.set(
            persist ? 1.2 : 0,
            persist ? 1.2 : 0,
            persist ? 1.2 : 0
          );
          scene.add(balloonLeft);

          balloonRight = gltf.scene.clone();
          balloonRight.position.set(2.5, persist ? 2 : -2, 0);
          balloonRight.scale.set(
            persist ? 1.2 : 0,
            persist ? 1.2 : 0,
            persist ? 1.2 : 0
          );
          scene.add(balloonRight);
        },
        undefined,
        (error: any) => {
          console.error("Balloon load error:", error);
        }
      );

      loader.load(
        "/models/BirthdayCake.glb",
        (gltf: any) => {
          cake = gltf.scene;
          cake.position.set(0, -2, 0);
          cake.scale.set(
            persist ? 1.5 : 0,
            persist ? 1.5 : 0,
            persist ? 1.5 : 0
          );
          scene.add(cake);
        },
        undefined,
        (error: any) => {
          console.error("Cake load error:", error);
        }
      );

      const startTime = Date.now();

      const animate = () => {
        animationFrame = requestAnimationFrame(animate);

        const elapsed = (Date.now() - startTime) / 1000;

        if (balloonLeft) {
          if (!persist) {
            const scaleProgress = Math.min(elapsed / 2.5, 1);
            const eased = 1 - Math.pow(1 - scaleProgress, 3);
            balloonLeft.scale.set(eased * 1.2, eased * 1.2, eased * 1.2);

            const posProgress = Math.min(elapsed / 2.5, 1);
            const posEased = 1 - Math.pow(1 - posProgress, 3);
            balloonLeft.position.y = -2 + 4 * posEased;
          } else {
            balloonLeft.position.y = 2 + Math.sin(elapsed * 0.6) * 0.08;
          }
          balloonLeft.rotation.y = Math.sin(elapsed * 0.5) * 0.08;
        }

        if (balloonRight) {
          if (!persist) {
            const scaleProgress = Math.min((elapsed - 0.3) / 2.5, 1);
            const eased = Math.max(1 - Math.pow(1 - scaleProgress, 3), 0);
            balloonRight.scale.set(eased * 1.2, eased * 1.2, eased * 1.2);

            const posProgress = Math.max(Math.min((elapsed - 0.3) / 2.5, 1), 0);
            const posEased = 1 - Math.pow(1 - posProgress, 3);
            balloonRight.position.y = -2 + 4 * posEased;
          } else {
            balloonRight.position.y = 2 + Math.sin(elapsed * 0.6 + 1) * 0.08;
          }
          balloonRight.rotation.y = Math.sin(elapsed * 0.5 + 1) * 0.08;
        }

        if (cake) {
          if (!persist) {
            const scaleProgress = Math.min((elapsed - 1) / 3, 1);
            const eased = Math.max(1 - Math.pow(1 - scaleProgress, 3), 0);
            cake.scale.set(eased * 1.5, eased * 1.5, eased * 1.5);
          }
          cake.rotation.y = elapsed * 0.12;
        }

        renderer.render(scene, camera);
      };

      animate();
    };

    initScene();

    // Show title after initial animation
    const titleTimer = window.setTimeout(() => {
      setShowTitle(true);
    }, 2000);

    let phaseTimer: number;
    if (!persist) {
      phaseTimer = window.setTimeout(() => {
        setPhase("message");
      }, 6000);
    }

    return () => {
      clearTimeout(titleTimer);
      if (phaseTimer) clearTimeout(phaseTimer);
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
      if (containerRef.current && renderer && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      if (renderer) {
        renderer.dispose();
      }
    };
  }, [setPhase, persist]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* Ambient gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/10 via-transparent to-black pointer-events-none z-10" />

      {/* 3D Scene */}
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      />

      {/* Cinematic title overlay */}
      <AnimatePresence>
        {showTitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            <div className="text-center">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3,
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-6xl md:text-8xl font-extralight text-white tracking-tight mb-6"
              >
                Celebrate
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.8,
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-px w-64 mx-auto bg-gradient-to-r from-transparent via-pink-400/60 to-transparent"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vignette effect */}
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.8)] pointer-events-none z-30" />
    </div>
  );
}
