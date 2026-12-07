import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LAYER_OPACITY, PARTICLES, PETAL_SETS, SPEEDS, THEMES } from './petals.mjs';

const OUTPUT_DIR = join(process.cwd(), 'assets');
const WIDTH = 190;
const HEIGHT = 420;

const fmt = (n) => Number(n.toFixed(2));

function renderSvg({ petalKey, speedKey, themeKey }) {
  const petalSet = PETAL_SETS[petalKey];
  const speed = SPEEDS[speedKey];
  const theme = THEMES[themeKey];

  const rules = PARTICLES.map((p, i) => {
    const dur = fmt(p.dur * speed);
    const del = fmt(p.del * speed);
    const sdur = fmt(p.sdur * speed);
    const sdel = fmt(p.sdel * speed);
    const swayName = p.sway === 'a' ? 'swayA' : 'swayB';
    return `.f${i}{animation:fall ${dur}s linear ${del}s infinite}.s${i}{animation:${swayName} ${sdur}s ease-in-out ${sdel}s infinite}`;
  }).join('');

  const renderLayer = (layerIdx) => {
    const items = PARTICLES.map((p, i) => ({ ...p, i }))
      .filter((p) => p.layer === layerIdx)
      .map(
        (p) =>
          `<g transform="translate(${p.x},${p.y})"><g class="f${p.i}"><g class="s${p.i}"><use href="#${p.shape}" transform="scale(${p.scale})"/></g></g></g>`
      )
      .join('');
    return `<g opacity="${LAYER_OPACITY[layerIdx]}">${items}</g>`;
  };

  const branchDur = fmt(9 * speed);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" fill="none">
<style>
@keyframes fall{0%{transform:translateY(-24px);opacity:0}8%{opacity:1}86%{opacity:1}100%{transform:translateY(${HEIGHT + 24}px);opacity:0}}
@keyframes swayA{0%{transform:translateX(0) rotate(-14deg) scaleX(1)}25%{transform:translateX(-18px) rotate(22deg) scaleX(0.55)}50%{transform:translateX(-6px) rotate(48deg) scaleX(0.92)}75%{transform:translateX(-22px) rotate(12deg) scaleX(0.45)}100%{transform:translateX(0) rotate(-14deg) scaleX(1)}}
@keyframes swayB{0%{transform:translateX(0) rotate(18deg) scaleX(0.85)}30%{transform:translateX(12px) rotate(-20deg) scaleX(0.42)}60%{transform:translateX(-12px) rotate(-46deg) scaleX(0.95)}85%{transform:translateX(8px) rotate(-8deg) scaleX(0.58)}100%{transform:translateX(0) rotate(18deg) scaleX(0.85)}}
@keyframes branch{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-1.1deg)}}
.br{transform-origin:190px 24px;animation:branch ${branchDur}s ease-in-out infinite}
${rules}
</style>
<defs>${petalSet.gradients.replace(/\s+/g, ' ').trim()}${petalSet.shapes.replace(/\s+/g, ' ').trim()}</defs>
${renderLayer(0)}
<g class="br">
<path d="M196,16 C162,28 138,26 108,40 C82,51 58,48 30,64 C58,53 84,55 110,45 C140,33 164,36 196,26 Z" fill="${theme.branch}" opacity="${theme.branchOpacity}"/>
<path d="M140,33 C126,52 118,66 100,78 C116,69 129,56 145,35 Z" fill="${theme.branch}" opacity="${theme.twigOpacity}"/>
<path d="M92,45 C80,34 69,28 54,24 C67,31 77,37 87,47 Z" fill="${theme.branch}" opacity="${theme.twigOpacity}"/>
${petalSet.branchFlowers.replace(/\s+/g, ' ').trim()}
</g>
${renderLayer(1)}
${renderLayer(2)}
</svg>
`;
}

mkdirSync(OUTPUT_DIR, { recursive: true });

for (const petalKey of Object.keys(PETAL_SETS)) {
  for (const speedKey of Object.keys(SPEEDS)) {
    for (const themeKey of Object.keys(THEMES)) {
      const filename = `${petalKey}-${speedKey}-${themeKey}.svg`;
      const svg = renderSvg({ petalKey, speedKey, themeKey });
      writeFileSync(join(OUTPUT_DIR, filename), svg, 'utf8');
    }
  }
}
