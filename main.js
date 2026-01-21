// import * as THREE from "three";

// // --- Scene Setup ---
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(
//   75,
//   window.innerWidth / window.innerHeight,
//   0.1,
//   1000,
// );
// const renderer = new THREE.WebGLRenderer({ antialias: true });
// renderer.setSize(window.innerWidth, window.innerHeight);
// document.body.appendChild(renderer.domElement);

// // --- Particle Creation ---
// const count = 3000;
// const geometry = new THREE.BufferGeometry();
// const positions = new Float32Array(count * 3);
// const originalPositions = new Float32Array(count * 3);

// for (let i = 0; i < count * 3; i++) {
//   positions[i] = (Math.random() - 0.5) * 10;
//   originalPositions[i] = positions[i];
// }

// geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
// const material = new THREE.PointsMaterial({
//   size: 0.05,
//   color: 0x00ffff,
//   transparent: true,
//   blending: THREE.AdditiveBlending,
// });
// const points = new THREE.Points(geometry, material);
// scene.add(points);
// camera.position.z = 5;

// // --- Hand Tracking Logic ---
// const videoElement = document.getElementById("input_video");
// const hands = new Hands({
//   locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
// });

// hands.setOptions({
//   maxNumHands: 1,
//   modelComplexity: 1,
//   minDetectionConfidence: 0.7,
// });

// hands.onResults((results) => {
//   if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
//     const landmarks = results.multiHandLandmarks[0];

//     // Landmark 8 is Index Finger Tip
//     const x = (landmarks[8].x - 0.5) * -10;
//     const y = (landmarks[8].y - 0.5) * -5;

//     // Detect Pinch (Thumb tip to Index tip)
//     const dist = Math.hypot(
//       landmarks[8].x - landmarks[4].x,
//       landmarks[8].y - landmarks[4].y,
//     );

//     animateParticles(x, y, dist < 0.05);
//   }
// });

// const cameraUtils = new Camera(videoElement, {
//   onFrame: async () => {
//     await hands.send({ image: videoElement });
//   },
//   width: 640,
//   height: 480,
// });
// cameraUtils.start();

// // --- Particle Animation ---
// function animateParticles(tx, ty, isPinching) {
//   const pos = points.geometry.attributes.position.array;
//   for (let i = 0; i < count; i++) {
//     let ix = i * 3;
//     let iy = i * 3 + 1;

//     // Attraction logic
//     pos[ix] += (tx - pos[ix]) * 0.05;
//     pos[iy] += (ty - pos[iy]) * 0.05;

//     if (isPinching) {
//       pos[ix] *= 1.05; // Explosive effect
//       points.material.color.setHex(0xff0055); // Turn Red
//     } else {
//       points.material.color.setHex(0x00ffff); // Back to Cyan
//     }
//   }
//   points.geometry.attributes.position.needsUpdate = true;
// }

// function render() {
//   requestAnimationFrame(render);
//   renderer.render(scene, camera);
// }
// render();

// import * as THREE from "three";

// // --- 1. Scene & Particle Setup ---
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(
//   75,
//   window.innerWidth / window.innerHeight,
//   0.1,
//   1000,
// );
// const renderer = new THREE.WebGLRenderer({ antialias: true });
// renderer.setSize(window.innerWidth, window.innerHeight);
// document.body.appendChild(renderer.domElement);

// const count = 5000;
// const geometry = new THREE.BufferGeometry();
// const positions = new Float32Array(count * 3);
// const targetPositions = new Float32Array(count * 3); // Where particles want to go

// for (let i = 0; i < count * 3; i++) {
//   positions[i] = (Math.random() - 0.5) * 10;
//   targetPositions[i] = positions[i];
// }

// geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
// const material = new THREE.PointsMaterial({
//   size: 0.04,
//   color: 0x00ffff,
//   transparent: true,
//   blending: THREE.AdditiveBlending,
// });
// const points = new THREE.Points(geometry, material);
// scene.add(points);
// camera.position.z = 7;

// // --- 2. Shape Mathematical Formulas ---
// function setToHeart() {
//   for (let i = 0; i < count; i++) {
//     const t = (i / count) * Math.PI * 2;
//     const x = 16 * Math.pow(Math.sin(t), 3);
//     const y =
//       13 * Math.cos(t) -
//       5 * Math.cos(2 * t) -
//       2 * Math.cos(3 * t) -
//       Math.cos(4 * t);
//     targetPositions[i * 3] = x * 0.15;
//     targetPositions[i * 3 + 1] = y * 0.15;
//     targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 2;
//   }
// }

// function setToSaturn() {
//   for (let i = 0; i < count; i++) {
//     if (i < count * 0.4) {
//       // The Planet (Sphere)
//       const phi = Math.acos(-1 + (2 * i) / (count * 0.4));
//       const theta = Math.sqrt(count * 0.4 * Math.PI) * phi;
//       targetPositions[i * 3] = 1.5 * Math.cos(theta) * Math.sin(phi);
//       targetPositions[i * 3 + 1] = 1.5 * Math.sin(theta) * Math.sin(phi);
//       targetPositions[i * 3 + 2] = 1.5 * Math.cos(phi);
//     } else {
//       // The Rings
//       const angle = Math.random() * Math.PI * 2;
//       const radius = 2.5 + Math.random() * 1.5;
//       targetPositions[i * 3] = Math.cos(angle) * radius;
//       targetPositions[i * 3 + 1] = Math.sin(angle) * radius * 0.3; // Tilted
//       targetPositions[i * 3 + 2] = Math.sin(angle) * radius * 0.5;
//     }
//   }
// }

// // --- 3. Hand Gesture Recognition ---
// const videoElement = document.getElementById("input_video");
// const hands = new Hands({
//   locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
// });

// hands.setOptions({
//   maxNumHands: 1,
//   modelComplexity: 1,
//   minDetectionConfidence: 0.5,
// });
// hands.onResults((results) => {
//   if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
//     const marks = results.multiHandLandmarks[0];
//     const tx = (marks[8].x - 0.5) * -15;
//     const ty = (marks[8].y - 0.5) * -10;

//     // Detect Gestures
//     const isIndexUp = marks[8].y < marks[6].y;
//     const isMiddleUp = marks[12].y < marks[10].y;
//     const isPinkyUp = marks[20].y < marks[18].y;

//     if (isIndexUp && isMiddleUp && !isPinkyUp) {
//       setToHeart();
//       points.material.color.setHex(0xff3366); // Pink/Red
//     } else if (isIndexUp && isMiddleUp && isPinkyUp) {
//       setToSaturn();
//       points.material.color.setHex(0xffaa00); // Gold/Saturn
//     } else {
//       // Default: Follow finger
//       for (let i = 0; i < count; i++) {
//         targetPositions[i * 3] = tx + (Math.random() - 0.5) * 2;
//         targetPositions[i * 3 + 1] = ty + (Math.random() - 0.5) * 2;
//       }
//       points.material.color.setHex(0x00ffff);
//     }
//   }
// });

// const cameraUtils = new Camera(videoElement, {
//   onFrame: async () => {
//     await hands.send({ image: videoElement });
//   },
//   width: 640,
//   height: 480,
// });
// cameraUtils.start();

// // --- 4. Animation Loop (Smooth Transition) ---
// function animate() {
//   const pos = points.geometry.attributes.position.array;
//   for (let i = 0; i < count * 3; i++) {
//     // Linear interpolation: Move 5% toward target every frame
//     pos[i] += (targetPositions[i] - pos[i]) * 0.05;
//   }
//   points.geometry.attributes.position.needsUpdate = true;
//   points.rotation.y += 0.01; // Slow spin

//   renderer.render(scene, camera);
//   requestAnimationFrame(animate);
// }
// animate();

import * as THREE from "three";

// --- 1. Scene & Particle Setup ---
const scene = new THREE.Scene();
// Move camera further back to see explosion
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.z = 15;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); // Alpha for transparent bg option
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 1); // Ensure black background
document.body.appendChild(renderer.domElement);

