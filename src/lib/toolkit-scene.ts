import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildModel } from "@/lib/toolkit-models";

const VIEW = 1.5; // Each model is drawn in a square this many times its slot, so turning never clips it.
const REST = { x: 0.2, y: -0.42 }; // The angle of the original images.
const SPIN_SECONDS = 0.95;

/** Draws a 3D model over each slot. Throws when WebGL is unavailable. */
export function mountToolkit(host: HTMLElement, slots: HTMLElement[]) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.autoClear = false;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  // An overhead softbox puts crisp white streaks on the edges without washing out the flat faces.
  const softbox = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 1.6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(16, 16, 16), side: THREE.DoubleSide })
  );
  softbox.position.set(-1, 6, 1.5);
  softbox.lookAt(0, 0, 0);
  room.add(softbox);
  const environment = pmrem.fromScene(room, 0.02);
  room.dispose();
  pmrem.dispose();
  const key = new THREE.DirectionalLight("#ffffff", 1.7);
  key.position.set(-3, 4, 5);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
  camera.position.z = VIEW / Math.tan(THREE.MathUtils.degToRad(14));

  const items = slots.map((slot) => {
    const group = buildModel(slot.dataset.icon!, 1.66, environment.texture);
    group.visible = false;
    scene.add(group);
    return { group, x: REST.x, y: REST.y, vx: 0, vy: 0, spin: 1 };
  });

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, active: false };
  let frame = 0;
  let last = 0;
  let onScreen = false;

  function draw(ms: number) {
    const elapsed = (ms - last) / 1000;
    const dt = Math.min(elapsed, 1 / 30); // The springs overshoot on longer steps.
    last = ms;
    const area = host.getBoundingClientRect();
    const zoom = area.width / host.offsetWidth; // The folder is scaled down on phones.
    renderer.clear();

    items.forEach((item, i) => {
      const slot = slots[i].getBoundingClientRect();
      const cx = slot.left + slot.width / 2;
      const cy = slot.top + slot.height / 2;
      const { group } = item;

      if (still.matches) {
        group.rotation.set(REST.x, REST.y, 0);
      } else {
        const reach = (d: number) => THREE.MathUtils.clamp(d / 260, -0.55, 0.55);
        const sway = ms / 1000 + i * 0.9;
        const toX = pointer.active ? reach(pointer.y - cy) : REST.x + Math.sin(sway * 0.7) * 0.08;
        const toY = pointer.active ? reach(pointer.x - cx) : REST.y + Math.sin(sway) * 0.22;
        item.vx += ((toX - item.x) * 60 - item.vx * 9) * dt;
        item.vy += ((toY - item.y) * 60 - item.vy * 9) * dt;
        item.x += item.vx * dt;
        item.y += item.vy * dt;
        item.spin = Math.min(item.spin + elapsed / SPIN_SECONDS, 1);
        const eased = 1 - (1 - Math.max(item.spin, 0)) ** 3;
        group.rotation.set(item.x, item.y + eased * Math.PI * 2, 0);
      }

      // Follow the CSS fan: its tilt, its scale and its position.
      const css = new DOMMatrix(getComputedStyle(slots[i].parentElement!).transform);
      group.rotation.order = "ZXY";
      group.rotation.z = -Math.atan2(css.b, css.a);
      const size = slots[i].offsetWidth * Math.hypot(css.a, css.b) * VIEW;
      renderer.setViewport(
        (cx - area.left) / zoom - size / 2,
        (area.bottom - cy) / zoom - size / 2,
        size,
        size
      );
      renderer.clearDepth();
      group.visible = true;
      renderer.render(scene, camera);
      group.visible = false;
    });
  }

  function loop(ms: number) {
    draw(ms);
    frame = onScreen ? requestAnimationFrame(loop) : 0;
  }

  const resize = new ResizeObserver(() => {
    renderer.setSize(host.offsetWidth, host.offsetHeight);
    draw(performance.now()); // Resizing blanks the canvas, so repaint before the browser does.
  });
  resize.observe(host);
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen && !frame) frame = requestAnimationFrame(loop);
  });
  visibility.observe(host);

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "touch") Object.assign(pointer, { x: e.clientX, y: e.clientY, active: true });
  };
  const leave = () => (pointer.active = false);
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);

  return {
    /** One full turn each, staggered like the fan. */
    spin() {
      items.forEach((item, i) => {
        if (item.spin === 1) item.spin = -i * 0.03;
      });
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
