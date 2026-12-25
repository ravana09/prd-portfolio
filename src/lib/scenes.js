// Animated SVG drawings. Loaded only when a drawing is about to scroll into view.
// The strings are fixed (no user input), so it is safe to inject them as HTML.
const I = '#FFFDFA',
  K = '#45413C',
  T = '#CC8767',
  S = '#E3DACC',
  G = '#AEB8A2';
const svg = (label, body) => `<svg class="scene" viewBox="0 0 600 520" role="img" aria-label="${label}">${body}</svg>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const tx = (x, y, t, c = K, s = 22, a = 'middle') => `<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="${a}">${t}</text>`;

export const scenes = {
  booking: () => {
    const P = [
      ['Provider 1', 95, 84],
      ['Provider 2', 300, 56],
      ['Provider 3', 505, 84],
      ['Provider 4', 95, 428],
      ['Provider 5', 300, 464],
      ['Own inventory', 492, 428],
    ];
    return svg(
      'Six booking sources feeding one platform',
      P.map(([n, x, y], i) => {
        const top = y < 260,
          y1 = y,
          hx = 300 + (x - 300) * 0.3,
          hy = top ? 196 : 324,
          d = `M${x} ${y1}C${x} ${top ? 170 : 350},${hx} ${top ? 130 : 390},${hx} ${hy}`;
        return `<path d="${d}" fill="none" stroke="${K}" stroke-opacity=".4" stroke-width="2"/><path class="flow" d="${d}" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round" style="animation-delay:${-i * 0.43}s"/>`;
      }).join('') +
        P.map(([n, x, y], i) => {
          const w = n.length * 12 + 30;
          return `<g class="bob" style="animation-delay:${-i * 0.7}s;animation-duration:5s"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="48" fill="${I}"/>${tx(x, y + 7, n, K, 21)}</g>`;
        }).join('') +
        `<rect x="190" y="196" width="220" height="128" fill="${K}"/><text x="300" y="254" fill="${I}" font-size="30" text-anchor="middle" style="font-family:var(--serif);font-weight:400">One platform</text>${tx(300, 290, 'Stripe payments', S, 19)}`,
    );
  },

  erp: () => {
    const row = (n, y, h, num, lab, c) => {
      const w = 520 / n;
      return (
        `<text x="40" y="${y - 14}" fill="${K}" font-size="46" style="font-family:var(--serif);font-weight:400">${num}</text>${tx(num.length * 23 + 54, y - 16, lab, K, 20, 'start')}` +
        range(
          n,
          (i) =>
            `<rect class="press" x="${(40 + i * w).toFixed(2)}" y="${y}" width="${(w * 0.76).toFixed(2)}" height="${h}" fill="${c}" style="animation-delay:${((i / n) * 2.8 - 2.8).toFixed(2)}s"/>`,
        )
      );
    };
    return svg(
      '39 modules, 46 database tables and 195 API endpoints',
      row(39, 84, 78, '39', 'backend modules', T) + row(46, 246, 78, '46', 'database tables', '#A9B39D') + row(195, 408, 78, '195', 'API endpoints', K),
    );
  },

  services: () => {
    const road = 'M120 130H450Q510 130 510 190V340Q510 400 450 400H150Q90 400 90 340V190Q90 130 150 130Z',
      car = `<g><rect x="-31" y="-13" width="62" height="20" rx="5" fill="${T}"/><path d="M-16 -13L-9 -27H11L20 -13Z" fill="${I}"/><circle cx="-17" cy="8" r="7.5" fill="${K}"/><circle cx="17" cy="8" r="7.5" fill="${K}"/><animateMotion dur="11s" repeatCount="indefinite" rotate="auto" path="${road}"/></g>`;
    const stop = (x, y, t, w) => `<rect x="${x - w / 2}" y="${y - 23}" width="${w}" height="46" fill="${I}"/>${tx(x, y + 7, t, K, 20)}`;
    return svg(
      'A car circles three services: vehicle rental, car wash and licence services, with Razorpay payments at the centre',
      `<path d="${road}" fill="none" stroke="${K}" stroke-width="50"/><path d="${road}" fill="none" stroke="${I}" stroke-width="3" stroke-dasharray="16 16"/>${car}` +
        stop(300, 66, 'Vehicle rental', 172) +
        stop(300, 464, 'Licence services', 190) +
        `<g class="bob">${stop(300, 232, 'Car wash', 126)}</g>` +
        `<rect x="206" y="288" width="188" height="50" fill="${K}"/>${tx(300, 320, 'Razorpay payments', I, 18)}`,
    );
  },

  gaming: () => {
    return svg(
      'Three layers built together: MongoDB schemas, REST APIs and the React admin panel',
      `<g stroke="${K}" stroke-width="2" stroke-dasharray="5 7"><path d="M80 130V400M520 130V400"/></g>` +
        `<g class="bob" style="animation-delay:-2s"><path d="M300 314L520 400L300 486L80 400Z" fill="${K}"/>${tx(300, 440, 'MongoDB schemas', I, 21)}</g><g class="bob" style="animation-delay:-1s"><path d="M300 184L520 270L300 356L80 270Z" fill="${G}"/>${tx(300, 312, 'REST APIs', K, 22)}</g><g class="bob"><path d="M300 34L520 120L300 206L80 120Z" fill="${I}"/>` +
        range(20, (i) => {
          const a = i % 5,
            b = Math.floor(i / 5),
            u = (a - 2) * 0.25,
            v = (b - 2) * 0.29,
            x = 300 + (u - v) * 150,
            y = 102 + (u + v) * 58;
          return `<path class="blink" style="animation-delay:${-((i * 7) % 20) * 0.21}s" d="M${x} ${y - 9}L${x + 22} ${y}L${x} ${y + 9}L${x - 22} ${y}Z" fill="${i % 3 ? S : T}"/>`;
        }) +
        `${tx(300, 184, 'Admin panel', K, 20)}</g>`,
    );
  },

  fitness: () => {
    const w = (o, a) => `<path class="tide" style="animation-duration:${a}s" fill="${o}" d="M0 0Q75 -26 150 0T300 0T450 0T600 0T750 0T900 0V420H0Z"/>`;
    return svg(
      'A glass filling with water while reminders appear',
      `<defs><clipPath id="glass"><path d="M150 90H390L362 470Q360 486 344 486H196Q180 486 178 470Z"/></clipPath></defs><path d="M150 90H390L362 470Q360 486 344 486H196Q180 486 178 470Z" fill="${I}"/><g clip-path="url(#glass)"><g class="fillup"><g transform="translate(0 236)">${w(S, 7)}</g><g transform="translate(-60 256)">${w(T, 4.6)}</g></g></g>` +
        range(4, (i) => `<path d="M${362 + i * -5} ${170 + i * 70}h-34" stroke="${K}" stroke-width="3"/>`) +
        `<g class="ping"><rect x="350" y="60" width="222" height="62" fill="${K}"/><path d="M366 122v20l20-20z" fill="${K}"/>${tx(461, 98, 'Time to drink water', I, 20)}</g><g class="ping" style="animation-delay:-3s"><rect x="396" y="300" width="180" height="62" fill="${I}"/><path d="M412 362v20l20-20z" fill="${I}"/>${tx(486, 338, 'Intake saved', K, 20)}</g>`,
    );
  },

  site: () => {
    const b = (x, y, w, h, c, d) => `<rect class="build" x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" style="animation-delay:${d}s"/>`;
    return svg(
      'A simple web page layout drawing itself, block by block',
      `<rect x="50" y="70" width="430" height="330" fill="${I}"/><rect class="sketch" pathLength="1" x="50" y="70" width="430" height="330" fill="none" stroke="${K}" stroke-width="5"/>` +
        b(74, 94, 60, 14, K, 0) +
        b(330, 94, 126, 14, S, 0.1) +
        b(74, 142, 200, 30, K, 0.2) +
        b(74, 184, 160, 30, K, 0.3) +
        b(74, 236, 110, 36, T, 0.45) +
        b(300, 136, 156, 136, G, 0.4) +
        b(74, 300, 118, 76, S, 0.55) +
        b(206, 300, 118, 76, S, 0.65) +
        b(338, 300, 118, 76, S, 0.75) +
        `<g class="bob"><rect x="410" y="230" width="140" height="240" rx="14" fill="${K}"/><rect x="420" y="246" width="120" height="208" fill="${I}"/>${b(434, 262, 92, 70, G, 0.6)}${b(434, 346, 92, 14, K, 0.7)}${b(434, 368, 64, 14, K, 0.8)}${b(434, 400, 92, 34, T, 0.9)}</g>`,
    );
  },
};