const count = 5000;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(count * 3);
const targetPositions = new Float32Array(count * 3);
// NEW: Store velocity for physics-based movement
const velocities = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 10;
  targetPositions[i] = positions[i];
  velocities[i] = 0;
}

geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
// Made particles slightly smaller and additive for glow effect
const material = new THREE.PointsMaterial({
  size: 0.06,
  color: 0x00ffff,
  transparent: true,
  opacity: 0.8,
  blending: THREE.AdditiveBlending,
});
const points = new THREE.Points(geometry, material);
scene.add(points);

// State tracking
let isExploding = false;
let explosionTimeout;

// --- 2. Shape Mathematical Formulas ---
function setToHeart() {
  if (isExploding) return; // Don't interrupt explosion
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);
    targetPositions[i * 3] = x * 0.15;
    targetPositions[i * 3 + 1] = y * 0.15;
    targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 2;
  }
  points.material.color.setHex(0xff0055); // Hot Pink
}

function setToSaturn() {
  if (isExploding) return;
  for (let i = 0; i < count; i++) {
    const ix = i * 3;
    if (i < count * 0.4) {
      // Planet Sphere
      const phi = Math.acos(-1 + (2 * i) / (count * 0.4));
      const theta = Math.sqrt(count * 0.4 * Math.PI) * phi;
      targetPositions[ix] = 1.5 * Math.cos(theta) * Math.sin(phi);
      targetPositions[ix + 1] = 1.5 * Math.sin(theta) * Math.sin(phi);
      targetPositions[ix + 2] = 1.5 * Math.cos(phi);
    } else {
      // Rings
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.5 + Math.random() * 2.0;
      targetPositions[ix] = Math.cos(angle) * radius;
      targetPositions[ix + 1] = Math.sin(angle) * radius * 0.3;
      targetPositions[ix + 2] = Math.sin(angle) * radius * 0.5;
    }
  }
  points.material.color.setHex(0xffaa00); // Gold
}

