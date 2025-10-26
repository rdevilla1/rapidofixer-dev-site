import { useState, useEffect } from "react";

interface RateLimitConfig {
  maxAttempts: number;
  windowMs: number;
  storageKey: string;
}

interface RateLimitData {
  attempts: number;
  resetTime: number;
}

export const useRateLimit = ({ maxAttempts, windowMs, storageKey }: RateLimitConfig) => {
  const [isBlocked, setIsBlocked] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);

  const checkRateLimit = (): boolean => {
    const stored = localStorage.getItem(storageKey);
    const now = Date.now();

    if (stored) {
      const data: RateLimitData = JSON.parse(stored);
      
      if (now < data.resetTime) {
        if (data.attempts >= maxAttempts) {
          setIsBlocked(true);
          setRemainingTime(Math.ceil((data.resetTime - now) / 1000));
          return false;
        }
        // Within window but not blocked yet
        setIsBlocked(false);
        setRemainingTime(0);
      } else {
        // Reset if window expired
        localStorage.removeItem(storageKey);
        setIsBlocked(false);
        setRemainingTime(0);
      }
    } else {
      // No stored data, first time
      setIsBlocked(false);
      setRemainingTime(0);
    }

    return true;
  };

  const recordAttempt = () => {
    const stored = localStorage.getItem(storageKey);
    const now = Date.now();

    if (stored) {
      const data: RateLimitData = JSON.parse(stored);
      
      if (now < data.resetTime) {
        data.attempts += 1;
        localStorage.setItem(storageKey, JSON.stringify(data));
      } else {
        // Start new window
        localStorage.setItem(storageKey, JSON.stringify({
          attempts: 1,
          resetTime: now + windowMs,
        }));
      }
    } else {
      localStorage.setItem(storageKey, JSON.stringify({
        attempts: 1,
        resetTime: now + windowMs,
      }));
    }
  };

  useEffect(() => {
    if (isBlocked) {
      const interval = setInterval(() => {
        const stored = localStorage.getItem(storageKey);
        if (stored) {
          const data: RateLimitData = JSON.parse(stored);
          const now = Date.now();
          
          if (now >= data.resetTime) {
            setIsBlocked(false);
            setRemainingTime(0);
            localStorage.removeItem(storageKey);
          } else {
            setRemainingTime(Math.ceil((data.resetTime - now) / 1000));
          }
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isBlocked, storageKey]);

  return {
    isBlocked,
    remainingTime,
    checkRateLimit,
    recordAttempt,
  };
};
