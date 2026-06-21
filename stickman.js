/* Stickman SVG builder — a little hand-drawn "me" with a real face.
   buildStickman(id, opts) -> SVG string. opts.scale unused (CSS sizes it). */
function buildStickman(id, opts){
  opts = opts || {};
  const face = opts.face !== false;
  const f = id; // unique suffix for defs ids
  const floor = opts.floor ? `
    <ellipse cx="100" cy="286" rx="60" ry="9" fill="var(--ink)" opacity="0.10"/>` : '';

  return `
  <svg class="stickman" data-pose="idle" viewBox="0 0 200 300" role="img" aria-label="A hand-drawn stick figure of Yaswanth waving hello" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="rough-${f}" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <clipPath id="face-${f}"><circle cx="100" cy="56" r="45"/></clipPath>
    </defs>

    ${floor}

    <g filter="url(#rough-${f})">
      <!-- legs -->
      <path class="ink limb leg-l" d="M100 198 Q92 230 72 262"/>
      <path class="ink limb leg-r" d="M100 198 Q108 230 128 262"/>
      <!-- torso -->
      <path class="ink" d="M100 116 Q102 158 100 198"/>
      <!-- arms -->
      <path class="ink limb arm-l" d="M100 126 Q92 150 62 176"/>
      <path class="ink limb arm-r" d="M100 126 Q110 150 138 176"/>
      <!-- neck -->
      <path class="ink" d="M100 102 L100 116"/>
    </g>

    <!-- head -->
    <g class="head">
      ${face
        ? `<image href="assets/face.png" x="55" y="11" width="90" height="90" clip-path="url(#face-${f})" preserveAspectRatio="xMidYMid slice"/>`
        : `<circle cx="100" cy="56" r="45" fill="var(--purple-soft)"/>`}
      <circle cx="100" cy="56" r="46.5" fill="none" stroke="var(--ink)" stroke-width="5" filter="url(#rough-${f})"/>
    </g>
  </svg>`;
}

window.buildStickman = buildStickman;
