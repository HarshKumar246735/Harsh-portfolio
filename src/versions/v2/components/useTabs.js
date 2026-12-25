import { useEffect, useId, useRef, useState } from "react";

/* The behavior of a tab list: arrow keys move, and only the active tab is in
   the tab order. On small screens the list scrolls to keep it visible. */
export default function useTabs(count, first = 0) {
  const [active, setActive] = useState(first);
  const id = useId();
  const list = useRef(null);

  useEffect(() => {
    const { offsetLeft, offsetWidth } = list.current.children[active];
    const { clientWidth } = list.current;
    list.current.scrollLeft = offsetLeft - (clientWidth - offsetWidth) / 2;
  }, [active]);

  const onKeyDown = (event) => {
    const moves = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + count) % count;
    setActive(next);
    event.currentTarget.children[next].focus();
  };

  return {
    active,
    setActive,
    list: { ref: list, role: "tablist", onKeyDown },
    tab: (index) => ({
      role: "tab",
      type: "button",
      id: `${id}-tab-${index}`,
      "aria-selected": index === active,
      "aria-controls": `${id}-panel`,
      tabIndex: index === active ? 0 : -1,
      onClick: () => setActive(index),
    }),
    panel: { role: "tabpanel", id: `${id}-panel`, "aria-labelledby": `${id}-tab-${active}` },
  };
}
