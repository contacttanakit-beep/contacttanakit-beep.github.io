// A row of flowers, grass and little bushes drawn as one unbroken stroke, for the line to draw as it passes.
// The left half is drawn, then its mirror image, so it is symmetrical about the middle.
type Point = [number, number];
type Curve = [Point, Point, Point, Point]; // start, two handles, end

export const GARDEN = 344; // its width, in its own units; the ground is at 0 and up is negative

function leftAndMiddle(): [Curve[], Curve[]] {
  let pen: Point = [-GARDEN / 2, 0], out: Curve[] = [];
  const to = (a: Point, b: Point, end: Point) => { out.push([pen, a, b, end]); pen = end; };

  // Petals round a small middle, starting and ending at the bottom of it.
  function head(x: number, y: number, r: number, petals: number, notched: boolean) {
    const rim = r * 0.27, step = (Math.PI * 2) / petals;
    const at = (far: number, angle: number): Point => [x + Math.cos(angle) * far, y + Math.sin(angle) * far];
    const quarter = Math.PI / 2;
    for (let i = 0; i < 4; i++) {
      const a = quarter * (i + 1), b = a + quarter, h = rim * 0.5523;
      const [p, q] = [at(rim, a), at(rim, b)];
      to([p[0] - Math.sin(a) * h, p[1] + Math.cos(a) * h], [q[0] + Math.sin(b) * h, q[1] - Math.cos(b) * h], q);
    }
    for (let i = 0; i < petals; i++) {
      const a = quarter + i * step, m = a + step / 2, long = r * (i % 2 ? 0.96 : 1.03);
      if (notched) {
        to(at(long * 0.62, m - step * 0.52), at(long * 0.98, m - step * 0.5), at(long, m - step * 0.2));
        to(at(long * 1.02, m - step * 0.1), at(long * 0.95, m - step * 0.04), at(long * 0.89, m));
        to(at(long * 0.95, m + step * 0.04), at(long * 1.02, m + step * 0.1), at(long, m + step * 0.2));
        to(at(long * 0.98, m + step * 0.5), at(long * 0.62, m + step * 0.52), at(rim, a + step));
      } else {
        to(at(long * 0.7, m - step * 0.5), at(long * 1.02, m - step * 0.42), at(long, m));
        to(at(long * 1.02, m + step * 0.42), at(long * 0.7, m + step * 0.5), at(rim, a + step));
      }
    }
  }

  // Up the stem, a leaf, the flower, back down the same stem with a second leaf.
  function flower(x: number, tall: number, r: number, petals: number, notched: boolean, lean = 0, leaves = 0.42) {
    const foot: Point = [x, -9], half: Point = [x + lean * leaves, -tall * leaves], neck: Point = [x + lean, -tall + r * 0.27];
    const low: Point = [x, -tall * 0.2], under: Point = [half[0] - lean * 0.2, half[1] + tall * 0.12];
    const over: Point = [half[0] + lean * 0.2, half[1] - tall * 0.12], high: Point = [x + lean, neck[1] + tall * 0.15];
    const q = Math.min(10.5, 5 + tall * 0.085);
    const leaf = (s: number) => {
      const p = (a: number, b: number): Point => [half[0] + s * q * a, half[1] - q * b];
      to(p(0.25, 0.8), p(0.9, 1.1), p(1.45, 0.95));
      to(p(1.3, 0.2), p(0.6, -0.15), half);
    };
    to([x - 4, 0], [x, -1], foot);
    to(low, under, half); leaf(-1); to(over, high, neck);
    head(x + lean, -tall, r, petals, notched);
    to(high, over, half); leaf(1); to(under, low, foot);
    to([x, -1], [x + 4, 0], [x + 12, 0]);
  }

  function grass(end: number, blades: [number, number][]) {
    const wide = (end - pen[0]) / blades.length;
    blades.forEach(([tall, lean]) => {
      const x = pen[0], tip: Point = [x + wide / 2 + lean, -tall];
      to([x + wide * 0.15, -tall * 0.4], [tip[0] - lean * 0.5, -tall * 0.75], tip);
      to([tip[0] - lean * 0.2, -tall * 0.6], [x + wide * 0.85, -tall * 0.3], [x + wide, 0]);
    });
  }

  // A cloud of round bumps, with a small flower growing out of one of the dips.
  function bush(end: number, tall: number, bumps: number, bloom: number) {
    const start = pen[0], mid = (start + end) / 2, half = (end - start) / 2;
    for (let i = 1; i <= bumps; i++) {
      const [px, py] = pen, a = Math.PI * (1 - i / bumps);
      const q: Point = i === bumps ? [end, 0] : [mid + Math.cos(a) * half, -Math.sin(a) * tall];
      const dx = q[0] - px, dy = q[1] - py, full = i === 1 || i === bumps ? 0.3 : 0.62;
      // Handles straight out from the bush make each bump round.
      to([px + dy * full - dx * 0.1, py - dx * full - dy * 0.1], [q[0] + dy * full + dx * 0.1, q[1] - dx * full + dy * 0.1], q);
      if (i === bloom) {
        const r = 11, neck: Point = [q[0], q[1] - 12];
        to([q[0], q[1] - 4], [q[0], q[1] - 8], neck);
        head(neck[0], neck[1] - r * 0.27, r, 5, false);
        to([q[0], q[1] - 8], [q[0], q[1] - 4], q);
      }
    }
  }

  flower(-160, 46, 12, 5, false, -1);
  flower(-136, 108, 23, 8, true, -3, 0.62);
  flower(-112, 54, 14, 7, false, 2);
  grass(-82, [[14, -4], [24, 3]]);
  bush(-29, 28, 5, 2);
  grass(-12, [[20, 3]]);
  const left = out;
  out = [];
  flower(0, 50, 17, 6, true);
  return [left, out];
}

// The stroke as path commands, starting from the pen's place on the ground at one end.
// `way` is 1 to draw it from left to right and -1 from right to left.
export function garden(middle: number, ground: number, scale: number, way: 1 | -1) {
  const [left, centre] = leftAndMiddle();
  const mirrored = [...left].reverse().map((c) => [...c].reverse().map(([x, y]) => [-x, y]) as Curve);
  const place = ([x, y]: Point) => `${(middle + x * scale * way).toFixed(1)} ${(ground + y * scale).toFixed(1)}`;
  return [...left, ...centre, ...mirrored].map((c) => 'C' + c.slice(1).map(place).join(' ')).join('');
}
