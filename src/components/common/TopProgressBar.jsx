import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { subscribeNetworkLoading } from '../../config';

/**
 * Luxury Antique-Gold Top Navigation & Network Progress Bar.
 * Automatically tracks both React Router route transitions and active API requests.
 */
export const TopProgressBar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const isRouteTransitionRef = useRef(false);
  const isNetworkBusyRef = useRef(false);
  const trickleTimerRef = useRef(null);
  const finishTimerRef = useRef(null);
  const delayTimerRef = useRef(null);
  const isFirstMountRef = useRef(true);

  const clearAllTimers = () => {
    if (trickleTimerRef.current) {
      clearInterval(trickleTimerRef.current);
      trickleTimerRef.current = null;
    }
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
  };

  const startBar = () => {
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    setVisible(true);
    setProgress((prev) => (prev > 15 && prev < 90 ? prev : 18));

    if (!trickleTimerRef.current) {
      trickleTimerRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return 90;
          const step = prev < 45 ? 10 : prev < 75 ? 5 : 2;
          return Math.min(90, prev + step);
        });
      }, 180);
    }
  };

  const completeBarIfIdle = () => {
    if (isRouteTransitionRef.current || isNetworkBusyRef.current) return;

    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (trickleTimerRef.current) {
      clearInterval(trickleTimerRef.current);
      trickleTimerRef.current = null;
    }

    setProgress((prev) => (prev > 0 ? 100 : 0));
    finishTimerRef.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 260);
  };

  // 1. Track route changes
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }

    isRouteTransitionRef.current = true;
    startBar();

    const routeTimer = setTimeout(() => {
      isRouteTransitionRef.current = false;
      completeBarIfIdle();
    }, 260);

    return () => {
      clearTimeout(routeTimer);
      isRouteTransitionRef.current = false;
    };
  }, [location.pathname, location.search]);

  // 2. Track active Axios API requests
  useEffect(() => {
    const unsubscribe = subscribeNetworkLoading((busy) => {
      isNetworkBusyRef.current = busy;
      if (busy) {
        if (!delayTimerRef.current && !visible) {
          delayTimerRef.current = setTimeout(() => {
            delayTimerRef.current = null;
            if (isNetworkBusyRef.current) {
              startBar();
            }
          }, 90);
        }
      } else {
        completeBarIfIdle();
      }
    });

    return () => {
      unsubscribe();
      clearAllTimers();
    };
  }, []);

  if (!visible && progress === 0) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#A37F15] via-[#F7E7BE] to-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.75)] transition-all duration-200 ease-out"
        style={{
          width: `${progress}%`,
          opacity: progress === 100 ? 0.85 : 1,
        }}
      />
    </div>
  );
};
