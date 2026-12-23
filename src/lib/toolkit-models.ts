import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// The knot is Tabler's outline icon (MIT).
const KNOT =
  "M11.217 19.384a3.501 3.501 0 0 0 6.783 -1.217v-5.167l-6 -3.35M5.214 15.014a3.501 3.501 0 0 0 4.446 5.266l4.34 -2.534v-6.946M6 7.63c-1.391 -.236 -2.787 .395 -3.534 1.689a3.474 3.474 0 0 0 1.271 4.745l4.263 2.514l6 -3.348M12.783 4.616a3.501 3.501 0 0 0 -6.783 1.217v5.067l6 3.45M18.786 8.986a3.501 3.501 0 0 0 -4.446 -5.266l-4.34 2.534v6.946M18 16.302c1.391 .236 2.787 -.395 3.534 -1.689a3.474 3.474 0 0 0 -1.271 -4.745l-4.308 -2.514l-5.955 3.42";

type Points = [number, number][];
type Paint = (color: string, options?: THREE.MeshPhysicalMaterialParameters) => THREE.Material;

/** Outlines are written y-down, like SVG; three.js is y-up. */
const flip = (points: THREE.Vector2[]) => points.map(({ x, y }) => new THREE.Vector2(x, -y));

function polygon(points: Points, radius: number) {
  const corners = flip(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const shape = new THREE.Shape();
  corners.forEach((corner, i) => {
    const towards = (other: THREE.Vector2) =>
      corner.clone().add(other.clone().sub(corner).setLength(radius));
    const start = towards(corners.at(i - 1)!);
    const end = towards(corners[(i + 1) % corners.length]);
    if (i) shape.lineTo(start.x, start.y);
    else shape.moveTo(start.x, start.y);
    shape.quadraticCurveTo(corner.x, corner.y, end.x, end.y);
  });
  return shape;
}

/**
 * Extrudes with a round bevel that stays inside the outline; the front face ends at z = front.
 * three.js fills in sharp notches when it insets, so draw those outlines smaller and pass inset = 0.
 */
function slab(shapes: THREE.Shape | THREE.Shape[], depth: number, front: number, bevel: number, inset = bevel) {
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: depth - bevel * 2,
    curveSegments: 16,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -inset,
    bevelSegments: 5,
  });
  return toCreasedNormals(geometry.translate(0, 0, front - depth + bevel), 0.7);
}

/** A round rod along a line, with rounded ends. */
function rod(line: THREE.Vector2[], radius: number, z: number) {
  const curve = new THREE.CatmullRomCurve3(line.map(({ x, y }) => new THREE.Vector3(x, -y, 0)));
  const ends = [line[0], line[line.length - 1]].map(({ x, y }) =>
    new THREE.SphereGeometry(radius, 20, 14).translate(x, -y, 0)
  );
  return mergeGeometries([new THREE.TubeGeometry(curve, 64, radius, 16), ...ends]).translate(0, 0, z);
}

const box = (x: number, y: number, w: number, h: number, r: number) =>
  polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r);

function disc(r: number) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, r, 0, Math.PI * 2);
  return shape;
}

const WHITE = "#f4f5fa";
const GLASS = { transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 0.85 };

// Every tool is cast the same way: a solid, bright core inside a thicker shell of tinted glass.
const cast = (paint: Paint, shape: THREE.Shape, core: string, glass: string, depth = 6.4) => [
  new THREE.Mesh(slab(shape, depth, 2.5, 0.9), paint(glass, GLASS)),
  new THREE.Mesh(slab(shape, 2.2, 2.2, 0.4, 0.75), paint(core)),
];

/** The same, but with a raised glass rim around a flat face, for tools with a white glyph. */
function badge(paint: Paint, outline: (r: number) => THREE.Shape, core: string, glass: string) {
  const rim = outline(12);
  rim.holes.push(outline(10));
  return [
    new THREE.Mesh(slab(rim, 5.6, 2.8, 0.8), paint(glass, { ...GLASS, opacity: 0.7 })),
    new THREE.Mesh(slab(outline(11.2), 3, 1.4, 0.3), paint(core)),
  ];
}