export const serviceArt = {
  api: '<svg viewBox="0 0 480 280" aria-hidden="true"><text x="30" y="190" font-size="170" fill="#CC8767" font-weight="700">{</text><text x="380" y="190" font-size="170" fill="#CC8767" font-weight="700">}</text><g class="go" style="animation-delay:0s;--d:130px"><rect x="112" y="52" width="104" height="44" fill="#F5F1E9"/><text x="164" y="81" text-anchor="middle" font-size="22" font-weight="700" fill="#45413C">GET</text></g><g class="go" style="animation-delay:0.7s;--d:130px"><rect x="112" y="114" width="104" height="44" fill="#E3DACC"/><text x="164" y="143" text-anchor="middle" font-size="22" font-weight="700" fill="#45413C">POST</text></g><g class="go" style="animation-delay:1.4s;--d:130px"><rect x="112" y="176" width="104" height="44" fill="#AEB8A2"/><text x="164" y="205" text-anchor="middle" font-size="22" font-weight="700" fill="#45413C">PUT</text></g></svg>',
  react:
    '<svg viewBox="0 0 480 280" aria-hidden="true"><rect x="40" y="36" width="380" height="226" fill="#fff" stroke="#45413C" stroke-width="4"/><rect class="build" x="60" y="58" width="70" height="184" fill="#45413C" style="animation-delay:0s"/><rect class="build" x="150" y="58" width="250" height="30" fill="#E3DACC" style="animation-delay:0.16s"/><rect class="build" x="150" y="104" width="118" height="64" fill="#CC8767" style="animation-delay:0.32s"/><rect class="build" x="282" y="104" width="118" height="64" fill="#AEB8A2" style="animation-delay:0.48s"/><rect class="build" x="150" y="184" width="250" height="58" fill="#E3DACC" style="animation-delay:0.64s"/></svg>',
  login:
    '<svg viewBox="0 0 480 280" aria-hidden="true"><rect x="44" y="84" width="82" height="108" fill="#F5F1E9"/><g class="key" style="animation-delay:0s"><text x="85" y="160" text-anchor="middle" font-size="62" font-weight="700" fill="#45413C">4</text></g><rect x="142" y="84" width="82" height="108" fill="#F5F1E9"/><g class="key" style="animation-delay:0.45s"><text x="183" y="160" text-anchor="middle" font-size="62" font-weight="700" fill="#45413C">0</text></g><rect x="240" y="84" width="82" height="108" fill="#F5F1E9"/><g class="key" style="animation-delay:0.9s"><text x="281" y="160" text-anchor="middle" font-size="62" font-weight="700" fill="#45413C">7</text></g><rect x="338" y="84" width="82" height="108" fill="#F5F1E9"/><g class="key" style="animation-delay:1.35s"><text x="379" y="160" text-anchor="middle" font-size="62" font-weight="700" fill="#45413C">2</text></g><g class="key" style="animation-delay:2s"><circle cx="418" cy="74" r="34" fill="#45413C"/><path d="M402 74l12 12 21-24" fill="none" stroke="#F5F1E9" stroke-width="7"/></g></svg>',
  payments:
    '<svg viewBox="0 0 480 280" aria-hidden="true"><rect x="250" y="36" width="150" height="226" fill="#45413C"/><rect x="270" y="58" width="110" height="60" fill="#F5F1E9"/><g class="key" style="animation-delay:1.9s"><text x="325" y="98" text-anchor="middle" font-size="27" font-weight="700" fill="#45413C">Paid</text></g><rect x="272" y="140" width="30" height="28" fill="#5a5751"/><rect x="309" y="140" width="30" height="28" fill="#5a5751"/><rect x="346" y="140" width="30" height="28" fill="#5a5751"/><rect x="272" y="180" width="30" height="28" fill="#5a5751"/><rect x="309" y="180" width="30" height="28" fill="#5a5751"/><rect x="346" y="180" width="30" height="28" fill="#5a5751"/><g class="swipe"><rect x="60" y="112" width="180" height="112" rx="8" fill="#CC8767"/><rect x="60" y="134" width="180" height="20" fill="#45413C"/><rect x="78" y="182" width="70" height="12" fill="#F5F1E9"/></g></svg>',
};
