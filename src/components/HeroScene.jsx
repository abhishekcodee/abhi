import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Subtle 3D background: a slowly rotating wireframe icosahedron wrapped in a
 * particle sphere, with gentle pointer parallax. Pauses when off-screen.
 */
export function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // WebGL unavailable — the static background still looks fine.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 10.5;

    const group = new THREE.Group();
    scene.add(group);

    const gold = new THREE.Color('#c9a46a');
    const steel = new THREE.Color('#7c9cd6');

    // Wireframe core
    const ico = new THREE.IcosahedronGeometry(2.3, 1);
    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(ico),
      new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.35 })
    );
    group.add(wire);

    // Vertex nodes
    const nodes = new THREE.Points(
      ico,
      new THREE.PointsMaterial({ color: gold, size: 0.07, transparent: true, opacity: 0.9 })
    );
    group.add(nodes);

    // Outer particle shell
    const count = 1400;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.6 + Math.random() * 1.6;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p);
    }
    const shellGeo = new THREE.BufferGeometry();
    shellGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const shell = new THREE.Points(
      shellGeo,
      new THREE.PointsMaterial({ color: steel, size: 0.025, transparent: true, opacity: 0.55 })
    );
    group.add(shell);

    // Orbit ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.3, 0.006, 8, 200),
      new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.4 })
    );
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    const pointer = { x: 0, y: 0 };
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(mount);

    let raf;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const speed = reduce ? 0 : 1;
      wire.rotation.y = nodes.rotation.y = t * 0.12 * speed;
      wire.rotation.x = nodes.rotation.x = t * 0.05 * speed;
      shell.rotation.y = -t * 0.03 * speed;
      ring.rotation.z = t * 0.08 * speed;
      group.rotation.x += (pointer.y * 0.25 - group.rotation.x) * 0.04;
      group.rotation.y += (pointer.x * 0.35 - group.rotation.y) * 0.04;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden />;
}
