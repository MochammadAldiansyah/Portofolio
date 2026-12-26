import React, { useEffect, useRef } from 'react';
import { runCanvasWhenVisible } from '../../hooks/runCanvasWhenVisible';

/**
 * Deep-water backdrop for the certificate section. Flat #02587a so the top edge
 * matches the end of the journey timeline and the bottom edge matches the start
 * of the contact ocean — no seam in either direction.
 */
export const CertificateOceanCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    // bubbles
    const bubbles: { x: number; y: number; radius: number; speed: number; wobbleSpeed: number; seed: number }[] = [];
    const initBubbles = (width: number, height: number) => {
      bubbles.length = 0;
      const count = Math.floor(width / 55);
      for (let i = 0; i < count; i++) {
        bubbles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 1.5 + Math.random() * 3.5,
          speed: 0.6 + Math.random() * 1.2,
          wobbleSpeed: 1 + Math.random() * 2,
          seed: Math.random() * 100
        });
      }
    };

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      initBubbles(canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      if (!ctx || !canvas) return;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);
      time += 0.016;

      // flat deep water matching the surrounding sections
      ctx.fillStyle = '#02587a';
      ctx.fillRect(0, 0, width, height);

      // wave crests
      const drawWaveCrest = (yPos: number, freq: number, amp: number, speed: number, alpha: number, color: string) => {
        ctx.save();
        ctx.beginPath();
        for (let x = 0; x <= width; x += 10) {
          const wy =
            yPos +
            Math.sin(x * freq + time * speed) * amp +
            Math.cos(x * (freq * 0.7) - time * (speed * 0.5)) * (amp * 0.5);
          if (x === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
        ctx.strokeStyle = color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 14]);
        ctx.stroke();
        ctx.restore();
      };

      drawWaveCrest(height * 0.18, 0.005, 8, 1.0, 0.3, '#38bdf8');
      drawWaveCrest(height * 0.48, 0.004, 10, 0.8, 0.26, '#0ea5e9');
      drawWaveCrest(height * 0.78, 0.004, 9, 0.7, 0.22, '#7dd3fc');

      // swimming fish
      const drawFish = (fx: number, fy: number, size: number, color: string, flip: boolean) => {
        ctx.save();
        ctx.translate(fx, fy);
        if (flip) ctx.scale(-1, 1);

        const tailWag = Math.sin(time * 8) * (size * 0.3);

        ctx.fillStyle = color;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;

        ctx.beginPath();
        ctx.moveTo(-size * 1.2, 0);
        ctx.lineTo(-size * 1.8, -size * 0.6 + tailWag);
        ctx.lineTo(-size * 1.5, tailWag * 0.5);
        ctx.lineTo(-size * 1.8, size * 0.6 + tailWag);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(0, 0, size * 1.2, size * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(size * 0.6, -size * 0.2, size * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(size * 0.68, -size * 0.2, size * 0.11, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      };

      const fish1X = ((time * 42) % (width + 160)) - 80;
      const fish1Y = height * 0.33 + Math.sin(time * 1.6) * 14;
      drawFish(fish1X, fish1Y, 13, '#fde047', false);

      const fish2X = width - (((time * 34) % (width + 160)) - 80);
      const fish2Y = height * 0.7 + Math.cos(time * 1.4) * 16;
      drawFish(fish2X, fish2Y, 15, '#38bdf8', true);

      // rising bubbles
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 1;

      for (const b of bubbles) {
        b.y -= b.speed;
        if (b.y < -10) {
          b.y = height + 10;
          b.x = Math.random() * width;
        }

        const wobbleX = b.x + Math.sin(time * b.wobbleSpeed + b.seed) * 5;

        ctx.beginPath();
        ctx.arc(wobbleX, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

    };

    const stopAnimation = runCanvasWhenVisible(canvas, render);

    return () => {
      stopAnimation();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