// --- NEW FUNCTION: Trigger "Distributed" Explosion ---
function triggerExplosion() {
  if (isExploding) return; // Prevent double triggering
  isExploding = true;

  points.material.color.setHex(0xffffff); // White hot flash

  for (let i = 0; i < count; i++) {
    const ix = i * 3;
    // Generate random spherical direction
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    // High speed outward force
    const speed = 0.5 + Math.random() * 0.5;

    velocities[ix] = speed * Math.sin(phi) * Math.cos(theta);
    velocities[ix + 1] = speed * Math.sin(phi) * Math.sin(theta);
    velocities[ix + 2] = speed * Math.cos(phi);
  }

  // Reset explosion state after 1.5 seconds so they gather again
  clearTimeout(explosionTimeout);
  explosionTimeout = setTimeout(() => {
    isExploding = false;
  }, 1500);
}

// --- 3. Hand Gesture Recognition ---
const videoElement = document.getElementById("input_video");
const hands = new Hands({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
});
hands.setOptions({
  maxNumHands: 1,
  modelComplexity: 1,
  minDetectionConfidence: 0.6,
});

hands.onResults((results) => {
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const marks = results.multiHandLandmarks[0];

    // Check fingers extended (tip higher than middle joint)
    const isIndexUp = marks[8].y < marks[6].y;
    const isMiddleUp = marks[12].y < marks[10].y;
    const isRingUp = marks[16].y < marks[14].y;
    const isPinkyUp = marks[20].y < marks[18].y;

    // GESTURE LOGIC
    if (isIndexUp && isMiddleUp && isRingUp && isPinkyUp) {
      // 1. Open Palm -> Explosion
      triggerExplosion();
    } else if (isIndexUp && isMiddleUp && !isRingUp) {
      // 2. Peace Sign -> Heart
      setToHeart();
    } else if (isIndexUp && isMiddleUp && isRingUp) {
      // 3. Three Fingers -> Saturn
      setToSaturn();
    } else if (!isExploding) {
      // 4. Default: Follow Index Finger (if not currently exploding)
      const tx = (marks[8].x - 0.5) * -15;
      const ty = (marks[8].y - 0.5) * -10;
      for (let i = 0; i < count; i++) {
        targetPositions[i * 3] = tx + (Math.random() - 0.5) * 3;
        targetPositions[i * 3 + 1] = ty + (Math.random() - 0.5) * 3;
        // Pull Z towards 0
        targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 3;
      }
      points.material.color.setHex(0x00ffff); // Cyan
    }
  }
});

const cameraUtils = new Camera(videoElement, {
  onFrame: async () => {
    await hands.send({ image: videoElement });
  },
  width: 640,
  height: 480,
});
cameraUtils.start();

