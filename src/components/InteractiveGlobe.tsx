import { useEffect, useRef } from "react";

interface CityNode {
  name: string;
  lat: number;
  lon: number;
  info: string;
}

const targetCities: CityNode[] = [
  { name: "Delhi NCR (HQ)", lat: 28.6139, lon: 77.2090, info: "5+ Years Strategy" },
  { name: "Dubai", lat: 25.2048, lon: 55.2708, info: "Luxury & Retail" },
  { name: "London", lat: 51.5074, lon: -0.1278, info: "B2B Tech Campaigns" },
  { name: "New York", lat: 40.7128, lon: -74.0060, info: "Meta Ads & Scaling" },
  { name: "Singapore", lat: 1.3521, lon: 103.8198, info: "Beauty & Wellness" },
  { name: "Sydney", lat: -33.8688, lon: 151.2093, info: "E-Commerce Growth" }
];

export default function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let animationId: number;

    const resizeObserver = new ResizeObserver(() => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    });
    resizeObserver.observe(canvas);

    // Globe parameters
    const globeRadius = Math.min(width, height) * 0.38;
    const center = { x: width / 2, y: height / 2 };

    // Latitude & Longitude to 3D Cartesian coordinates
    const latLonTo3D = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);

      return {
        x: -r * Math.sin(phi) * Math.sin(theta),
        y: r * Math.cos(phi),
        z: r * Math.sin(phi) * Math.cos(theta)
      };
    };

    // Calculate initial 3D positions for cities
    const cities3D = targetCities.map((city) => ({
      ...city,
      pos: latLonTo3D(city.lat, city.lon, globeRadius)
    }));

    // Mouse interactive controls
    let rotationY = 0.003;
    let rotationX = 0.0005;
    let curRotY = 0;
    let curRotX = 0;
    let isMouseDown = false;
    let startMousePos = { x: 0, y: 0 };
    let dragRot = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isMouseDown = true;
      startMousePos = { x: e.clientX, y: e.clientY };
      dragRot = { x: curRotX, y: curRotY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isMouseDown) return;
      const dx = e.clientX - startMousePos.x;
      const dy = e.clientY - startMousePos.y;
      curRotY = dragRot.y + dx * 0.005;
      curRotX = dragRot.x + dy * 0.005;
    };

    const handleMouseUp = () => {
      isMouseDown = false;
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // Generate grid rings to render wireframe globe
    const numRings = 8;
    const ringPoints: { x: number; y: number; z: number }[][] = [];
    
    // Horizontal rings (latitudes)
    for (let r = 1; r < numRings; r++) {
      const lat = -90 + (180 / numRings) * r;
      const points: { x: number; y: number; z: number }[] = [];
      for (let c = 0; c <= 24; c++) {
        const lon = (360 / 24) * c;
        points.push(latLonTo3D(lat, lon, globeRadius));
      }
      ringPoints.push(points);
    }

    // Vertical meridians (longitudes)
    const meridians: { x: number; y: number; z: number }[][] = [];
    for (let m = 0; m < 12; m++) {
      const lon = (360 / 12) * m;
      const points: { x: number; y: number; z: number }[] = [];
      for (let l = -90; l <= 90; l += 5) {
        points.push(latLonTo3D(l, lon, globeRadius));
      }
      meridians.push(points);
    }

    let pulseTime = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      center.x = width / 2;
      center.y = height / 2;

      pulseTime += 0.05;

      // Auto rotation when not dragging
      if (!isMouseDown) {
        curRotY += rotationY;
        curRotX += rotationX;
      }

      const cosY = Math.cos(curRotY);
      const sinY = Math.sin(curRotY);
      const cosX = Math.cos(curRotX);
      const sinX = Math.sin(curRotX);

      // 3D coordinate rotation function
      const rotate3D = (p: { x: number; y: number; z: number }) => {
        // Rotate Y axis
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;

        // Rotate X axis
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        return { x: x1, y: y2, z: z2 };
      };

      // Draw wireframe globe grid
      ctx.strokeStyle = "rgba(59, 130, 246, 0.04)";
      ctx.lineWidth = 0.8;

      // Render horizontal lines (latitudes)
      ringPoints.forEach((ring) => {
        ctx.beginPath();
        ring.forEach((p, idx) => {
          const rotated = rotate3D(p);
          const screenX = rotated.x + center.x;
          const screenY = rotated.y + center.y;
          
          // Draw dashed line for back part of globe
          if (rotated.z > 0) {
            ctx.setLineDash([2, 5]);
          } else {
            ctx.setLineDash([]);
          }

          if (idx === 0) ctx.moveTo(screenX, screenY);
          else ctx.lineTo(screenX, screenY);
        });
        ctx.stroke();
      });

      // Render vertical lines (longitudes)
      meridians.forEach((meridian) => {
        ctx.beginPath();
        meridian.forEach((p, idx) => {
          const rotated = rotate3D(p);
          const screenX = rotated.x + center.x;
          const screenY = rotated.y + center.y;

          if (rotated.z > 0) {
            ctx.setLineDash([2, 5]);
          } else {
            ctx.setLineDash([]);
          }

          if (idx === 0) ctx.moveTo(screenX, screenY);
          else ctx.lineTo(screenX, screenY);
        });
        ctx.stroke();
      });

      ctx.setLineDash([]); // Reset dashed state

      // Project Cities and rotate
      const projectedCities = cities3D.map((city) => {
        const rotated = rotate3D(city.pos);
        return {
          ...city,
          screenX: rotated.x + center.x,
          screenY: rotated.y + center.y,
          z: rotated.z
        };
      });

      // Draw connection flight-paths / active connections (curves) between HQ (Delhi) and other nodes
      const hq = projectedCities[0]; // HQ Delhi NCR
      projectedCities.forEach((city, index) => {
        if (index === 0) return; // skip HQ connecting to itself

        // Only draw paths if at least one of the nodes is not on the far back side
        if (hq.z < 100 || city.z < 100) {
          ctx.beginPath();
          ctx.moveTo(hq.screenX, hq.screenY);

          // Control point for quadratic curve to create realistic arcs
          const ctrlX = (hq.screenX + city.screenX) / 2 + (hq.screenY - city.screenY) * 0.2;
          const ctrlY = (hq.screenY + city.screenY) / 2 - (hq.screenX - city.screenX) * 0.2;

          ctx.strokeStyle = `rgba(139, 92, 246, ${hq.z < 0 && city.z < 0 ? 0.25 : 0.08})`;
          ctx.lineWidth = 1;
          ctx.quadraticCurveTo(ctrlX, ctrlY, city.screenX, city.screenY);
          ctx.stroke();

          // Pulsing connection signals
          const t = (pulseTime + index * 0.5) % 1;
          // Calculate quadratic Bezier interpolation point
          const signalX = (1 - t) * (1 - t) * hq.screenX + 2 * (1 - t) * t * ctrlX + t * t * city.screenX;
          const signalY = (1 - t) * (1 - t) * hq.screenY + 2 * (1 - t) * t * ctrlY + t * t * city.screenY;
          
          if (hq.z < 50 && city.z < 50) {
            ctx.fillStyle = "rgba(6, 182, 212, 0.8)";
            ctx.beginPath();
            ctx.arc(signalX, signalY, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Draw cities nodes
      projectedCities.forEach((city) => {
        const isFront = city.z < 0; // Negative Z means in front of globe center
        const size = isFront ? 6 : 3.5;

        ctx.fillStyle = isFront ? "#3B82F6" : "rgba(148, 163, 184, 0.4)";
        ctx.beginPath();
        ctx.arc(city.screenX, city.screenY, size, 0, Math.PI * 2);
        ctx.fill();

        // Pulsating glowing outer ring for front nodes
        if (isFront) {
          const ringPulse = (pulseTime % 1.5) / 1.5;
          ctx.strokeStyle = `rgba(59, 130, 246, ${1 - ringPulse})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(city.screenX, city.screenY, size * (1 + ringPulse * 1.5), 0, Math.PI * 2);
          ctx.stroke();

          // Render Label
          ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
          ctx.font = "10px Satoshi, Inter, sans-serif";
          ctx.fillText(city.name, city.screenX + 10, city.screenY + 3);

          // Subtext
          ctx.fillStyle = "rgba(148, 163, 184, 0.7)";
          ctx.font = "8px Space Grotesk, monospace";
          ctx.fillText(city.info, city.screenX + 10, city.screenY + 12);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full h-full select-none cursor-grab active:cursor-grabbing">
      <canvas ref={canvasRef} className="w-full h-full opacity-90" />
      {/* Decorative center ring overlay */}
      <div className="absolute inset-0 pointer-events-none rounded-full border border-blue-500/5 m-auto w-[82%] h-[82%]" />
      <div className="absolute inset-0 pointer-events-none rounded-full border border-purple-500/5 m-auto w-[60%] h-[60%]" />
    </div>
  );
}
