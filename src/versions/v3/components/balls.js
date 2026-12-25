/* Drops round elements into a box, where they pile up, get pushed around by the
   mouse and can be picked up. Positions are corrected directly and speeds follow
   from that, which keeps a pile calm. Runs only while something moves and the
   box is on screen. Returns a function that puts everything back. */

const STEP = 1 / 120; /* seconds */
const GRAVITY = 2300; /* px per second, per second */
const DRAG = 0.996; /* speed that is left after a step */
const SLIDE = 0.985; /* the same, for sideways speed on the floor */
const BOUNCE = 0.28;
const FASTEST = 2400; /* px per second */
const PASSES = 5; /* rounds of correcting overlaps in a step */
const HAND = 34; /* px around the mouse that push */
const SWIPE = 500; /* px per second: only a faster mouse pushes, a slow one can pick up */
const TIRE = 0.94; /* part of a push that is left after a step */
const CALM = 7; /* px per second */

const limit = (value, most) => Math.max(-most, Math.min(most, value));

export default function dropBalls(box, elements) {
  let width = 0;
  let height = 0;
  let started = false;
  let visible = false;
  let frame = 0;
  let last = 0;
  let rest = 0;
  let quiet = 0;
  let held = null;
  const hand = { x: 0, y: 0, time: 0, near: false, force: 0 };

  const balls = elements.map((element) => ({ element, x: 0, y: 0, vx: 0, vy: 0, r: 0 }));

  const measure = () => {
    width = box.clientWidth;
    height = box.clientHeight;
    balls.forEach((ball) => {
      ball.r = ball.element.offsetWidth / 2;
    });
  };

  const draw = () =>
    balls.forEach(({ element, x, y, r }) => {
      element.style.transform = `translate(${(x - r).toFixed(2)}px, ${(y - r).toFixed(2)}px)`;
    });

  /* Two balls share the correction, a heavier one moves less. */
  const separate = (a, b) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const reach = a.r + b.r;
    const square = dx * dx + dy * dy;
    if (square >= reach * reach || !square) return;
    const distance = Math.sqrt(square);
    const push = (reach - distance) / distance;
    const share = a === held ? 0 : b === held ? 1 : (b.r * b.r) / (a.r * a.r + b.r * b.r);
    a.x -= dx * push * share;
    a.y -= dy * push * share;
    b.x += dx * push * (1 - share);
    b.y += dy * push * (1 - share);
  };

  const pushAway = (ball) => {
    const dx = ball.x - hand.x;
    const dy = ball.y - hand.y;
    const reach = ball.r + HAND;
    const distance = Math.hypot(dx, dy);
    if (distance >= reach || !distance) return;
    /* Not all at once, or the ball would shoot off. */
    const push = ((reach - distance) / distance) * 0.35 * hand.force;
    ball.x += dx * push;
    ball.y += dy * push;
  };

  const step = () => {
    balls.forEach((ball) => {
      ball.oldX = ball.x;
      ball.oldY = ball.y;
      if (ball === held) {
        ball.x += (hand.x - ball.x) * 0.25;
        ball.y += (hand.y - ball.y) * 0.25;
        return;
      }
      ball.vy += GRAVITY * STEP;
      ball.fall = ball.vy;
      ball.x += ball.vx * STEP;
      ball.y += ball.vy * STEP;
    });

    for (let pass = 0; pass < PASSES; pass++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) separate(balls[i], balls[j]);
      }
      balls.forEach((ball) => {
        if (hand.near && !held && hand.force > 0.02) pushAway(ball);
        ball.x = Math.max(ball.r, Math.min(width - ball.r, ball.x));
        ball.y = Math.min(height - ball.r, ball.y);
      });
    }

    let fastest = 0;
    balls.forEach((ball) => {
      const grounded = ball.y >= height - ball.r - 0.5;
      ball.vx = limit((ball.x - ball.oldX) / STEP, FASTEST) * DRAG * (grounded ? SLIDE : 1);
      ball.vy = limit((ball.y - ball.oldY) / STEP, FASTEST) * DRAG;
      if (grounded && ball.fall > 260) ball.vy = -ball.fall * BOUNCE;
      fastest = Math.max(fastest, Math.abs(ball.vx), Math.abs(ball.vy));
    });
    quiet = fastest < CALM ? quiet + STEP : 0;
    hand.force *= TIRE;
  };

  const run = (time) => {
    rest += Math.min(0.05, (time - last) / 1000);
    last = time;
    while (rest >= STEP) {
      step();
      rest -= STEP;
    }
    draw();
    frame = visible && (held || quiet < 0.6) ? requestAnimationFrame(run) : 0;
  };

  const wake = () => {
    quiet = 0;
    if (frame || !started || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(run);
  };

  /* All of them start above the box, in rows. */
  const start = () => {
    started = true;
    measure();
    const size = Math.max(...balls.map(({ r }) => r)) * 2.1;
    const columns = Math.max(1, Math.floor(width / size));
    balls.forEach((ball, index) => {
      const row = Math.floor(index / columns);
      const shift = row % 2 ? 0.35 : 0;
      ball.x = Math.min(width - ball.r, ((index % columns) + 0.5 + shift) * (width / columns));
      ball.y = -size * (row * 1.5 + 0.8) - (index % 3) * size * 0.35;
      ball.vx = ((index * 37) % 11) * 12 - 60;
      ball.vy = 0;
    });
    draw();
    box.dataset.dropped = "";
  };

  const follow = (event) => {
    const { left, top } = box.getBoundingClientRect();
    hand.x = event.clientX - left;
    hand.y = event.clientY - top;
  };
  const onMove = (event) => {
    if (event.pointerType === "touch" && !held) return;
    const { x, y, time, near } = hand;
    follow(event);
    hand.time = event.timeStamp;
    hand.near = event.pointerType !== "touch";
    if (near) {
      const speed = (Math.hypot(hand.x - x, hand.y - y) * 1000) / Math.max(1, hand.time - time);
      hand.force = Math.max(hand.force, Math.min(1, (speed - SWIPE) / SWIPE));
    }
    wake();
  };
  const onLeave = () => {
    hand.near = false;
  };
  const onDown = (event) => {
    const element = event.target.closest("[data-ball]");
    const ball = balls.find((item) => item.element === element);
    if (!ball || event.button) return;
    event.preventDefault();
    follow(event);
    held = ball;
    element.dataset.held = "";
    box.setPointerCapture(event.pointerId);
    wake();
  };
  const onUp = (event) => {
    if (!held) return;
    /* A tap makes the ball jump, since a finger cannot push it. */
    if (event.type === "pointerup" && event.pointerType === "touch") held.vy -= 900;
    delete held.element.dataset.held;
    held = null;
    wake();
  };

  const watcher = new IntersectionObserver(
    ([{ intersectionRatio }]) => {
      visible = intersectionRatio > 0;
      if (!started && intersectionRatio > 0.55) start();
      wake();
    },
    { threshold: [0, 0.56] }
  );
  watcher.observe(box);
  const resizer = new ResizeObserver(() => {
    if (!started) return;
    measure();
    wake();
  });
  resizer.observe(box);

  const events = {
    pointermove: onMove,
    pointerleave: onLeave,
    pointerdown: onDown,
    pointerup: onUp,
    pointercancel: onUp,
  };
  Object.entries(events).forEach(([name, handler]) => box.addEventListener(name, handler));

  return () => {
    cancelAnimationFrame(frame);
    watcher.disconnect();
    resizer.disconnect();
    Object.entries(events).forEach(([name, handler]) => box.removeEventListener(name, handler));
    delete box.dataset.dropped;
    balls.forEach(({ element }) => {
      element.style.transform = "";
      delete element.dataset.held;
    });
  };
}
