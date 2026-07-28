"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    let cleanupHandlers: (() => void)[] = [];

    const attachHoverEvents = () => {
      // Allow slight delay for page components to render
      setTimeout(() => {
        const interactives = document.querySelectorAll('.interactive, a, button');
        interactives.forEach(el => {
          const enter = () => cursor.classList.add('hovering');
          const leave = () => cursor.classList.remove('hovering');
          el.addEventListener('mouseenter', enter);
          el.addEventListener('mouseleave', leave);
          cleanupHandlers.push(() => el.removeEventListener('mouseenter', enter));
          cleanupHandlers.push(() => el.removeEventListener('mouseleave', leave));
        });
      }, 100);
    };

    document.addEventListener('mousemove', onMouseMove);
    attachHoverEvents();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cleanupHandlers.forEach(fn => fn());
    };
  }, [pathname]);

  return <div id="custom-cursor" ref={cursorRef}></div>;
}
