import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface TShirt3DViewerProps {
  view: 'front' | 'back';
  modelUrl?: string;
}

export function TShirt3DViewer({
  view,
  modelUrl = '/models/vintz-tshirt.glb',
}: TShirt3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRotYRef = useRef<number>(view === 'back' ? Math.PI : 0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    targetRotYRef.current = view === 'back' ? Math.PI : 0;
  }, [view]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 760;

    const scene = new THREE.Scene();

    // Match 50mm studio lens framing & exact visual scale of the 2D hero shirt
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.05, 50);
    camera.position.set(0, 0.0, 1.88);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    container.appendChild(renderer.domElement);

    // Soft studio IBL environment so matte black cotton folds stay softly visible like the 2D photo
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // Balanced softbox studio lighting matching the soft front-left key light of the hero photo
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x2a2a2c, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(-2.0, 2.2, 3.4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf6f6f6, 1.35);
    fillLight.position.set(2.4, 1.0, 2.8);
    scene.add(fillLight);

    const backLight = new THREE.DirectionalLight(0xffffff, 1.85);
    backLight.position.set(0.2, 1.8, -3.2);
    scene.add(backLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.75;

    // Exact +14.36deg clockwise tilt matching CSS rotate(14.36deg) in the hero reference
    const pivot = new THREE.Group();
    pivot.rotation.z = THREE.MathUtils.degToRad(-14.36);
    scene.add(pivot);

    const spinGroup = new THREE.Group();
    pivot.add(spinGroup);

    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;

        // Tune material roughness & envMapIntensity for rich matte black cotton + crisp white print
        root.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material)
              ? child.material
              : [child.material];
            mats.forEach((m) => {
              if (m instanceof THREE.MeshStandardMaterial) {
                m.roughness = 0.9;
                m.metalness = 0.0;
                m.envMapIntensity = 0.42;
                if (m.map) {
                  m.map.colorSpace = THREE.SRGBColorSpace;
                  m.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
                }
                m.needsUpdate = true;
              }
            });
          }
        });

        // Normalize height to 0.79 units so shirt fills exact same vertical span (~67vh) as reference
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const targetHeight = 0.79;
        const scale = targetHeight / (size.y || 1);
        root.scale.setScalar(scale);
        root.position.sub(center.multiplyScalar(scale));

        spinGroup.add(root);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.error('Failed to load VINTZ 3D model:', err);
        setLoading(false);
      }
    );

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      // Smoothly ease toward Front (0) or Back (PI) when arrow buttons are clicked
      const diff = targetRotYRef.current - spinGroup.rotation.y;
      spinGroup.rotation.y += diff * 0.09;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      envTexture.dispose();
      pmremGenerator.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            Object.values(m).forEach((v) => {
              if (v instanceof THREE.Texture) v.dispose();
            });
            m.dispose();
          });
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl]);

  return (
    <div
      ref={containerRef}
      className="hero-3d-stage"
      aria-label="Interactive 3D VINTZ SportWear T-Shirt"
    >
      {loading && <div className="hero-3d-loading">Loading 3D...</div>}
    </div>
  );
}
