/**
 * usePresence(open, duration)
 *
 * Keeps a component mounted while its EXIT animation plays.
 * `{isOpen && <Component />}` unmounts instantly, so nothing is left to animate out.
 *
 * Returns
 *   present → render gate. true while open AND while the exit animation runs.
 *   state   → "open" | "closed". Put it on `data-state` so CSS can react to it.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * STEP 1 · Parent: always render, pass the flag down
 * ─────────────────────────────────────────────────────────────────────────────
 *   const isOpen = useSelector((s) => s.something.isOpen); // or useState
 *
 *   <Wrapper isOpen={isOpen}>              // NOT  {isOpen && <Wrapper>...}
 *     <Component isOpen={isOpen} />
 *   </Wrapper>
 *
 * STEP 2 · Component: call the hook, then gate the render
 *
 *   function Component({ isOpen }) {
 *     const { present, state } = usePresence(isOpen, 300); // ms, same as CSS duration
 *     if (!present) return null;                           // every hook goes ABOVE this line
 *     return <div data-state={state} className="...">...</div>;
 *   }
 *
 * STEP 3 · Tailwind v4: style the 3 phases
 *
 *   rest  (open)   plain classes          opacity-100 translate-y-0
 *   enter (from)   starting:              starting:opacity-0 starting:translate-y-10
 *   exit  (to)     data-[state=closed]:   data-[state=closed]:opacity-0 data-[state=closed]:translate-y-10
 *
 *   className="opacity-100 translate-y-0
 *              starting:opacity-0 starting:translate-y-10
 *              data-[state=closed]:opacity-0 data-[state=closed]:translate-y-10
 *              transition-all duration-300"        <- same ms as the hook
 *
 *   `starting:` plays once, on the frame the element is inserted.
 *
 * STEP 4 · Wrapper + child (backdrop + panel): both use the hook
 *
 *   Wrapper:   usePresence(isOpen, 600)   // outer lives longer or equal
 *   Component: usePresence(isOpen, 300)
 *   If the outer one is shorter it unmounts first and cuts the inner exit mid-animation.
 *
 * STEP 5 (optional) · Close on backdrop click, not on its children
 *
 *   <div data-state={state} onClick={(e) => {
 *     if (e.target === e.currentTarget) close();
 *   }}>
 *
 * STEP 6 (optional) · Content depends on a store value that resets on close
 *   (e.g. type "a" | "b" → null). Keep the last real value while it animates out:
 *
 *   const [kept, setKept] = useState(value);
 *   if (isOpen && value !== kept) setKept(value);   // render `kept`, never `value`
 *                                                   // place above `if (!present) return null`
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * RULES
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Hook duration ≥ CSS duration, ideally equal.
 *      Shorter cuts the animation. Longer leaves an invisible ghost that still catches clicks.
 *   2. Hooks always go above the early return.
 *   3. Every variant needs its own data-[state=closed]: styles, or it won't animate out.
 *   4. Unmounting resets children's local state (useState) on every open.
 *   5. Re-opening mid-exit is safe: the timer is cancelled and the element animates back.
 *   6. Needs Tailwind v4 (`starting:`) and a browser with @starting-style support.
 */

import { useEffect, useState } from "react";

export default function usePresence(open, duration = 200) {
  // Stays true after `open` flips to false, until the exit timer finishes
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true); // re-arm, so the next close has something to delay
      return;
    }
    const id = setTimeout(() => setMounted(false), duration); // unmount after exit
    return () => clearTimeout(id); // re-opened mid-exit → cancel
  }, [open, duration]);

  return {
    // `open ||` makes the element render in the same pass it opens
    present: open || mounted,
    state: open ? "open" : "closed",
  };
}
