"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Locale } from "./data/portfolio";

const instructions = {
  en: ["Interactive geometric star", "Use the arrow keys to rotate. Press Enter or Home to reset."],
  es: ["Estrella geométrica interactiva", "Usa las flechas para girar. Pulsa Intro o Inicio para restablecer."],
} as const;

type Angles = { pitch: number; yaw: number };
type Gesture = { id: number; x: number; y: number; start: Angles; last: number; active: boolean };
const neutral = (): Angles => ({ pitch: 0, yaw: 0 });
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function HeroStarInteraction({ locale, children }: { locale: Locale; children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const artwork = stage?.querySelector<SVGSVGElement>(".hero-artwork");
    const reflection = artwork?.querySelector("#star-reflection");
    if (!stage || !artwork || !reflection) return;

    const surface = stage;
    const star = artwork;
    const highlight = reflection;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const [label, description] = instructions[locale];
    const limit = 38;
    let base = neutral();
    let look = neutral();
    let rendered = neutral();
    let velocity = neutral();
    let gesture: Gesture | null = null;
    let hovering = false;
    let visible = false;
    let frame = 0;
    let previous = 0;
    let reflectionAngle = 0;

    function updateIdle() {
      surface.toggleAttribute("data-idle", visible && !motion.matches && !hovering && !gesture && !frame);
    }

    function render(time: number) {
      const dt = previous ? Math.min(32, time - previous) : 16;
      previous = time;
      frame = 0;
      if (!gesture?.active) {
        base.pitch = clamp(base.pitch + velocity.pitch * dt, limit);
        base.yaw = clamp(base.yaw + velocity.yaw * dt, limit);
        const resistance = Math.exp(-dt / 115);
        velocity.pitch *= resistance;
        velocity.yaw *= resistance;
        if (Math.hypot(velocity.pitch, velocity.yaw) < .006) velocity = neutral();
      }

      const pitch = clamp(base.pitch + look.pitch, limit);
      const yaw = clamp(base.yaw + look.yaw, limit);
      const easing = 1 - Math.exp(-dt / (gesture?.active ? 38 : 82));
      rendered.pitch += (pitch - rendered.pitch) * easing;
      rendered.yaw += (yaw - rendered.yaw) * easing;
      const settling = Math.hypot(pitch - rendered.pitch, yaw - rendered.yaw) > .04;
      if (!settling) rendered = { pitch, yaw };

      star.style.transform = `rotateX(${rendered.pitch.toFixed(2)}deg) rotateY(${rendered.yaw.toFixed(2)}deg)`;
      star.style.setProperty("--reflection", (Math.abs(rendered.yaw - rendered.pitch * .65) / 70 * .24).toFixed(3));
      star.style.setProperty("--ridge-light", (.79 + (rendered.yaw + rendered.pitch) / 380).toFixed(3));
      const angle = Math.round(rendered.yaw * 1.65 - rendered.pitch);
      if (angle !== reflectionAngle) {
        highlight.setAttribute("gradientTransform", `rotate(${angle} .5 .5)`);
        reflectionAngle = angle;
      }
      if (settling || (!gesture?.active && (velocity.pitch || velocity.yaw))) animate();
      else previous = 0;
      updateIdle();
    }

    function animate() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(render);
      updateIdle();
    }

    function onDown(event: PointerEvent) {
      if (motion.matches || !event.isPrimary || event.button !== 0 || gesture) return;
      look = neutral();
      velocity = neutral();
      gesture = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        start: { ...rendered }, last: event.timeStamp, active: event.pointerType !== "touch",
      };
      if (gesture.active) {
        base = { ...rendered };
        surface.setPointerCapture(event.pointerId);
        surface.toggleAttribute("data-dragging", true);
      }
      updateIdle();
    }

    function onMove(event: PointerEvent) {
      if (motion.matches || !event.isPrimary) return;
      if (gesture?.id === event.pointerId) {
        const x = event.clientX - gesture.x;
        const y = event.clientY - gesture.y;
        if (!gesture.active) {
          if (Math.abs(y) > 8 && Math.abs(y) >= Math.abs(x)) {
            gesture = null;
            updateIdle();
            return;
          }
          if (Math.abs(x) <= 8) return;
          gesture.active = true;
          surface.setPointerCapture(event.pointerId);
          surface.toggleAttribute("data-dragging", true);
        }

        const pitch = clamp(gesture.start.pitch - y * .31, limit);
        const yaw = clamp(gesture.start.yaw + x * .31, limit);
        const dt = Math.max(8, event.timeStamp - gesture.last);
        velocity = {
          pitch: clamp(velocity.pitch * .55 + (pitch - base.pitch) / dt * .45, .36),
          yaw: clamp(velocity.yaw * .55 + (yaw - base.yaw) / dt * .45, .36),
        };
        base = { pitch, yaw };
        gesture.last = event.timeStamp;
      } else if (!gesture && event.pointerType !== "touch") {
        const box = surface.getBoundingClientRect();
        hovering = true;
        look = {
          pitch: clamp((.5 - (event.clientY - box.top) / box.height) * 17, 8.5),
          yaw: clamp(((event.clientX - box.left) / box.width - .5) * 21, 10.5),
        };
      } else return;
      animate();
    }

    function finish(event: PointerEvent) {
      if (!gesture || gesture.id !== event.pointerId) return;
      if (!gesture.active || event.type !== "pointerup" || event.timeStamp - gesture.last > 100) velocity = neutral();
      gesture = null;
      surface.removeAttribute("data-dragging");
      animate();
    }

    function leave() {
      hovering = false;
      look = neutral();
      if (!gesture?.active) gesture = null;
      animate();
    }

    function reset() {
      if (motion.matches) return;
      base = neutral();
      look = neutral();
      velocity = neutral();
      animate();
    }

    function onKey(event: KeyboardEvent) {
      if (motion.matches || event.altKey || event.ctrlKey || event.metaKey || gesture) return;
      if (event.key === "Enter" || event.key === "Home") {
        event.preventDefault();
        reset();
        return;
      }
      const step: Record<string, Angles> = {
        ArrowUp: { pitch: 8, yaw: 0 }, ArrowDown: { pitch: -8, yaw: 0 },
        ArrowLeft: { pitch: 0, yaw: -8 }, ArrowRight: { pitch: 0, yaw: 8 },
      };
      if (!Object.hasOwn(step, event.key)) return;
      event.preventDefault();
      look = neutral();
      velocity = neutral();
      base = { pitch: clamp(base.pitch + step[event.key].pitch, limit), yaw: clamp(base.yaw + step[event.key].yaw, limit) };
      animate();
    }

    function syncMotion() {
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = previous = 0;
        if (gesture && surface.hasPointerCapture(gesture.id)) surface.releasePointerCapture(gesture.id);
        gesture = null;
        hovering = false;
        base = neutral();
        look = neutral();
        rendered = neutral();
        velocity = neutral();
        reflectionAngle = 0;
        highlight.removeAttribute("gradientTransform");
        star.removeAttribute("style");
        for (const attribute of ["tabindex", "role", "aria-label", "aria-description", "data-interactive", "data-dragging"]) {
          surface.removeAttribute(attribute);
        }
      } else {
        surface.tabIndex = 0;
        surface.setAttribute("role", "group");
        surface.setAttribute("aria-label", label);
        surface.setAttribute("aria-description", description);
        surface.toggleAttribute("data-interactive", true);
      }
      updateIdle();
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    surface.addEventListener("pointerdown", onDown, options);
    surface.addEventListener("pointermove", onMove, options);
    surface.addEventListener("pointerup", finish, options);
    surface.addEventListener("pointercancel", finish, options);
    surface.addEventListener("lostpointercapture", finish, options);
    surface.addEventListener("pointerleave", leave, options);
    surface.addEventListener("dblclick", reset, options);
    surface.addEventListener("keydown", onKey, options);
    motion.addEventListener("change", syncMotion, options);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateIdle();
    });
    observer.observe(surface);
    syncMotion();
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [locale]);

  return <div className="hero-star-stage" ref={stageRef}>{children}</div>;
}
