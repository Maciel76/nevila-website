"use client";
import { useEffect, useRef } from "react";
export function Mark() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true,
      dispose = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("three").then((T) => {
          if (!alive) return;
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("webgl2", {
            alpha: true,
            antialias: true,
          });
          if (!context) return;
          const renderer = new T.WebGLRenderer({
            canvas,
            context,
            alpha: true,
            antialias: true,
          });
          renderer.setSize(680, 550, false);
          const scene = new T.Scene(),
            camera = new T.PerspectiveCamera(34, 680 / 550, 0.1, 50);
          camera.position.z = 6.7;
          const shape = new T.Shape();
          shape.moveTo(-1.6, -1.08);
          shape.lineTo(-1.6, -0.38);
          shape.bezierCurveTo(-1.6, 1.12, 0.04, 1.83, 1.13, 0.68);
          shape.lineTo(1.6, 0.98);
          shape.lineTo(1.6, -1.08);
          shape.lineTo(0.68, -1.08);
          shape.lineTo(0.68, -0.33);
          shape.bezierCurveTo(0.68, 0.56, -0.68, 0.56, -0.68, -0.33);
          shape.lineTo(-0.68, -1.08);
          shape.closePath();
          const geo = new T.ExtrudeGeometry(shape, {
            depth: 0.48,
            bevelThickness: 0.14,
            bevelSize: 0.1,
            bevelSegments: 12,
            curveSegments: 40,
          });
          geo.center();
          const material = new T.MeshPhysicalMaterial({
            color: 0x09be63,
            roughness: 0.24,
            clearcoat: 1,
            clearcoatRoughness: 0.25,
            metalness: 0.14,
          });
          const logo = new T.Mesh(geo, material);
          const key = new T.DirectionalLight(0xffffff, 3.1),
            rim = new T.DirectionalLight(0xbdffea, 4);
          key.position.set(-2, 5, 6);
          rim.position.set(4, 3, -2);
          scene.add(
            logo,
            key,
            rim,
            new T.HemisphereLight(0xf4fffb, 0x008d59, 1.5),
          );
          let x = 0.23,
            y = -0.43,
            frame = 0;
          function draw() {
            logo.rotation.set(x, y, 0.14);
            renderer.render(scene, camera);
          }
          function move(e: PointerEvent) {
            const r = el.getBoundingClientRect();
            x = (e.clientY - r.top) / r.height - 0.4;
            y = ((e.clientX - r.left) / r.width) * 1.6 - 0.8;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(draw);
          }
          draw();
          el.append(canvas);
          el.classList.add("loaded");
          el.addEventListener("pointermove", move);
          dispose = () => {
            el.removeEventListener("pointermove", move);
            cancelAnimationFrame(frame);
            canvas.remove();
            el.classList.remove("loaded");
            geo.dispose();
            material.dispose();
            renderer.dispose();
          };
        });
      },
      { rootMargin: "250px" },
    );
    observer.observe(el);
    return () => {
      alive = false;
      observer.disconnect();
      dispose();
    };
  }, []);
  return (
    <div className="mark" ref={ref} aria-hidden>
      <img src="/mark.svg" alt="" />
    </div>
  );
}
