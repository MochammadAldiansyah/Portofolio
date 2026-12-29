import { useState, useRef, useCallback, useImperativeHandle, forwardRef } from 'react';
import { motion } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import type { DuckExpression } from './SwimmingDuck';

export interface HeroPhysicsStageHandle {
  handleDuckDrop: (clientX: number, clientY: number, velocity: number) => void;
  handleDuckSwim: (duckX: number, duckY: number) => void;
  duckExpression: DuckExpression;
}

interface LetterData {
  id: string;
  char: string;
  wordIdx: number;
  letterIdx: number;
  posX: number;
  posY: number;
  wobble: number;
}

const INITIAL_LETTERS: Omit<LetterData, 'posX' | 'posY' | 'wobble'>[] = [
  { id: 'm1', char: 'M', wordIdx: 0, letterIdx: 0 },
  { id: 'o1', char: 'O', wordIdx: 0, letterIdx: 1 },
  { id: 'c1', char: 'C', wordIdx: 0, letterIdx: 2 },
  { id: 'h1', char: 'H', wordIdx: 0, letterIdx: 3 },
  { id: 'a1', char: 'A', wordIdx: 0, letterIdx: 4 },
  { id: 'm2', char: 'M', wordIdx: 0, letterIdx: 5 },
  { id: 'm3', char: 'M', wordIdx: 0, letterIdx: 6 },
  { id: 'a2', char: 'A', wordIdx: 0, letterIdx: 7 },
  { id: 'd1', char: 'D', wordIdx: 0, letterIdx: 8 },
  { id: 'a3', char: 'A', wordIdx: 1, letterIdx: 0 },
  { id: 'l1', char: 'L', wordIdx: 1, letterIdx: 1 },
  { id: 'd2', char: 'D', wordIdx: 1, letterIdx: 2 },
  { id: 'i1', char: 'I', wordIdx: 1, letterIdx: 3 },
  { id: 'a4', char: 'A', wordIdx: 1, letterIdx: 4 },
  { id: 'n1', char: 'N', wordIdx: 1, letterIdx: 5 },
  { id: 's1', char: 'S', wordIdx: 1, letterIdx: 6 },
  { id: 'y1', char: 'Y', wordIdx: 1, letterIdx: 7 },
  { id: 'a5', char: 'A', wordIdx: 1, letterIdx: 8 },
  { id: 'h2', char: 'H', wordIdx: 1, letterIdx: 9 },
];

// Fluid letter sizing: the name "MOCHAMMAD ALDIANSYAH" is 19 chars wide
// (total rendered width ≈ 29× font-size), so it must scale with the viewport
// to avoid clipping on desktop. ~3vw keeps the whole name inside the screen.
const LETTER_SIZE =
  'text-[clamp(24px,6.8vw,36px)] sm:text-[clamp(26px,3.1vw,40px)] md:text-[clamp(28px,3.0vw,42px)] lg:text-[clamp(30px,2.9vw,46px)]';

interface HeroPhysicsStageProps {
  active?: boolean;
  onSplash: (clientX: number, clientY: number, intensity: number) => void;
  onRipple: (clientX: number, clientY: number, size?: number) => void;
  onDuckExpressionChange?: (expression: DuckExpression) => void;
}

