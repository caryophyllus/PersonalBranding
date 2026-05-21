import { useEffect, useRef } from 'react';

const ParticleBackground = ({ darkMode }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: null, y: null });
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particleCount = 120; // jumlah partikel

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1.5; // radius 1.5 - 4.5px
        this.speedY = Math.random() * 1 + 0.5; // kecepatan turun
        this.speedX = (Math.random() - 0.5) * 0.5; // gerakan samping
        this.opacity = Math.random() * 0.5 + 0.3;
      }

      update(mouseX, mouseY) {
        // gerakan normal
        this.y += this.speedY;
        this.x += this.speedX;

        // reset jika keluar batas bawah
        if (this.y > height + this.size) {
          this.y = -this.size;
          this.x = Math.random() * width;
        }
        if (this.x < -this.size) this.x = width + this.size;
        if (this.x > width + this.size) this.x = -this.size;

        // interaksi mouse: menjauhi kursor
        if (mouseX !== null && mouseY !== null) {
          const dx = this.x - mouseX;
          const dy = this.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 100;
          if (dist < maxDist) {
            const angle = Math.atan2(dy, dx);
            const force = (maxDist - dist) / maxDist * 1.2;
            this.x += Math.cos(angle) * force;
            this.y += Math.sin(angle) * force;
          }
        }
      }

      draw(ctx, isDark) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        // warna partikel: putih dengan opacity berbeda sedikit sesuai mode
        const opacityVal = this.opacity * (isDark ? 0.7 : 0.4);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacityVal})`;
        ctx.fill();
      }
    }

    function initParticles() {
      particlesRef.current = [];
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push(new Particle());
      }
    }

    let mouseX = null, mouseY = null;
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseRef.current = { x: mouseX, y: mouseY };
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const isDark = darkMode;
      for (let p of particlesRef.current) {
        p.update(mouseX, mouseY);
        p.draw(ctx, isDark);
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [darkMode]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

export default ParticleBackground;