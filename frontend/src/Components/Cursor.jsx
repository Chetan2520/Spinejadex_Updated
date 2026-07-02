import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const CustomCursor = () => {
  const cursorRef = useRef(null); // Circle ka ref
  const mouse = useRef({ x: 0, y: 0 }); // Asli mouse position
  const circle = useRef({ x: 0, y: 0 }); // Circle ki current position (jo piche chalegi)

  // Speed configuration (Jitna kam number, utna zyada 'dur' aur slow chalega circle)
  // 0.1 = Bohot slow/dur (High Lag)
  // 0.2 = Medium Lag (Balanced)
  // 0.5 = Fast (Chipak ke chalega)
  const speed = 0.15; 

  useGSAP(() => {
    // 1. Mouse ki asli position track karo
    const manageMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    // 2. Animation Loop (Har frame pe chalega)
    const animate = () => {
      // Current Circle Position
      const { x: circleX, y: circleY } = circle.current;
      
      // Target Mouse Position
      const { x: mouseX, y: mouseY } = mouse.current;

      // MATHS: Linear Interpolation (Lerp)
      // Agli position = Current + (Target - Current) * Speed
      // Ye formula circle ko dhire-dhire mouse ke paas lata hai
      circle.current.x += (mouseX - circleX) * speed;
      circle.current.y += (mouseY - circleY) * speed;

      // DOM update karo (gsap.set bohot fast hota hai)
      gsap.set(cursorRef.current, {
        x: circle.current.x,
        y: circle.current.y
      });
    };

    window.addEventListener("mousemove", manageMouseMove);
    
    // GSAP Ticker se loop start karo
    gsap.ticker.add(animate);

    return () => {
      window.removeEventListener("mousemove", manageMouseMove);
      gsap.ticker.remove(animate);
    };
  }, { scope: cursorRef });

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-10 h-10 border border-white rounded-full pointer-events-none z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2"
      // Note: Maine 'bg-white' hata ke 'border' lagaya hai taaki wo magnetic ring jaisa lage. 
      // Agar solid circle chahiye to 'bg-white' wapas laga dena.
    />
  );
};

export default CustomCursor;