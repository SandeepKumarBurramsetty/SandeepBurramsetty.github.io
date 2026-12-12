import { useEffect, useRef } from "react";

type Point = {
  nx: number;
  ny: number;
  phase: number;
  violet: boolean;
  hub: boolean;
};

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makePoints(count: number): Point[] {
  const rand = mulberry32(0x5eed);
  const points: Point[] = [];
  for (let index = 0; index < count; index += 1) {
    points.push({
      nx: rand(),
      ny: 0.08 + rand() * 0.84,
      phase: rand() * Math.PI * 2,
      violet: rand() > 0.8,
      hub: index < 8,
    });
  }
  return points;
}

export function TopologyField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = makePoints(parent.clientWidth < 720 ? 34 : 56);
    const pointer = { x: -9999, y: -9999 };
    const edges: Array<[number, number]> = [];
    let width = 0;
    let height = 0;
    let linkDistance = 160;
    let frame = 0;
    let running = true;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      if (width < 2 || height < 2) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      linkDistance = Math.min(width, height) * (width < 720 ? 0.3 : 0.2);
      const maxDistSq = linkDistance * linkDistance;
      edges.length = 0;
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const dx = (points[i].nx - points[j].nx) * width;
          const dy = (points[i].ny - points[j].ny) * height;
          if (dx * dx + dy * dy < maxDistSq) edges.push([i, j]);
        }
      }
    };

    const position = (point: Point, time: number) => {
      const amp = point.hub ? 7 : 12;
      let x = point.nx * width + Math.sin(time * 0.00032 + point.phase) * amp;
      let y = point.ny * height + Math.cos(time * 0.00026 + point.phase) * amp * 0.72;
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 150 && dist > 0) {
        const push = ((150 - dist) / 150) * 16;
        x += (dx / dist) * push;
        y += (dy / dist) * push;
      }
      return { x, y };
    };

    const draw = (time: number) => {
      if (!running || width < 2 || height < 2) return;
      context.clearRect(0, 0, width, height);
      const stamp = reduced ? 0 : time;
      const coords = points.map((point) => position(point, stamp));
      const cutoff = linkDistance * 1.35;

      for (const [i, j] of edges) {
        const a = coords[i];
        const b = coords[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist > cutoff) continue;
        const alpha = (1 - dist / cutoff) * 0.42;
        const mid = (a.x + b.x) / 2;
        const fadeStart = width < 800 ? 0 : width * 0.2;
        const fade = Math.min(1, Math.max(0, (mid - fadeStart) / (width * 0.3)));
        context.strokeStyle = `rgba(37, 99, 235, ${alpha * (0.28 + fade * 0.35)})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }

      if (!reduced && edges.length > 0) {
        const pulseEdge = edges[Math.floor(time / 2400) % edges.length];
        const along = (time % 2400) / 2400;
        const a = coords[pulseEdge[0]];
        const b = coords[pulseEdge[1]];
        context.beginPath();
        context.fillStyle = "rgba(14, 143, 154, 0.9)";
        context.arc(a.x + (b.x - a.x) * along, a.y + (b.y - a.y) * along, 2.1, 0, Math.PI * 2);
        context.fill();
      }

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        const { x, y } = coords[index];
        const fadeStart = width < 800 ? 0 : width * 0.16;
        const fade = Math.min(1, Math.max(0.08, (x - fadeStart) / (width * 0.32)));
        context.beginPath();
        context.fillStyle = point.violet
          ? `rgba(109, 74, 255, ${0.75 * fade})`
          : `rgba(37, 99, 235, ${0.8 * fade})`;
        context.arc(x, y, point.hub ? 2.35 : 1.2, 0, Math.PI * 2);
        context.fill();
      }

      if (!reduced) frame = requestAnimationFrame(draw);
    };

    layout();
    if (reduced) draw(0);
    else frame = requestAnimationFrame(draw);

    const resizeObserver = new ResizeObserver(() => {
      layout();
      if (reduced) draw(0);
    });
    resizeObserver.observe(parent);

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const clearPointer = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("blur", clearPointer);

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduced && running) frame = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("blur", clearPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}
