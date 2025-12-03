import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';

const CartAnimation = () => {
  const { cartAnimationTrigger, cartButtonRef, cartIconRef } = useAppContext();
  const [isAnimating, setIsAnimating] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [endPos, setEndPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (cartAnimationTrigger > 0 && cartButtonRef?.current && cartIconRef?.current) {
      const buttonRect = cartButtonRef.current.getBoundingClientRect();
      const cartRect = cartIconRef.current.getBoundingClientRect();

      // Calculate center positions
      const startX = buttonRect.left + buttonRect.width / 2;
      const startY = buttonRect.top + buttonRect.height / 2;
      const endX = cartRect.left + cartRect.width / 2;
      const endY = cartRect.top + cartRect.height / 2;

      setStartPos({ x: startX, y: startY });
      setEndPos({ x: endX, y: endY });
      setIsAnimating(true);

      // Reset after animation completes
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [cartAnimationTrigger, cartButtonRef, cartIconRef]);

  return (
    <AnimatePresence>
      {isAnimating && (
        <motion.div
          initial={{ 
            opacity: 0, 
            scale: 0,
            x: startPos.x,
            y: startPos.y,
          }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            scale: [0, 1.2, 1, 0.8],
            x: endPos.x,
            y: endPos.y,
            rotate: [0, 15, -15, 0],
          }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            times: [0, 0.2, 0.8, 1],
          }}
          style={{
            position: 'fixed',
            left: 0,
            top: 0,
            pointerEvents: 'none',
            zIndex: 9999,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="text-[#7B011E]">
            <FaArrowRight className="w-6 h-6" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartAnimation;