export const HeroPhysicsStage = forwardRef<HeroPhysicsStageHandle, HeroPhysicsStageProps>(
  ({ active = true, onSplash, onRipple, onDuckExpressionChange }, ref) => {
    const [letters, setLetters] = useState<LetterData[]>(() =>
      INITIAL_LETTERS.map((item) => ({
        ...item,
        posX: 0,
        posY: 0,
        wobble: 0
      }))
    );
    const [activeGrabbedId, setActiveGrabbedId] = useState<string | null>(null);
    const [duckExpression, setDuckExpression] = useState<DuckExpression>('normal');
    const duckImpactTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastRippleTimeRef = useRef<number>(0);
    const lastHitRippleTimeRef = useRef<number>(0);
    const returnTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const activeRef = useRef<boolean>(active);
    activeRef.current = active;

    const updateDuckExpression = useCallback((expr: DuckExpression) => {
      setDuckExpression(expr);
      if (onDuckExpressionChange) {
        onDuckExpressionChange(expr);
      }
    }, [onDuckExpressionChange]);

    const resolveCollisions = useCallback(
      (sourceId: string, centerX: number, centerY: number, intensity: number = 1): boolean => {
        let didHitAny = false;
        const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : false;
        const minThreshold = isMobile ? 65 : 130;
        const maxDisplacement = isMobile ? 18 : 50;

        setLetters((prev) => {
          return prev.map((other) => {
            if (other.id === sourceId) return other;

            const otherEl = document.getElementById(`letter-${other.id}`);
            if (!otherEl) return other;

            const otherRect = otherEl.getBoundingClientRect();
            const otherCenterX = otherRect.left + otherRect.width / 2;
            const otherCenterY = otherRect.top + otherRect.height / 2;

            let dx = otherCenterX - centerX;
            let dy = otherCenterY - centerY;
            let dist = Math.sqrt(dx ** 2 + dy ** 2);

            if (dist < 1) {
              dx = (Math.random() - 0.5) * 50 || 30;
              dy = (Math.random() - 0.5) * 50 || 30;
              dist = Math.sqrt(dx ** 2 + dy ** 2);
            }

            if (dist < minThreshold) {
              didHitAny = true;
              const overlap = (minThreshold - dist) / minThreshold;
              const force = overlap * (isMobile ? 35 : 70) * Math.max(0.8, intensity);

              const pushX = (dx / dist) * force;
              const pushY = (dy / dist) * (force * 0.85);
              const wobbleAngle = (dx > 0 ? 10 : -10) * overlap * Math.max(0.8, intensity);

              onRipple(otherCenterX, otherCenterY, 55);

              return {
                ...other,
                posX: Math.max(-maxDisplacement, Math.min(maxDisplacement, other.posX + pushX)),
                posY: Math.max(-maxDisplacement, Math.min(maxDisplacement, other.posY + pushY)),
                wobble: wobbleAngle
              };
            }

            return other;
          });
        });

        // decay displacement back to home position
        if (returnTimeoutRef.current) clearTimeout(returnTimeoutRef.current);
        returnTimeoutRef.current = setTimeout(() => {
          setLetters((prev) => prev.map((l) => ({ ...l, posX: 0, posY: 0, wobble: 0 })));
        }, 1200);

        return didHitAny;
      },
      [onRipple]
    );

    const handleLetterDragStart = (id: string) => {
      setActiveGrabbedId(id);
    };

    const handleLetterDragEnd = (
      id: string,
      _e: MouseEvent | TouchEvent | PointerEvent,
      info: PanInfo
    ) => {
      setActiveGrabbedId(null);
      const speed = Math.sqrt(info.velocity.x ** 2 + info.velocity.y ** 2);
      const intensity = Math.min(2.8, Math.max(0.9, speed / 200));

      onSplash(info.point.x, info.point.y, intensity);

      const droppedEl = document.getElementById(`letter-${id}`);
      if (!droppedEl) return;
      const droppedRect = droppedEl.getBoundingClientRect();
      const droppedCenterX = droppedRect.left + droppedRect.width / 2;
      const droppedCenterY = droppedRect.top + droppedRect.height / 2;

      setLetters((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              posX: item.posX + info.offset.x,
              posY: item.posY + info.offset.y,
              wobble: 0
            };
          }
          return item;
        })
      );

      resolveCollisions(id, droppedCenterX, droppedCenterY, intensity);

      setTimeout(() => {
        setLetters((prev) => prev.map((l) => ({ ...l, wobble: 0 })));
      }, 600);
    };

    const handleDuckDrop = (clientX: number, clientY: number, velocity: number) => {
      onSplash(clientX, clientY, velocity);

      const didHit = resolveCollisions('duck', clientX, clientY, velocity * 1.3);

      if (didHit) {
        updateDuckExpression('impact');
        if (duckImpactTimeoutRef.current) clearTimeout(duckImpactTimeoutRef.current);
        duckImpactTimeoutRef.current = setTimeout(() => {
          updateDuckExpression('normal');
        }, 1100);
      } else {
        updateDuckExpression('normal');
      }

      setTimeout(() => {
        setLetters((prev) => prev.map((l) => ({ ...l, wobble: 0 })));
      }, 600);
    };

    const handleDuckSwim = (duckX: number, duckY: number) => {
      if (!activeRef.current) return;

      // ripple rate
      const now = performance.now();
      if (now - lastRippleTimeRef.current > 380) {
        lastRippleTimeRef.current = now;
        onRipple(duckX, duckY, 45);
      }

      let didHitLetter = false;
      const hitLetterPositions: { x: number; y: number }[] = [];

      // letter collision check
      setLetters((prev) => {
        let moved = false;
        const updated = prev.map((letter) => {
          const el = document.getElementById(`letter-${letter.id}`);
          if (!el) return letter;

          const rect = el.getBoundingClientRect();
          const letterCenterX = rect.left + rect.width / 2;
          const letterCenterY = rect.top + rect.height / 2;

          const dx = letterCenterX - duckX;
          const dy = letterCenterY - duckY;
          const dist = Math.sqrt(dx ** 2 + dy ** 2);

          const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : false;
          const hitThreshold = isMobile ? 55 : 105;
          const maxDisplacement = isMobile ? 18 : 45;

          if (dist < hitThreshold && dist > 0) {
            moved = true;
            didHitLetter = true;
            const pushY = dy >= 0 ? (isMobile ? 10 : 22) : (isMobile ? -10 : -22);
            const pushX = dx >= 0 ? (isMobile ? 8 : 14) : (isMobile ? -4 : -6);
            const wobble = dy >= 0 ? 8 : -8;

            hitLetterPositions.push({ x: letterCenterX, y: letterCenterY });

            return {
              ...letter,
              posX: Math.max(-maxDisplacement, Math.min(maxDisplacement, letter.posX + pushX)),
              posY: Math.max(-maxDisplacement, Math.min(maxDisplacement, letter.posY + pushY)),
              wobble
            };
          }

          return letter;
        });

        return moved ? updated : prev;
      });

      if (didHitLetter) {
        // While the duck keeps touching letters, spawn at most one hit ripple per 380ms
        // (was one per letter per 50ms check — dozens of ripples per second).
        if (now - lastHitRippleTimeRef.current > 380) {
          lastHitRippleTimeRef.current = now;
          for (const pos of hitLetterPositions) {
            onRipple(pos.x, pos.y, 55);
          }
        }

        updateDuckExpression('impact');
        if (duckImpactTimeoutRef.current) clearTimeout(duckImpactTimeoutRef.current);
        duckImpactTimeoutRef.current = setTimeout(() => {
          updateDuckExpression('normal');
        }, 900);

        if (returnTimeoutRef.current) clearTimeout(returnTimeoutRef.current);
        returnTimeoutRef.current = setTimeout(() => {
          setLetters((prev) => prev.map((l) => ({ ...l, posX: 0, posY: 0, wobble: 0 })));
        }, 1200);
      }
    };

    useImperativeHandle(ref, () => ({
      handleDuckDrop,
      handleDuckSwim,
      duckExpression
    }));

    const word1 = letters.filter((l) => l.wordIdx === 0);
    const word2 = letters.filter((l) => l.wordIdx === 1);

    const renderLetter = (letter: LetterData) => {
      const isGrabbed = activeGrabbedId === letter.id;
      const phaseDelay = (letter.wordIdx * 7 + letter.letterIdx) * 0.18;

      return (
        <motion.div
          key={letter.id}
          id={`letter-${letter.id}`}
          drag
          dragMomentum={false}
          dragElastic={0}
          onDragStart={() => handleLetterDragStart(letter.id)}
          onDragEnd={(e, info) => handleLetterDragEnd(letter.id, e, info)}
          style={{ touchAction: 'none' }}
          animate={{
            x: letter.posX,
            y: isGrabbed ? letter.posY - 28 : letter.posY,
            rotate: isGrabbed ? (letter.letterIdx % 2 === 0 ? 6 : -6) : letter.wobble,
            scale: isGrabbed ? 1.22 : 1,
            zIndex: isGrabbed ? 60 : 20
          }}
          transition={{
            type: 'spring',
            stiffness: 170,
            damping: 17,
            mass: 0.8
          }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 1.25 }}
          className="relative inline-block cursor-grab active:cursor-grabbing select-none p-1 sm:p-2.5 mx-0.5 sm:mx-1.5 md:mx-2.5 pointer-events-auto"
        >
          <motion.div
            animate={
              isGrabbed
                ? { y: 0, rotate: 0 }
                : {
                  y: [0, -7, 0, 6, 0],
                  rotate: [0, -1.2, 0, 1.2, 0]
                }
            }
            transition={{
              repeat: Infinity,
              duration: 3.8,
              delay: phaseDelay,
              ease: 'easeInOut'
            }}
            className="relative"
          >
            <div className="absolute -bottom-4 left-1 right-1 h-4 bg-[#c4ad82]/40 rounded-full blur-[4px] transform scale-y-50" />
            <div className="absolute -bottom-3 left-2 right-2 h-3 bg-[#0284c7]/50 rounded-full blur-[3px]" />

            <span
              className={`absolute top-1 sm:top-2 left-0.5 ${LETTER_SIZE} font-black text-[#041628] tracking-tight select-none pointer-events-none`}
              aria-hidden="true"
            >
              {letter.char}
            </span>
            <span
              className={`absolute top-0.5 sm:top-1.5 left-0.5 ${LETTER_SIZE} font-black text-[#0369a1] tracking-tight select-none pointer-events-none`}
              aria-hidden="true"
            >
              {letter.char}
            </span>
            <span
              className={`absolute top-0.5 left-0 ${LETTER_SIZE} font-black text-[#0284c7] tracking-tight select-none pointer-events-none`}
              aria-hidden="true"
            >
              {letter.char}
            </span>

            <span className={`relative z-10 block ${LETTER_SIZE} font-black text-white tracking-tight drop-shadow-[0_6px_16px_rgba(2,132,199,0.35)]`}>
              {letter.char}
            </span>
          </motion.div>
        </motion.div>
      );
    };

    return (
      <div className="relative z-20 w-full flex flex-col items-center justify-center">
        <div className="flex flex-col xl:flex-row items-center justify-center gap-y-0.5 xl:gap-y-0 gap-x-3 sm:gap-x-5 xl:gap-x-6 py-1 sm:py-6 max-w-full px-1">
          <div className="flex items-center justify-center">
            {word1.map(renderLetter)}
          </div>
          <div className="flex items-center justify-center">
            {word2.map(renderLetter)}
          </div>
        </div>
      </div>
    );
  }
);

HeroPhysicsStage.displayName = 'HeroPhysicsStage';
