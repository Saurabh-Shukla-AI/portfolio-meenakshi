import { useEffect, useRef } from "react";

export default function Sphere3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Handle Resize
    const resizeObserver = new ResizeObserver(() => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    });
    resizeObserver.observe(canvas);

    // Particles Data
    const numParticles = 300;
    const particles: { x: number; y: number; z: number }[] = [];
    const radius = Math.min(width, height) * 0.35;

    // Generate points uniformly on a sphere using Fibonacci lattice
    for (let i = 0; i < numParticles; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / numParticles);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);

      particles.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi)
      });
    }

    // Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / width) * 2 - 1;
      targetMouseY = ((e.clientY - rect.top) / height) * 2 - 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Rotations
    let angleX = 0.002;
    let angleY = 0.002;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Dampen mouse movement
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Adjust rotation angles based on mouse
      const currentAngleX = angleX + mouseY * 0.005;
      const currentAngleY = angleY + mouseX * 0.005;

      // Projection parameters
      const perspective = 400;
      const cameraDistance = radius * 1.5;

      // Sort particles by Z (depth buffer for correct transparency sorting)
      const projected = particles.map((p) => {
        // Rotate X
        const cosX = Math.cos(currentAngleX);
        const sinX = Math.sin(currentAngleX);
        let y1 = p.y * cosX - p.z * sinX;
        let z1 = p.y * sinX + p.z * cosX;

        // Rotate Y
        const cosY = Math.cos(currentAngleY);
        const sinY = Math.sin(currentAngleY);
        let x2 = p.x * cosY - z1 * sinY;
        let z2 = p.x * sinY + z1 * cosY;

        // Save rotated coordinates back for continuous spin
        p.x = x2;
        p.y = y1;
        p.z = z2;

        // Project
        const scale = perspective / (perspective + z2 + cameraDistance);
        const projX = x2 * scale + width / 2;
        const projY = y1 * scale + height / 2;

        return { x: projX, y: projY, z: z2, scale };
      });

      // Sort back-to-front
      projected.sort((a, b) => b.z - a.z);

      // Draw Connection Lines (subtle mesh network overlay)
      ctx.lineWidth = 0.3;
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        if (p1.z > 50) continue; // Don't draw connections for frontmost particles to avoid cluttering

        let connections = 0;
        for (let j = i + 1; j < projected.length && connections < 2; j++) {
          const p2 = projected[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < radius * 0.25) {
            const alpha = (1 - dist / (radius * 0.25)) * 0.15 * p1.scale;
            // Gradient connection line color
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            connections++;
          }
        }
      }

      // Draw Particles
      projected.forEach((p) => {
        const size = Math.max(1, p.scale * 3.5);
        // Fade particles based on depth Z
        const alpha = Math.min(1, Math.max(0.15, (p.z + radius) / (radius * 2)));
        
        // Front particles are bright cyan/blue, back are dark purple
        let color = `rgba(59, 130, 246, ${alpha})`; // Blue
        if (p.z < -radius * 0.2) {
          color = `rgba(139, 92, 246, ${alpha * 0.8})`; // Purple
        } else if (p.z > radius * 0.3) {
          color = `rgba(6, 182, 212, ${alpha})`; // Cyan
        }

        ctx.fillStyle = color;
        ctx.shadowBlur = p.z > 0 ? size * 2 : 0;
        ctx.shadowColor = "rgba(6, 182, 212, 0.4)";
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.shadowBlur = 0; // Reset shadow

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-grab active:cursor-grabbing opacity-80"
    />
  );
}
