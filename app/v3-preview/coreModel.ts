import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const turn = 2 * Math.PI;

// Revolve a chamfered cross-section and repeat short arcs around the bearing.
function band(radius: number, width: number, depth: number, material: THREE.Material, count = 1, fill = 1) {
  const inner = radius - width / 2;
  const outer = radius + width / 2;
  const half = depth / 2;
  const bevel = Math.min(.016, width / 4, depth / 4);
  const profile = [
    [inner, -half + bevel], [inner + bevel, -half], [outer - bevel, -half],
    [outer, -half + bevel], [outer, half - bevel], [outer - bevel, half],
    [inner + bevel, half], [inner, half - bevel], [inner, -half + bevel],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const geometry = new THREE.LatheGeometry(profile, Math.max(2, Math.ceil(144 / count)), 0, turn * fill / count);
  geometry.rotateX(Math.PI / 2);
  const parts = new THREE.InstancedMesh(geometry, material, count);
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < count; i++) {
    parts.setMatrixAt(i, matrix.makeRotationZ(turn * i / count));
  }
  return parts;
}

function lightMap() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d')!;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, '#fff');
  gradient.addColorStop(.18, '#ffce83db');
  gradient.addColorStop(.42, '#ff692b66');
  gradient.addColorStop(.7, '#ff490d18');
  gradient.addColorStop(1, '#ff390000');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function sparks(map: THREE.Texture) {
  const position = [];
  const color = [];
  let seed = 23;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 1800; i++) {
    const a = turn * random();
    const r = .7 + random() * 2.45;
    const elevation = (random() - .5) * (i % 3 ? 1.7 : .2);
    position.push(r * Math.cos(a), r * elevation, r * Math.sin(a));
    const intensity = .12 + random() ** 4 * 1.8;
    color.push(intensity, intensity * .78, intensity * .65);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  const points = new THREE.Points(geometry, new THREE.PointsMaterial({
    vertexColors: true, size: .105, map, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  }));
  points.rotation.set(.34, 0, .38);
  return points;
}

export function createCore(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  const room = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const studio = generator.fromScene(room, .025);
  room.dispose();
  generator.dispose();
  scene.environment = studio.texture;
  scene.environmentIntensity = .78;

  const key = new THREE.DirectionalLight(0xfff2e6, 3.2);
  key.position.set(-4, 6, 3);
  const rim = new THREE.DirectionalLight(0xa0ccff, 4);
  rim.position.set(4, 1, -2);
  const emission = new THREE.PointLight(0xff641d, 11, 5);
  const core = new THREE.Group();
  scene.add(key, rim, emission, core);

  const graphite = new THREE.MeshStandardMaterial({ color: 0x353338, metalness: .88, roughness: .31 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xb6bbc0, metalness: .93, roughness: .19 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xd4743c, metalness: .82, roughness: .28 });
  const amber = new THREE.Color(0xff8a37);
  const dim = new THREE.Color(0x995131);
  const rings = [[1.08, .84, -.64], [1.53, 1.04, .88], [2.02, .79, .46]].map(([radius, tilt, angle], index) => {
    const mount = new THREE.Group();
    mount.rotation.order = 'ZXY';
    mount.rotation.z = angle;
    mount.rotation.x = tilt;
    const rotor = new THREE.Group();
    const light = new THREE.MeshBasicMaterial({ color: dim, toneMapped: false });
    rotor.add(
      band(radius, .17, .21, graphite),
      band(radius + .082, .034, .238, steel, 12, .98),
      band(radius - .087, .035, .235, copper, 12, .96),
      band(radius, .109, .227, steel, 24, .94),
      band(radius, .061, .233, graphite, 24, .91),
      band(radius, .022, .239, light, 12, .83),
      band(radius + .126, .078, .093, graphite, 36, .68),
      band(radius + .125, .072, .097, steel, 144, .26),
      band(radius - .125, .018, .085, light, 6, .91),
    );
    mount.add(rotor);
    core.add(mount);
    return { mount, rotor, light, tilt, index };
  });

  const map = lightMap();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  }));
  glow.scale.setScalar(3.7);
  const particles = sparks(map);
  const nucleus = new THREE.Mesh(new THREE.IcosahedronGeometry(.535, 3),
    new THREE.MeshStandardMaterial({ color: 0xffb33b, emissive: 0xff590b, emissiveIntensity: 1.8, flatShading: true }));
  const lattice = new THREE.Mesh(new THREE.IcosahedronGeometry(.713, 2),
    new THREE.MeshBasicMaterial({ color: 0xffb050, transparent: true, opacity: .65, wireframe: true }));
  const shell = new THREE.Group();
  shell.rotation.z = -.4;
  for (let i = -3; i <= 3; i++) {
    const hoop = band(Math.sqrt(.63 ** 2 - (i * .158) ** 2), .053, .102, graphite, 8, .84);
    hoop.position.z = i * .158;
    hoop.rotation.z = i * .09;
    shell.add(hoop);
  }
  core.add(glow, nucleus, lattice, particles, shell);

  function update(time: number, selected: number, spread: number, smoothing: number) {
    for (const { mount, rotor, light, tilt, index } of rings) {
      const active = selected === index;
      const direction = index % 2 ? -1 : 1;
      const target = tilt + .14 * Math.sin(time * .32 + index) + spread * (.52 - tilt);
      mount.rotation.x += (target - mount.rotation.x) * smoothing;
      mount.position.z = (index - 1) * spread * 1.6;
      rotor.rotation.z = direction * time * (.095 + .04 * index);
      light.color.lerp(active ? amber : dim, smoothing);
      mount.scale.setScalar(THREE.MathUtils.lerp(mount.scale.x, active ? 1.047 : 1, smoothing));
    }
    const pulse = Math.sin(time * 1.5);
    emission.intensity = 9 + pulse * 1.1;
    glow.material.opacity = .84 + pulse * .1;
    shell.rotation.y = time * .23 + .85;
    shell.rotation.x = .48;
    lattice.rotation.y = -time * .11;
    particles.rotation.y = time * .054;
  }

  function dispose() {
    const materials = new Set<THREE.Material>();
    scene.traverse(object => {
      if (object instanceof THREE.InstancedMesh) object.dispose();
      if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
        object.geometry.dispose();
        materials.add(object.material);
      }
    });
    materials.forEach(material => material.dispose());
    glow.material.dispose();
    map.dispose();
    studio.dispose();
  }

  return { scene, core, update, dispose };
}