// --- 4. Animation Loop (Physics + Smoothing) ---
function animate() {
  const pos = points.geometry.attributes.position.array;

  for (let i = 0; i < count * 3; i++) {
    // Apply velocity to position every frame
    pos[i] += velocities[i];

    if (isExploding) {
      // Explosion mode: High friction to slow them down eventually
      velocities[i] *= 0.95;
    } else {
      // Shape mode: Smoothly move towards target position
      // (Target - Current) * lerpFactor
      pos[i] += (targetPositions[i] - pos[i]) * 0.06;
      // Rapidly dampen any leftover explosion velocity
      velocities[i] *= 0.8;
    }
  }

  points.geometry.attributes.position.needsUpdate = true;

  // Slow rotation for better 3D effect
  if (!isExploding) points.rotation.y += 0.005;

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

// import * as THREE from "three";

// // --- 1. Advanced Scene Config ---
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(
//   75,
//   window.innerWidth / window.innerHeight,
//   0.1,
//   2000,
// );
// const renderer = new THREE.WebGLRenderer({
//   antialias: false,
//   powerPreference: "high-performance",
// });
// renderer.setSize(window.innerWidth, window.innerHeight);
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// document.body.appendChild(renderer.domElement);

// // --- 2. Particle Data Structures ---
// const count = 15000; // Triple the particles for high density
// const geometry = new THREE.BufferGeometry();
// const positions = new Float32Array(count * 3);
// const targets = new Float32Array(count * 3);
// const colors = new Float32Array(count * 3);
// const sizes = new Float32Array(count);

// for (let i = 0; i < count; i++) {
//   sizes[i] = Math.random();
//   // Random initial distribution
//   positions[i * 3] = (Math.random() - 0.5) * 20;
//   positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
//   positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
// }

// geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
// geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

// const material = new THREE.PointsMaterial({
//   size: 0.07,
//   vertexColors: true,
//   transparent: true,
//   blending: THREE.AdditiveBlending,
//   depthWrite: false,
// });

// const points = new THREE.Points(geometry, material);
// scene.add(points);
// camera.position.z = 12;

// // --- 3. Advanced Shape Engine ---
// const setShape = (type) => {
//   for (let i = 0; i < count; i++) {
//     const i3 = i * 3;
//     if (type === "FLOWER") {
//       const angle = (i / count) * Math.PI * 20;
//       const r = 4 * Math.cos((5 / 4) * angle);
//       targets[i3] = Math.cos(angle) * r;
//       targets[i3 + 1] = Math.sin(angle) * r;
//       targets[i3 + 2] = Math.sin(i * 0.1) * 2;
//     } else if (type === "SPHERE") {
//       const phi = Math.acos(-1 + (2 * i) / count);
//       const theta = Math.sqrt(count * Math.PI) * phi;
//       targets[i3] = 5 * Math.cos(theta) * Math.sin(phi);
//       targets[i3 + 1] = 5 * Math.sin(theta) * Math.sin(phi);
//       targets[i3 + 2] = 5 * Math.cos(phi);
//     }
//   }
// };

// // --- 4. Gesture & Color Logic ---
// let hue = 0;
// const hands = new Hands({
//   locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
// });
// hands.setOptions({
//   maxNumHands: 1,
//   modelComplexity: 1,
//   minDetectionConfidence: 0.8,
// });

// hands.onResults((results) => {
//   if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
//     const marks = results.multiHandLandmarks[0];
//     const tip = marks[8];
//     const tx = (tip.x - 0.5) * -25;
//     const ty = (tip.y - 0.5) * -15;

//     // Gestures
//     const isIndexUp = marks[8].y < marks[6].y;
//     const isMiddleUp = marks[12].y < marks[10].y;
//     const isRingUp = marks[16].y < marks[14].y;

//     // Color based on height
//     hue = tip.y * 360;
//     const color = new THREE.Color(`hsl(${hue}, 80%, 60%)`);

//     if (isIndexUp && isMiddleUp && isRingUp) {
//       setShape("SPHERE");
//     } else if (isIndexUp && isMiddleUp) {
//       setShape("FLOWER");
//     } else {
//       // "Swarm" mode
//       for (let i = 0; i < count; i++) {
//         targets[i * 3] = tx + Math.sin(i + Date.now() * 0.001) * 3;
//         targets[i * 3 + 1] = ty + Math.cos(i + Date.now() * 0.001) * 3;
//         targets[i * 3 + 2] = Math.sin(i * 0.5) * 2;
//       }
//     }

//     // Update colors
//     const colorArr = points.geometry.attributes.color.array;
//     for (let i = 0; i < count; i++) {
//       colorArr[i * 3] = color.r;
//       colorArr[i * 3 + 1] = color.g;
//       colorArr[i * 3 + 2] = color.b;
//     }
//     points.geometry.attributes.color.needsUpdate = true;
//   }
// });

// // Start Camera
// const videoElement = document.getElementById("input_video");
// const cameraPipe = new Camera(videoElement, {
//   onFrame: async () => {
//     await hands.send({ image: videoElement });
//   },
//   width: 640,
//   height: 480,
// });
// cameraPipe.start();

// // --- 5. High Performance Render Loop ---
// function animate() {
//   const pos = points.geometry.attributes.position.array;
//   const time = Date.now() * 0.001;

//   for (let i = 0; i < count * 3; i++) {
//     // High-precision easing (Lerp)
//     pos[i] += (targets[i] - pos[i]) * 0.08;

//     // Add "Noise" or "Floating" movement
//     pos[i] += Math.sin(time + i) * 0.01;
//   }

//   points.geometry.attributes.position.needsUpdate = true;
//   points.rotation.y += 0.002;

//   renderer.render(scene, camera);
//   requestAnimationFrame(animate);
// }
// animate();
