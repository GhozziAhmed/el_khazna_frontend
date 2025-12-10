import { useEffect, useCallback } from 'react';

/**
 * Custom hook to lock and unlock scrolling on the document body.
 * This is essential for modals, drawers, or full-screen overlays.
 * * It adds 'overflow: hidden' to the body element when mounted 
 * and removes it when the component unmounts or the lock status changes.
 * * @param isLocked - Boolean state indicating if scrolling should be blocked.
 */
export const useScrollLock = (isLocked: boolean) => {
  
  // Memoize the lock function to ensure stable reference
  const lockScroll = useCallback(() => {
    // Add overflow: hidden to block scrolling
    document.body.style.overflow = 'hidden';
    // Optional: Add padding-right to compensate for the removed scrollbar, 
    // preventing the page content from shifting horizontally.
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }, []);

  // Memoize the unlock function
  const unlockScroll = useCallback(() => {
    // Revert styles to allow scrolling
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }, []);

  useEffect(() => {
    if (isLocked) {
      lockScroll();
    } else {
      unlockScroll();
    }

    // Cleanup function: Ensures the scroll lock is removed when the 
    // component that uses this hook unmounts, even if isLocked is true.
    return () => {
      unlockScroll();
    };
  }, [isLocked, lockScroll, unlockScroll]);
  
  // Optionally expose functions if needed outside the effect
  return { lockScroll, unlockScroll };
};