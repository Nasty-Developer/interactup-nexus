/**
 * Shared layout for the hero network. Both the WebGL constellation and the SVG
 * fallback read from here, so the two never drift apart when a programme is added.
 *
 * The distribution is deterministic: no Math.random, so server and client render
 * identical geometry and hydration stays clean.
 */

export type Pt3 = [number, number, number];
export type Pt2 = [number, number];

export type NetworkLayout = {
  /** Three.js space, roughly a 6 x 3.6 x 2.4 box. */
  points3d: Pt3[];
  /** Normalised 0-100 space for the SVG fallback. */
  points2d: Pt2[];
  /** Nearest-neighbour edges, deduplicated. */
  links: [number, number][];
};

function fibonacciSphere(count: number): Pt3[] {
  const out: Pt3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    // y runs 1 -> -1, but we keep a margin so nodes never sit on the poles.
    const t = count === 1 ? 0.5 : i / (count - 1);
    const y = 0.82 - t * 1.64;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    out.push([
      Math.cos(theta) * radius * 2.75,
      y * 1.72,
      Math.sin(theta) * radius * 1.15,
    ]);
  }
  return out;
}

function nearestLinks(points: Pt3[], perNode: number): [number, number][] {
  const seen = new Set<string>();
  const links: [number, number][] = [];
  points.forEach((a, i) => {
    const distances = points
      .map((b, j) => ({ j, d: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 }))
      .filter((x) => x.j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, perNode);
    distances.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) return;
      seen.add(key);
      links.push(i < j ? [i, j] : [j, i]);
    });
  });
  return links;
}

export function buildNetworkLayout(count: number): NetworkLayout {
  const points3d = fibonacciSphere(count);
  // Project the same cloud to 2D so the fallback mirrors the 3D shape.
  const points2d: Pt2[] = points3d.map(([x, y]) => [50 + (x / 3.1) * 42, 50 - (y / 1.9) * 40]);
  return { points3d, points2d, links: nearestLinks(points3d, 2) };
}
