import React, { useEffect } from "react";

export default function PageNot() {
  useEffect(() => {
    // Create stars dynamically
    const canvas = document.getElementById("starCanvas");
    const ctx = canvas.getContext("2d");
    const stars = [];
    const numStars = 100;

    const createStars = () => {
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speed: Math.random() * 0.5 + 0.5,
        });
      }
    };

    const animateStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.y += star.speed;
        if (star.y > canvas.height) star.y = 0;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.fill();
      }
      requestAnimationFrame(animateStars);
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars.length = 0; // Clear stars and recreate them for the new size
      createStars();
    };

    resizeCanvas();
    createStars();
    animateStars();

    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center p-6">
      {/* Star Canvas */}
      <canvas
        id="starCanvas"
        className="absolute inset-0 z-0 pointer-events-none"
      ></canvas>

      {/* Rocket with Floating Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Floating Card */}
        <div
          className="relative z-10 max-w-md bg-white/10 backdrop-blur-md rounded-xl p-8 text-center transform 
          transition-all duration-700 shadow-xl border border-white/20 -mt-12"
        >
          <h1 className="text-8xl font-extrabold text-white tracking-tight">
            404
          </h1>
          <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-white to-transparent my-4" />
          <h2 className="text-2xl font-light text-white tracking-wide">
            Lost in Space
          </h2>
          <p className="text-gray-300 mt-4">
            The page you're looking for doesn't exist or might have been moved.
          </p>
          <a
            href="/"
            className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-all"
          >
            Go Back Home
          </a>
        </div>
      </div>
    </div>
  );
}
