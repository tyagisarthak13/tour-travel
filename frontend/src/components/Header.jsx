import React, { useEffect, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";

import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";
import banner4 from "../assets/banner4.png";

const BANNERS = [banner1, banner2, banner3, banner4];
const INTERVAL = 5000;

const variants = {
  enter: (dir) => ({ x: dir > 0 ? 600 : -600, opacity: 1 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -600 : 600, opacity: 1 }),
};

const Header = () => {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const hover = useRef(false);
  const intervalRef = useRef(null);

  // Measure nav height if needed, keep previous approach if you already have it.
  const [navHeight, setNavHeight] = useState(0);
  useEffect(() => {
    const measureNav = () => {
      const nav = document.querySelector("nav");
      setNavHeight(nav ? Math.round(nav.getBoundingClientRect().height) : 0);
    };
    measureNav();
    window.addEventListener("resize", measureNav);
    const t = setTimeout(measureNav, 250);
    return () => {
      window.removeEventListener("resize", measureNav);
      clearTimeout(t);
    };
  }, []);

  // Preload images
  useEffect(() => {
    let mounted = true;
    const loaders = BANNERS.map(
      (src) =>
        new Promise((res) => {
          const img = new Image();
          img.src = src;
          img.onload = res;
          img.onerror = res;
        })
    );
    Promise.all(loaders).then(() => {
      if (mounted) setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // SINGLE, RELIABLE AUTOPLAY interval — created once on mount
  useEffect(() => {
    // guard: if you don't want autoplay until images loaded, wait
    if (!loaded) return;

    // create interval once
    intervalRef.current = setInterval(() => {
      if (!hover.current) {
        // use functional updater to avoid stale closures
        setIdx((prev) => {
          const next = (prev + 1) % BANNERS.length;
          setDir(1);
          return next;
        });
      }
    }, INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    // only run when `loaded` changes from false->true (or on mount)
  }, [loaded]);

  // Paginate manually (arrows / dots / programmatic)
  const paginate = (direction) => {
    setDir(direction);
    setIdx((prev) => (prev + direction + BANNERS.length) % BANNERS.length);
  };

  // swipe detection (framer-motion drag end)
  const handleDragEnd = (e, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    const swipe = Math.abs(offset) * velocity;
    if (offset > 100 || swipe > 800) paginate(-1);
    else if (offset < -100 || swipe < -800) paginate(1);
  };

  // banner sizing: ensure it never goes under the fixed navbar
  const bannerHeightStyle = {
    height: `min(calc(100vw / 2), calc(100vh - ${navHeight || 64}px))`,
    maxHeight: `calc(100vh - ${navHeight || 64}px)`,
  };

  const placeholderBg = "linear-gradient(90deg,#0f172a,#1f2937)";

  return (
    <div
      className="w-full overflow-hidden bg-black"
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
      style={{ touchAction: "pan-y" }}
    >
      <div className="relative w-full" style={bannerHeightStyle}>
        <AnimatePresence initial={false} mode="sync" custom={dir}>
          {loaded ? (
            <Motion.div
              key={idx}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 260, damping: 30 },
                opacity: { duration: 0.12 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url(${BANNERS[idx]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
          ) : (
            <Motion.div
              key="placeholder"
              className="absolute inset-0 z-0"
              style={{ background: placeholderBg }}
            />
          )}
        </AnimatePresence>

        {/* arrows side-by-side bottom-right */}
        {/* <div className="absolute right-6 bottom-6 z-40 flex items-center gap-3 pointer-events-auto">
          <button
            aria-label="Previous Banner"
            onClick={() => paginate(-1)}
            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white cursor-pointer shadow-lg"
            style={{ backdropFilter: "blur(6px)" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            aria-label="Next Banner"
            onClick={() => paginate(1)}
            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white cursor-pointer shadow-lg"
            style={{ backdropFilter: "blur(6px)" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div> */}

        {/* dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {BANNERS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDir(i > idx ? 1 : -1);
                setIdx(i);
              }}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${
                i === idx ? "bg-white scale-125" : "bg-white/40"
              }`}
              aria-label={`Show banner ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;
