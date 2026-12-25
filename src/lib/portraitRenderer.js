// Draws the portrait on a canvas as dots, code or lines. Loaded only when a style is first shown.
import { PORTRAIT_MAP, PORTRAIT_SIZE } from '../data/portraitMap.js';

const LEVELS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const CODE = 'const app=express();app.use(json());router.post("/login",verifyOtp,async(req,res)=>{await rotate(token)});db.users.find({role});return<App/>;';
const CODE_INKS = ['#33312E', '#6B665E', '#B5694A', '#A89C8B', '#BDB1A0'];
const DOT_INKS = ['#fff', '#CC8767', '#3B3834'];
const UNITS = 100; // the drawing is 100 x 100 units, whatever its size in pixels
const FRAME_MS = 32;
const CHANGE_MS = 1300;

const light = Float32Array.from(PORTRAIT_MAP, (char) => (char === '.' ? -1 : LEVELS.indexOf(char) / 61));
const scale = PORTRAIT_SIZE / UNITS;
const lightAt = (x, y) => light[Math.min(PORTRAIT_SIZE - 1, (y * scale) | 0) * PORTRAIT_SIZE + Math.min(PORTRAIT_SIZE - 1, (x * scale) | 0)];
const clamp = (value) => Math.max(0, Math.min(1, value));

export function createPortrait(canvas, { mode, ink, calm }) {
  const context = canvas.getContext('2d');
  const pointer = { x: -99, y: -99 };
  let current = mode;
  let previous = null;
  let changedAt = performance.now();
  let lastFrame = 0;
  let frame = 0;
  let visible = false;

  // Marks appear and leave in a wave, from the bottom up.
  const grow = (x, y, progress, leaving) => {
    const delay = (1 - y / UNITS) * 0.55 + (((x * 7 + y * 13) % 17) / 17) * 0.12;
    return clamp(progress * 1.67 - (leaving ? 0.67 - delay : delay));
  };
  // Marks step aside for the mouse.
  const push = (x, y) => {
    const dx = x - pointer.x;
    const dy = y - pointer.y;
    const squared = dx * dx + dy * dy;
    if (squared > 196) return [x, y];
    const distance = Math.sqrt(squared) || 1;
    const force = (14 - distance) * 0.42;
    return [x + (dx / distance) * force, y + (dy / distance) * force];
  };

  const styles = {
    dots(seconds, unit, progress, leaving) {
      DOT_INKS.forEach((color, pass) => {
        context.fillStyle = color;
        context.beginPath();
        for (let row = 0, y = 0.7; y < UNITS; y += 1.22, row += 1) {
          for (let x = (row % 2) * 0.7 + 0.35; x < UNITS; x += 1.4) {
            const level = lightAt(x, y);
            if (level < 0 || (level < 0.4 ? 2 : level < 0.74 ? 1 : 0) !== pass) continue;
            const amount = grow(x, y, progress, leaving);
            if (!amount) continue;
            const base = pass === 2 ? 0.42 + (0.4 - level) * 0.85 : pass === 1 ? 0.34 + (0.74 - level) * 1.05 : 0.3 + (level - 0.74) * 1.1;
            const radius = base * amount * (1 + 0.13 * Math.sin(seconds * 2 + x * 0.16 + y * 0.1));
            const [px, py] = push(x, y);
            context.moveTo((px + radius) * unit, py * unit);
            context.arc(px * unit, py * unit, radius * unit, 0, 6.3);
          }
        }
        context.fill();
      });
    },
    code(seconds, unit, progress, leaving) {
      context.font = `700 ${2.15 * unit}px ui-monospace, Menlo, Consolas, monospace`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      const shift = Math.floor(seconds * 3);
      CODE_INKS.forEach((color, band) => {
        context.fillStyle = color;
        for (let row = 0, y = 1; y < UNITS; y += 2, row += 1) {
          for (let column = 0, x = 0.7; x < UNITS; x += 1.4, column += 1) {
            const level = lightAt(x, y);
            if (level < 0 || Math.min(4, (level * 5) | 0) !== band || grow(x, y, progress, leaving) < 0.5) continue;
            const [px, py] = push(x, y);
            const index = column + row * 31 + shift * (row % 2 ? 1 : -1);
            context.fillText(CODE[((index % CODE.length) + CODE.length) % CODE.length], px * unit, py * unit);
          }
        }
      });
    },
    lines(seconds, unit, progress, leaving) {
      context.fillStyle = ink;
      context.beginPath();
      for (let y = 0.9; y < UNITS; y += 1.5) {
        let top = [];
        let bottom = [];
        const close = () => {
          if (top.length > 1) {
            [...top, ...bottom.reverse()].forEach(([px, py], index) => (index ? context.lineTo(px * unit, py * unit) : context.moveTo(px * unit, py * unit)));
            context.closePath();
          }
          top = [];
          bottom = [];
        };
        for (let x = 0; x < UNITS; x += 0.75) {
          const level = lightAt(x, y);
          const amount = level < 0 ? 0 : grow(x, y, progress, leaving);
          if (!amount) {
            close();
            continue;
          }
          const half = (0.09 + (1 - level) * 0.6) * amount;
          const [px, py] = push(x, y + Math.sin(x * 0.16 + seconds * 1.8 + y * 0.22) * 0.3);
          top.push([px, py - half]);
          bottom.push([px, py + half]);
        }
        close();
      }
      context.fill();
    },
  };

  const draw = (now) => {
    const unit = canvas.width / UNITS;
    const progress = calm ? 1 : clamp((now - changedAt) / CHANGE_MS);
    if (progress === 1) previous = null;
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (previous) styles[previous]?.(now / 1000, unit, 1 - progress, true);
    styles[current]?.(now / 1000, unit, progress, false);
  };
  const tick = (now) => {
    frame = 0;
    if (now - lastFrame >= FRAME_MS) {
      lastFrame = now;
      draw(now);
    }
    const moving = !calm && visible && !document.hidden && (styles[current] || previous);
    if (moving) frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    lastFrame = 0;
    frame ||= requestAnimationFrame(tick);
  };

  const resize = new ResizeObserver(() => {
    canvas.width = canvas.height = Math.max(1, Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1)));
    wake();
  });
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  const host = canvas.parentElement;
  const move = (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - box.x) / box.width) * UNITS;
    pointer.y = ((event.clientY - box.y) / box.height) * UNITS;
  };
  const leave = () => {
    pointer.x = -99;
  };
  resize.observe(canvas);
  watch.observe(canvas);
  document.addEventListener('visibilitychange', wake);
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
  }

  return {
    setMode(next) {
      if (next === current) return;
      previous = current;
      current = next;
      changedAt = performance.now();
      wake();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      document.removeEventListener('visibilitychange', wake);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    },
  };
}
