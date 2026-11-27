import { useEffect, useRef, useState } from "react";

const HIDE_SCROLLBAR_AFTER_SECONDS = 3;

function useScrollbar() {
  const ref = useRef(null);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const scrollContainer = ref.current;
    if (!scrollContainer) return;

    let idleTimer;
    let lastActivity = 0;
    let isIdle = false;

    function hideScrollbarWhenIdle() {
      const remaining =
        HIDE_SCROLLBAR_AFTER_SECONDS * 1000 -
        (performance.now() - lastActivity);

      if (remaining > 0) {
        idleTimer = window.setTimeout(hideScrollbarWhenIdle, remaining);
        return;
      }

      idleTimer = undefined;
      isIdle = true;
      setIdle(true);
    }

    function showScrollbar(event) {
      if (event.type === "pointermove" && event.pointerType !== "mouse") return;

      lastActivity = performance.now();

      if (isIdle) {
        isIdle = false;
        setIdle(false);
      }

      if (idleTimer === undefined) {
        idleTimer = window.setTimeout(
          hideScrollbarWhenIdle,
          HIDE_SCROLLBAR_AFTER_SECONDS * 1000,
        );
      }
    }

    scrollContainer.addEventListener("scroll", showScrollbar, {
      passive: true,
    });
    scrollContainer.addEventListener("pointermove", showScrollbar, {
      passive: true,
    });
    scrollContainer.addEventListener("pointerdown", showScrollbar, {
      passive: true,
    });
    showScrollbar({ type: "initial" });

    return () => {
      window.clearTimeout(idleTimer);
      scrollContainer.removeEventListener("scroll", showScrollbar);
      scrollContainer.removeEventListener("pointermove", showScrollbar);
      scrollContainer.removeEventListener("pointerdown", showScrollbar);
    };
  }, []);

  return {
    ref,
    ...(idle ? { "data-scrollbar-idle": "" } : {}),
  };
}

export default useScrollbar;