const models: Record<string, (paint: Paint) => THREE.Mesh[]> = {
  figma(paint) {
    // Each piece is a 7.6 square whose listed corners are round.
    const piece = (cx: number, cy: number, left: boolean, right: boolean) => {
      const r = 3.8;
      const shape = new THREE.Shape();
      shape.moveTo(cx, -cy + r);
      if (left) shape.absarc(cx, -cy, r, Math.PI / 2, Math.PI * 1.5);
      else shape.lineTo(cx - r, -cy + r).lineTo(cx - r, -cy - r);
      if (right) shape.absarc(cx, -cy, r, -Math.PI / 2, Math.PI / 2);
      else shape.lineTo(cx + r, -cy - r).lineTo(cx + r, -cy + r);
      return shape;
    };
    const foot = new THREE.Shape();
    foot.moveTo(0, -3.8).lineTo(0, -7.6);
    foot.absarc(-3.8, -7.6, 3.8, 0, Math.PI / 2, true);
    foot.lineTo(0, -3.8);
    return [
      ...cast(paint, piece(-3.8, -7.6, true, false), "#f02a00", "#e02000"),
      ...cast(paint, piece(3.8, -7.6, false, true), "#ff4a3a", "#f03020"),
      ...cast(paint, piece(-3.8, 0, true, false), "#8a2cff", "#6f10f0"),
      ...cast(paint, piece(3.8, 0, true, true), "#0085ff", "#006cf0"),
      ...cast(paint, foot, "#00b04a", "#009038"),
    ];
  },

  macbook(paint) {
    const lean = (mesh: THREE.Mesh, angle: number) => {
      mesh.geometry.rotateX(angle);
      return mesh;
    };
    const lid = [
      ...cast(paint, box(-11, -15, 22, 15, 1.4), "#17181c", "#aeb8c8", 3),
      new THREE.Mesh(slab(box(-9.6, -13.6, 19.2, 12, 0.7), 0.6, 2.75, 0.12), paint("#0060f0")),
      new THREE.Mesh(slab(box(-1.5, -13.6, 3, 0.9, 0.3), 0.5, 2.95, 0.1), paint("#17181c")),
    ].map((mesh) => lean(mesh, -0.2));
    const keys = mergeGeometries(
      Array.from({ length: 30 }, (_, i) =>
        slab(box(-9 + (i % 10) * 1.83, 1.8 + Math.floor(i / 10) * 1.9, 1.5, 1.5, 0.3), 0.7, 3, 0.15)
      )
    );
    const deck = [
      ...cast(paint, box(-11, 0, 22, 13, 1.4), "#dfe4ee", "#aeb8c8", 3),
      new THREE.Mesh(keys, paint("#17181c")),
      new THREE.Mesh(slab(box(-3.4, 8.2, 6.8, 3.4, 0.5), 0.5, 2.75, 0.12), paint(WHITE)),
    ].map((mesh) => lean(mesh, -0.95));
    return [...lid, ...deck];
  },

  claude(paint) {
    // The Claude Code mascot: a block with two arms, four legs and two eyes.
    const body = polygon(
      [
        [-8, -7], [8, -7], [8, -2], [11, -2], [11, 2], [8, 2], [8, 8], [5.6, 8], [5.6, 5], [3.6, 5], [3.6, 8], [1.2, 8],
        [1.2, 5], [-1.2, 5], [-1.2, 8], [-3.6, 8], [-3.6, 5], [-5.6, 5], [-5.6, 8], [-8, 8], [-8, 2], [-11, 2], [-11, -2], [-8, -2],
      ],
      0.45
    );
    const eye = (x: number) =>
      new THREE.Mesh(slab(box(x - 0.9, -3.6, 1.8, 3.6, 0.4), 1.2, 3.1, 0.25), paint("#17181c"));
    return [...cast(paint, body, "#e2501e", "#cc3d08"), eye(-4.2), eye(4.2)];
  },

  chatgpt(paint) {
    const white = paint(WHITE);
    const lines = new SVGLoader().parse(
      `<svg xmlns="http://www.w3.org/2000/svg"><path d="${KNOT}"/></svg>`
    ).paths[0].subPaths;
    return [
      ...badge(paint, (r) => box(-r, -r, r * 2, r * 2, r * 0.62), "#00a070", "#008058"),
      ...lines.map((line) => {
        const points = line.getSpacedPoints(24).map((p) => p.addScalar(-12).multiplyScalar(0.82));
        return new THREE.Mesh(rod(points, 0.72, 1.6), white);
      }),
    ];
  },

  spotify(paint) {
    const white = paint(WHITE);
    const wave = (y: number, half: number, radius: number) =>
      new THREE.Mesh(
        rod(
          Array.from({ length: 13 }, (_, i) => {
            const t = i / 6 - 1;
            return new THREE.Vector2(t * half, y + t * t * half * 0.2 + t * half * 0.12);
          }),
          radius,
          1.6
        ),
        white
      );
    return [
      ...badge(paint, disc, "#00b83c", "#009428"),
      wave(-4.2, 6.6, 1.15),
      wave(-0.3, 5.6, 1),
      wave(3.3, 4.6, 0.85),
    ];
  },
};

/** Builds one tool, centred and scaled so its longest side is `size`. */
export function buildModel(icon: string, size: number, envMap: THREE.Texture) {
  const paint: Paint = (color, options) =>
    new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMap,
      envMapIntensity: 0.55,
      ...options,
    });
  const meshes = models[icon](paint);
  const model = new THREE.Group().add(...meshes);
  const bounds = new THREE.Box3().setFromObject(model);
  const extent = bounds.getSize(new THREE.Vector3());
  const longest = Math.max(extent.x, extent.y);

  // White flecks set into the gloss, as in the original artwork.
  const spot = new THREE.Object3D();
  const normal = new THREE.Vector3();
  const flecks = new THREE.InstancedMesh(
    new THREE.SphereGeometry(longest * 0.0055, 6, 5),
    new THREE.MeshBasicMaterial({ color: "#fff" }),
    56
  );
  const shell = mergeGeometries(
    meshes.filter((m) => (m.material as THREE.Material).transparent).map((m) => m.geometry)
  );
  const sampler = new MeshSurfaceSampler(new THREE.Mesh(shell)).build();
  for (let i = 0; i < flecks.count; i++) {
    sampler.sample(spot.position, normal);
    spot.updateMatrix();
    flecks.setMatrixAt(i, spot.matrix);
  }
  model.add(flecks);

  model.position.copy(bounds.getCenter(new THREE.Vector3())).multiplyScalar(-size / longest);
  model.scale.setScalar(size / longest);
  return new THREE.Group().add(model);
}
