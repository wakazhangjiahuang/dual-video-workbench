(function(root){const modules={"templates/index":(require,exports)=>{
const { DEFAULT_EASING }=require("lib/easing");
const { carousel, carouselVariants, carouselRefVariants }=require("templates/carousel");
const { wheelVariants }=require("templates/wheel");
const { wheelEllipseVariants }=require("templates/wheelEllipse");
const { arcVariants }=require("templates/arc");
const { orbitVariants }=require("templates/orbit");
const { orbit3dVariants }=require("templates/orbit3d");
const { spinVariants }=require("templates/spin");
const { revolveVariants }=require("templates/revolve");
const { stackVariants }=require("templates/stack");
const { storiesVariants }=require("templates/stories");
const { flickerVariants, flickerRefVariants }=require("templates/flicker");
const { fieldVariants }=require("templates/field");
const { wipeVariants }=require("templates/wipe");
const { wipeRevealVariants }=require("templates/wipeReveal");
const { globeVariants }=require("templates/globe");
const { globeRefVariants }=require("templates/globeRef");
const { coilVariants }=require("templates/spiralRef");
const { ringRefVariants, carousel3dRefVariants }=require("templates/ring3dRef");
const { spiralVariants }=require("templates/spiral");
const { spiralImagesVariants }=require("templates/spiralImages");
const { tourVariants }=require("templates/tour");
const { gravityVariants }=require("templates/gravity");
const { parallaxVariants }=require("templates/parallax");
const { scaleVariants }=require("templates/scale");
const { proximityVariants }=require("templates/proximity");
const { proximityFieldVariants }=require("templates/proximityField");
const { storiesFocusVariants }=require("templates/storiesFocus");
const { zoomVariants }=require("templates/zoom");
const { bloomVariants }=require("templates/bloom");
const { scatterVariants }=require("templates/scatter");
const { revealVariants }=require("templates/reveal");
const { framesVariants }=require("templates/frames");
const { gridVariants }=require("templates/grid");
const { blankVariants }=require("templates/blank");
const { galleryVariants }=require("templates/gallery");
const { tickerVariants }=require("templates/ticker");
const { isometricVariants }=require("templates/isometric");
const { coverflowVariants }=require("templates/coverflow");
const { deckVariants }=require("templates/deck");
const { deckRefVariants }=require("templates/deckRef");
const { rippleVariants }=require("templates/flipgrid");
const { flipVariants }=require("templates/flip");
const { magazineVariants }=require("templates/magazine");
const { magazineSolidVariants }=require("templates/magazineSolid");
const { boxVariants }=require("templates/box");
const { surfaceVariants }=require("templates/surface");
const { premium3dTemplates }=require("templates/premium3d");
const { showcaseVariants }=require("templates/showcase");
const { helix3dVariants }=require("templates/helix3d");
const { interactiveCardsVariants }=require("templates/interactiveCards");
const { spinnerVariants }=require("templates/spinner");
const { stickerVariants }=require("templates/stickers");
const perspective3dTemplates = [
    showcaseVariants[0],
    surfaceVariants[0],
    globeVariants[0],
    globeVariants[1],
    surfaceVariants[1],
    surfaceVariants[2],
    premium3dTemplates[2],
    premium3dTemplates[0],
    helix3dVariants[0],
    premium3dTemplates[1]
];
const templateList = [
    ...perspective3dTemplates,
    ...interactiveCardsVariants,
    ...spinnerVariants,
    ...carousel3dRefVariants,
    ...stickerVariants,
    ...carouselVariants,
    ...carouselRefVariants,
    ...arcVariants,
    ...orbitVariants,
    ...orbit3dVariants,
    ...showcaseVariants.slice(1),
    ...spinVariants,
    ...revolveVariants,
    ...stackVariants,
    ...wheelVariants,
    ...wheelEllipseVariants,
    ...fieldVariants,
    ...wipeRevealVariants,
    ...wipeVariants,
    ...storiesVariants,
    ...storiesFocusVariants,
    ...flickerVariants,
    ...flickerRefVariants,
    ...globeVariants.slice(2),
    ...globeRefVariants,
    ...ringRefVariants.filter((t)=>t.meta.group !== 'Box'),
    ...spiralVariants,
    ...coilVariants,
    ...spiralImagesVariants,
    ...helix3dVariants.slice(1),
    ...tourVariants,
    ...gravityVariants,
    ...parallaxVariants,
    ...scatterVariants,
    ...scaleVariants,
    ...zoomVariants,
    ...bloomVariants,
    ...proximityVariants,
    ...proximityFieldVariants,
    ...revealVariants,
    ...framesVariants,
    ...gridVariants,
    ...blankVariants,
    ...galleryVariants,
    ...tickerVariants,
    ...isometricVariants,
    ...coverflowVariants,
    ...deckVariants,
    ...deckRefVariants,
    ...flipVariants,
    ...magazineVariants,
    ...magazineSolidVariants,
    ...rippleVariants,
    ...boxVariants,
    ...ringRefVariants.filter((t)=>t.meta.group === 'Box')
];
const templates = Object.fromEntries(templateList.map((t)=>[
        t.meta.id,
        t
    ]));
const HIDDEN_CATALOG_GROUPS = new Set([
    '3D & Perspective',
    'Dock',
    'Editorial',
    'Globe',
    'Magazine',
    'Ripple',
    'Sphere'
]);
const catalogTemplateList = templateList.filter((t)=>!t.meta.catalogHidden && !HIDDEN_CATALOG_GROUPS.has(t.meta.group));
const templateGroups = (()=>{
    const order = [];
    const map = new Map();
    for (const t of catalogTemplateList){
        const group = t.meta.group === '3D & Perspective' ? t.meta.group : t.meta.catalog3d ? `${t.meta.group} 3D` : t.meta.group;
        if (!map.has(group)) {
            map.set(group, []);
            order.push(group);
        }
        map.get(group).push(t);
    }
    return order.map((group)=>({
            group,
            items: map.get(group)
        }));
})();
function getTemplate(id) {
    return templates[id] ?? carousel;
}
function defaultsFor(id) {
    const t = getTemplate(id);
    const values = {};
    for (const c of t.controls){
        values[c.key] = typeof c.default === 'object' && c.default !== null ? {
            ...c.default
        } : c.default;
    }
    return values;
}
function easingFor(id) {
    const spec = getTemplate(id).meta.defaultEasing ?? DEFAULT_EASING;
    return {
        ...spec
    };
}
function layerCountFor(id, values, ctx) {
    const t = getTemplate(id);
    const derived = t.layerCount?.(values, ctx);
    if (typeof derived === 'number' && Number.isFinite(derived)) return Math.max(1, Math.round(derived));
    return Math.max(1, Math.round(values.count ?? 6));
}
function mediaCountFor(id, values, ctx) {
    return getTemplate(id).mediaCount?.(values, ctx) ?? layerCountFor(id, values, ctx);
}

Object.assign(exports,{templateList,templates,catalogTemplateList,templateGroups,getTemplate,defaultsFor,easingFor,layerCountFor,mediaCountFor});
},
"lib/easing":(require,exports)=>{
function cubicBezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sampleX = (t)=>((ax * t + bx) * t + cx) * t;
    const sampleY = (t)=>((ay * t + by) * t + cy) * t;
    const sampleDX = (t)=>(3 * ax * t + 2 * bx) * t + cx;
    const solveX = (x)=>{
        let t = x;
        for(let i = 0; i < 8; i++){
            const dx = sampleX(t) - x;
            if (Math.abs(dx) < 1e-6) return t;
            const d = sampleDX(t);
            if (Math.abs(d) < 1e-6) break;
            t -= dx / d;
        }
        let lo = 0, hi = 1;
        t = x;
        while(lo < hi){
            const xm = sampleX(t);
            if (Math.abs(xm - x) < 1e-6) return t;
            if (x > xm) lo = t;
            else hi = t;
            t = (lo + hi) / 2;
        }
        return t;
    };
    return (x)=>x <= 0 ? 0 : x >= 1 ? 1 : sampleY(solveX(x));
}
function bounce(t) {
    const n1 = 7.5625, d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) {
        t -= 1.5 / d1;
        return n1 * t * t + 0.75;
    }
    if (t < 2.5 / d1) {
        t -= 2.25 / d1;
        return n1 * t * t + 0.9375;
    }
    t -= 2.625 / d1;
    return n1 * t * t + 0.984375;
}
function springRaw(t) {
    return 1 - Math.exp(-6 * t) * Math.cos(3 * Math.PI * t);
}
const SPRING_0 = springRaw(0), SPRING_1 = springRaw(1);
function spring(t) {
    return (springRaw(t) - SPRING_0) / (SPRING_1 - SPRING_0);
}
function wiggle(t) {
    return t + Math.sin(t * Math.PI * 6) * 0.12;
}
function overshoot(t) {
    const c1 = 1.70158, c3 = c1 + 1;
    const u = t - 1;
    return 1 + c3 * u * u * u + c1 * u * u;
}
const EASING_PRESETS = [
    {
        id: 'flow',
        label: 'Flow',
        group: 'signature',
        bezier: [
            0.86,
            0.14,
            0.14,
            0.86
        ]
    },
    {
        id: 'glide',
        label: 'Glide',
        group: 'signature',
        bezier: [
            0.33,
            0.00,
            0.00,
            1.00
        ]
    },
    {
        id: 'linear',
        label: 'Linear',
        group: 'signature',
        bezier: [
            0.25,
            0.25,
            0.75,
            0.75
        ]
    },
    {
        id: 'ease',
        label: 'Ease',
        group: 'signature',
        bezier: [
            0.87,
            0.00,
            0.13,
            1.00
        ]
    },
    {
        id: 'sweep',
        label: 'Sweep',
        group: 'signature',
        bezier: [
            0.70,
            0.10,
            0.30,
            0.90
        ]
    },
    {
        id: 'smooth',
        label: 'Smooth',
        group: 'signature',
        bezier: [
            0.76,
            0.00,
            0.24,
            1.00
        ]
    },
    {
        id: 'flip',
        label: 'Flip',
        group: 'signature',
        bezier: [
            0.33,
            0.00,
            0.57,
            1.00
        ]
    },
    {
        id: 'settle',
        label: 'Settle',
        group: 'signature',
        bezier: [
            0.80,
            0.27,
            0.20,
            0.75
        ]
    },
    {
        id: 'snap',
        label: 'Snap',
        group: 'signature',
        bezier: [
            1.00,
            0.00,
            0.00,
            1.00
        ]
    },
    {
        id: 'sineIn',
        label: 'Sine In',
        group: 'standard',
        bezier: [
            0.12,
            0.00,
            0.39,
            0.00
        ]
    },
    {
        id: 'sineOut',
        label: 'Sine Out',
        group: 'standard',
        bezier: [
            0.61,
            1.00,
            0.88,
            1.00
        ]
    },
    {
        id: 'sineInOut',
        label: 'Sine In-Out',
        group: 'standard',
        bezier: [
            0.37,
            0.00,
            0.63,
            1.00
        ]
    },
    {
        id: 'quadIn',
        label: 'Quad In',
        group: 'standard',
        bezier: [
            0.11,
            0.00,
            0.50,
            0.00
        ]
    },
    {
        id: 'quadOut',
        label: 'Quad Out',
        group: 'standard',
        bezier: [
            0.50,
            1.00,
            0.89,
            1.00
        ]
    },
    {
        id: 'quadInOut',
        label: 'Quad In-Out',
        group: 'standard',
        bezier: [
            0.45,
            0.00,
            0.55,
            1.00
        ]
    },
    {
        id: 'cubicIn',
        label: 'Cubic In',
        group: 'standard',
        bezier: [
            0.32,
            0.00,
            0.67,
            0.00
        ]
    },
    {
        id: 'cubicOut',
        label: 'Cubic Out',
        group: 'standard',
        bezier: [
            0.33,
            1.00,
            0.68,
            1.00
        ]
    },
    {
        id: 'cubicInOut',
        label: 'Cubic In-Out',
        group: 'standard',
        bezier: [
            0.65,
            0.00,
            0.35,
            1.00
        ]
    },
    {
        id: 'quartIn',
        label: 'Quart In',
        group: 'standard',
        bezier: [
            0.50,
            0.00,
            0.75,
            0.00
        ]
    },
    {
        id: 'quartOut',
        label: 'Quart Out',
        group: 'standard',
        bezier: [
            0.25,
            1.00,
            0.50,
            1.00
        ]
    },
    {
        id: 'quartInOut',
        label: 'Quart In-Out',
        group: 'standard',
        bezier: [
            0.76,
            0.00,
            0.24,
            1.00
        ]
    },
    {
        id: 'expoIn',
        label: 'Expo In',
        group: 'standard',
        bezier: [
            0.70,
            0.00,
            0.84,
            0.00
        ]
    },
    {
        id: 'expoOut',
        label: 'Expo Out',
        group: 'standard',
        bezier: [
            0.16,
            1.00,
            0.30,
            1.00
        ]
    },
    {
        id: 'expoInOut',
        label: 'Expo In-Out',
        group: 'standard',
        bezier: [
            0.87,
            0.00,
            0.13,
            1.00
        ]
    },
    {
        id: 'bounce',
        label: 'Bounce',
        group: 'physics',
        fn: bounce
    },
    {
        id: 'spring',
        label: 'Spring',
        group: 'physics',
        fn: spring
    },
    {
        id: 'wiggle',
        label: 'Wiggle',
        group: 'physics',
        fn: wiggle
    },
    {
        id: 'overshoot',
        label: 'Overshoot',
        group: 'physics',
        fn: overshoot
    }
];
const EASING_MAP = Object.fromEntries(EASING_PRESETS.map((p)=>[
        p.id,
        p
    ]));
const DEFAULT_EASING = {
    id: 'linear'
};
function resolveEasing(spec) {
    if (!spec) return (t)=>t;
    if (spec.id === 'custom' && spec.bezier) {
        const [a, b, c, d] = spec.bezier;
        return cubicBezier(a, b, c, d);
    }
    const preset = EASING_MAP[spec.id];
    if (!preset) return (t)=>t;
    if (preset.fn) return preset.fn;
    if (preset.bezier) {
        const [a, b, c, d] = preset.bezier;
        return cubicBezier(a, b, c, d);
    }
    return (t)=>t;
}
function easingBezier(spec) {
    if (!spec) return null;
    if (spec.id === 'custom') return spec.bezier ?? null;
    const preset = EASING_MAP[spec.id];
    return preset?.bezier ?? null;
}
function sampleEasing(fn, n = 48) {
    const pts = [];
    for(let i = 0; i <= n; i++){
        const x = i / n;
        pts.push([
            x,
            fn(x)
        ]);
    }
    return pts;
}

Object.assign(exports,{cubicBezier,EASING_PRESETS,EASING_MAP,DEFAULT_EASING,resolveEasing,easingBezier,sampleEasing});
},
"templates/carousel":(require,exports)=>{
const { clamp, frac, loopCycles, smooth }=require("lib/motion");
const { cardPath }=require("lib/cardPath");
const { variant }=require("templates/variant");
const BASE = 340;
function cardBox(cardSize, aspect) {
    return aspect >= 1 ? {
        w: cardSize,
        h: cardSize / aspect
    } : {
        w: cardSize * aspect,
        h: cardSize
    };
}
function runwayPose(frame, index, count, v, ctx) {
    const horiz = v.direction === 'left' || v.direction === 'right';
    const dir = v.direction === 'left' || v.direction === 'up' ? 1 : -1;
    const sizeFactor = v.cardSize / BASE;
    const pitch = v.gap * sizeFactor;
    const aspect = ctx.cardAspect ?? 3 / 4;
    const box = cardBox(v.cardSize, aspect);
    const axisExtent = horiz ? box.w : box.h;
    const stagger = Math.max(0, v.stagger ?? 0);
    const steps = loopCycles(v.speed, ctx.duration, count);
    const laps = Math.abs(steps);
    const slotSeconds = laps > 0 ? ctx.duration / laps : 0;
    const cardSeconds = Math.max(1e-4, slotSeconds - stagger);
    const base = laps > 0 ? frac(frame / ctx.totalFrames) * laps : 0;
    const staggerPhase = stagger / cardSeconds;
    const march = dir * base;
    const slot = index + count * Math.round((march - index) / Math.max(1, count));
    const visible = pitch > 0 ? clamp(Math.round((horiz ? ctx.width : ctx.height) / pitch), 1, count) : count;
    const middle = Math.floor(visible / 2);
    const lag = dir > 0 ? slot + middle : count - 1 - slot + middle;
    const pc = base - lag * staggerPhase;
    const move = 1 - clamp((v.hold ?? 0) / 100, 0, 0.95);
    const advance = Math.floor(pc) + (move <= 0 ? 1 : ctx.ease(clamp(frac(pc) / move, 0, 1)));
    const path = cardPath({
        kind: 'line',
        index: slot,
        count,
        phase: dir * advance,
        gap: 1,
        wrap: true
    });
    const offset = path.x;
    const raw = offset * pitch;
    const big = Math.max(1, v.bigScale / 100);
    const featured = v.bigScale > 100;
    const ramped = featured && v.scaleFocus !== 'center';
    const towards = v.scaleFocus === 'start' ? -1 : 1;
    const reach = pitch * Math.max(1, (count - 1) / 2);
    let grow;
    if (ramped) {
        grow = Math.max(0.1, 1 + (big - 1) * clamp(towards * raw / reach, -1, 1));
    } else {
        const k = featured && pitch > 0 ? Math.max(0, 1 - Math.abs(raw) / pitch) : 0;
        grow = 1 + (big - 1) * k;
    }
    const push = ramped && pitch > 0 ? clamp(axisExtent * (big - 1) * towards / pitch, -0.9, 0.9) : 0;
    const spread = (q)=>{
        const a = Math.abs(q);
        return a <= reach ? q * q / (2 * reach) : a - reach / 2;
    };
    const axisPos = raw + push * spread(raw);
    const halfAxis = Math.max(1, (horiz ? ctx.width : ctx.height) / 2);
    const across = clamp(axisPos / halfAxis, -1, 1);
    const lean = v.tiltAmount * Math.PI / 180;
    const rotation = v.tiltStyle === 'fan' ? lean * across : v.tiltStyle === 'uniform' ? lean * Math.abs(across) : v.tiltStyle === 'alternate' ? lean * across * (index % 2 === 0 ? 1 : -1) : 0;
    const persp = v.perspective / 100;
    const scale = sizeFactor * grow * (1 - (1 - path.depthNorm) * 0.35 * persp);
    const skew = -Math.sign(offset) * (1 - path.depthNorm) * 0.18 * persp;
    let alpha = v.fade > 0 ? Math.max(0, 1 - ctx.ease(Math.abs(across)) * (v.fade / 100)) : 1;
    if (count > 1) alpha *= smooth(clamp((count / 2 - Math.abs(offset)) / 0.7, 0, 1));
    const cardHalf = (horiz ? box.w : box.h) * grow / 2;
    const leaving = Math.abs(axisPos + (horiz ? v.offset.x : v.offset.y)) - (halfAxis - cardHalf);
    if (leaving > 0 && v.outerFade > 0) {
        const t = Math.min(1, leaving / Math.max(1, cardHalf * 2));
        alpha *= 1 - v.outerFade / 100 * (t * t * (3 - 2 * t));
    }
    return {
        x: (horiz ? axisPos : 0) + v.offset.x,
        y: (horiz ? 0 : axisPos) + v.offset.y,
        scale,
        rotation,
        alpha,
        skew,
        axisPos,
        horiz,
        depth: 1 - Math.min(1, Math.abs(axisPos) / halfAxis)
    };
}
function nearestSlot(frame, count, v, ctx) {
    let best = 0;
    let bestDist = Infinity;
    for(let j = 0; j < count; j++){
        const d = Math.abs(runwayPose(frame, j, count, v, ctx).axisPos);
        if (d < bestDist) {
            bestDist = d;
            best = j;
        }
    }
    return best;
}
const carousel = {
    meta: {
        id: 'carousel',
        name: 'Runway',
        group: 'Runway',
        defaultEasing: {
            id: 'glide'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'left',
                'right',
                'up',
                'down'
            ],
            default: 'left'
        },
        {
            key: 'display',
            label: 'Show',
            type: 'pills',
            options: [
                'strip',
                'single'
            ],
            default: 'strip',
            description: 'single keeps only the card nearest the middle — one image slides through the frame at a time.'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 1,
            max: 12,
            step: 1,
            default: 6
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 800,
            step: 1,
            default: 340
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 600,
            step: 1,
            default: 360
        },
        {
            key: 'bigScale',
            label: 'Big Scale',
            type: 'slider',
            min: 100,
            max: 200,
            step: 1,
            default: 120
        },
        {
            key: 'scaleFocus',
            label: 'Scale Focus',
            type: 'pills',
            options: [
                'center',
                'start',
                'end'
            ],
            default: 'center',
            description: 'center bulges the middle card; start and end ramp the size across the whole strip.'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 0
        },
        {
            key: 'tiltStyle',
            label: 'Tilt Style',
            type: 'pills',
            options: [
                'off',
                'fan',
                'uniform',
                'alternate'
            ],
            default: 'off'
        },
        {
            key: 'tiltAmount',
            label: 'Tilt Amount',
            type: 'slider',
            min: -60,
            max: 60,
            step: 1,
            default: 8,
            section: 'Depth',
            unit: '°',
            visibleWhen: {
                key: 'tiltStyle',
                not: 'off'
            },
            description: 'Rolls the card in the plane, by how far across the frame it has travelled. Signed: the sign is which way it leans.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'outerFade',
            label: 'Outer Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 100
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.01,
            default: 0.6,
            precision: 2
        },
        {
            key: 'stagger',
            label: 'Stagger',
            type: 'slider',
            min: 0,
            max: 0.5,
            step: 1 / 60,
            default: 0,
            unit: 's',
            precision: 2,
            section: 'Motion',
            description: 'Delay between one slot starting its step and the next — turns the step into a wave down the strip.'
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 90,
            step: 1,
            default: 0,
            unit: '%',
            section: 'Motion',
            description: 'Share of each step spent standing still after arriving.'
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const p = runwayPose(frame, index, count, v, ctx);
        if (v.display === 'single') {
            const keep = nearestSlot(frame, count, v, ctx) === index;
            return {
                x: p.x,
                y: p.y,
                scale: p.scale,
                rotation: 0,
                alpha: keep ? 1 : 0,
                skewX: 0,
                skewY: 0,
                depth: 1
            };
        }
        return {
            x: p.x,
            y: p.y,
            scale: p.scale,
            rotation: p.rotation,
            alpha: p.alpha,
            skewX: p.horiz ? p.skew : 0,
            skewY: p.horiz ? 0 : p.skew,
            depth: p.depth
        };
    }
};
const REF_COUNT = 6;
const REF_SCALE = 0.75;
function refCarouselSeconds(r) {
    const stagger = r.stagger ?? 0;
    const beat = r.move + REF_COUNT * stagger + (r.delay ?? 0);
    return (beat + stagger) * REF_COUNT;
}
function refCarousel(r) {
    const vertical = (r.axis ?? 'vertical') === 'vertical';
    const step = refCarouselSeconds(r) / REF_COUNT;
    const card = r.move + REF_COUNT * (r.stagger ?? 0) + (r.delay ?? 0);
    return {
        direction: vertical ? r.reverse ? 'down' : 'up' : r.reverse ? 'right' : 'left',
        display: r.single ? 'single' : 'strip',
        cardSize: Math.round(vertical ? REF_SCALE * r.planeSize : r.planeSize),
        gap: Math.round(BASE * (vertical ? 1 : REF_SCALE) * (1 + r.gap / r.planeSize)),
        bigScale: Math.round((r.centerScale ?? 1) * 100),
        scaleFocus: r.focus ?? 'center',
        tiltStyle: r.tilt ? 'alternate' : 'off',
        tiltAmount: Math.round((r.tilt ?? 0) * 0.6),
        fade: r.fade ?? 0,
        outerFade: 0,
        cornerRadius: 0,
        perspective: 0,
        speed: Math.round(1 / step * 100) / 100,
        stagger: r.stagger ?? 0,
        hold: Math.round((1 - r.move / step) * 100)
    };
}
function refPreset(id, name, r, easing) {
    const t = variant(carousel, id, name, refCarousel(r));
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing,
            cardAspect: 3 / 4
        }
    };
}
const GLIDE = {
    id: 'glide'
};
const LINEAR = {
    id: 'linear'
};
const SMOOTH = {
    id: 'smooth'
};
const FLOW = {
    id: 'flow'
};
const hidden = (t)=>({
        ...t,
        meta: {
            ...t.meta,
            catalogHidden: true
        }
    });
const carouselVariants = [
    {
        ...carousel,
        meta: {
            ...carousel.meta,
            name: 'Runway 01'
        }
    },
    hidden(variant(carousel, 'carousel-02', 'Runway 02', {
        gap: 340,
        bigScale: 145,
        perspective: 0,
        fade: 45,
        speed: 0.4
    })),
    hidden(variant(carousel, 'carousel-03', 'Runway 03', {
        tiltStyle: 'fan',
        tiltAmount: 10,
        gap: 440,
        bigScale: 130,
        speed: 0.5
    })),
    variant(carousel, 'carousel-04', 'Runway 04', {
        scaleFocus: 'start',
        bigScale: 160,
        gap: 400,
        fade: 30,
        direction: 'right'
    }),
    variant(carousel, 'carousel-05', 'Runway 05', {
        tiltStyle: 'alternate',
        tiltAmount: 6,
        direction: 'up',
        gap: 420,
        cornerRadius: 24
    })
];
const REF_CAROUSEL = {
    'Runway 06': {
        planeSize: 600,
        gap: 40,
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 07': {
        planeSize: 546,
        gap: 40,
        axis: 'horizontal',
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 08': {
        planeSize: 568,
        gap: 235,
        centerScale: 1.45,
        fade: 40,
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 09': {
        planeSize: 440,
        gap: 190,
        centerScale: 1.45,
        fade: 40,
        axis: 'horizontal',
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 10': {
        planeSize: 730,
        gap: 80,
        move: 2.3
    },
    'Runway 11': {
        planeSize: 540,
        gap: 80,
        axis: 'horizontal',
        move: 2.3
    },
    'Runway 12': {
        planeSize: 850,
        gap: 500,
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 13': {
        planeSize: 642,
        gap: 500,
        axis: 'horizontal',
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 14': {
        planeSize: 600,
        gap: 332,
        centerScale: 1.4,
        single: true,
        move: 1.5,
        delay: 0.5
    },
    'Runway 15': {
        planeSize: 454,
        gap: 332,
        centerScale: 1.4,
        single: true,
        axis: 'horizontal',
        move: 1.5,
        delay: 0.5
    },
    'Runway 16': {
        planeSize: 568,
        gap: 235,
        centerScale: 1.65,
        focus: 'start',
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 17': {
        planeSize: 466,
        gap: 140,
        centerScale: 1.75,
        focus: 'start',
        axis: 'horizontal',
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 18': {
        planeSize: 850,
        gap: 500,
        centerScale: 2,
        focus: 'end',
        reverse: true,
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 19': {
        planeSize: 639,
        gap: 500,
        centerScale: 2,
        focus: 'end',
        axis: 'horizontal',
        reverse: true,
        move: 1.6,
        stagger: 1 / 15
    },
    'Runway 20': {
        planeSize: 614,
        gap: 0,
        centerScale: 1.8,
        focus: 'start',
        move: 1.6
    },
    'Runway 21': {
        planeSize: 473,
        gap: 0,
        centerScale: 1.8,
        focus: 'start',
        axis: 'horizontal',
        move: 1.6
    },
    'Runway 22': {
        planeSize: 748,
        gap: 273,
        tilt: -25,
        move: 1.6
    },
    'Runway 23': {
        planeSize: 657,
        gap: 273,
        tilt: -25,
        axis: 'horizontal',
        move: 1.6
    }
};
const REF_EASING = {
    'Runway 06': GLIDE,
    'Runway 07': GLIDE,
    'Runway 08': GLIDE,
    'Runway 09': GLIDE,
    'Runway 10': LINEAR,
    'Runway 11': LINEAR,
    'Runway 12': SMOOTH,
    'Runway 13': SMOOTH,
    'Runway 14': SMOOTH,
    'Runway 15': SMOOTH,
    'Runway 16': GLIDE,
    'Runway 17': GLIDE,
    'Runway 18': SMOOTH,
    'Runway 19': SMOOTH,
    'Runway 20': FLOW,
    'Runway 21': FLOW,
    'Runway 22': FLOW,
    'Runway 23': FLOW
};
const carouselRefVariants = Object.keys(REF_CAROUSEL).map((name, i)=>refPreset(`carousel-r${String(i + 1).padStart(2, '0')}`, name, REF_CAROUSEL[name], REF_EASING[name]));
const carouselReferenceDurations = Object.fromEntries(Object.keys(REF_CAROUSEL).map((name, i)=>[
        `carousel-r${String(i + 1).padStart(2, '0')}`,
        refCarouselSeconds(REF_CAROUSEL[name])
    ]));

Object.assign(exports,{carousel,refCarouselSeconds,carouselVariants,REF_CAROUSEL,carouselRefVariants,carouselReferenceDurations});
},
"lib/motion":(require,exports)=>{
const TAU = Math.PI * 2;
const clamp = (x, a, b)=>Math.max(a, Math.min(b, x));
const frac = (x)=>x - Math.floor(x);
const wave = (x)=>Math.sin(Math.PI * frac(x));
const smooth = (x)=>{
    x = clamp(x, 0, 1);
    return x * x * (3 - 2 * x);
};
const lerp = (a, b, t)=>a + (b - a) * t;
function staggered(t, index, count, amount) {
    const u = count > 1 ? index / (count - 1) : 0;
    return frac(t + u * amount);
}
function loopCycles(speed, duration, period = 1) {
    if (speed === 0) return 0;
    const laps = Math.max(1, Math.round(Math.abs(speed) * duration / period));
    return Math.sign(speed) * laps * period;
}
function stepHold(p, hold, shape = smooth) {
    const u = frac(p);
    const h = clamp(hold, 0, 0.95);
    return Math.floor(p) + (u <= h ? 0 : shape((u - h) / (1 - h)));
}
const hash2 = (a, b)=>frac(Math.sin(a * 127.1 + b * 311.7 + 1.7) * 43758.5453);
const assetIndexForSlot = (slot, assetCount, repeat)=>repeat && assetCount > 0 ? slot % assetCount : slot;

Object.assign(exports,{TAU,clamp,frac,wave,smooth,lerp,staggered,loopCycles,stepHold,hash2,assetIndexForSlot});
},
"lib/cardPath":(require,exports)=>{
function cardPath(p) {
    let offset = p.index - p.phase;
    if (p.wrap && p.count > 0) {
        offset = (offset % p.count + p.count) % p.count;
        if (offset > p.count / 2) offset -= p.count;
    }
    const dist = Math.abs(offset);
    const featuredness = Math.max(0, 1 - dist);
    let x = 0, y = 0, depthNorm = 0.5;
    switch(p.kind){
        case 'line':
            {
                x = offset * (p.gap ?? 200);
                y = 0;
                depthNorm = 1 - Math.min(1, dist / (p.count / 2));
                break;
            }
        case 'arc':
            {
                const span = p.arcSpan ?? Math.PI;
                const a = -span / 2 + (offset + p.count / 2) * (span / p.count);
                x = Math.sin(a) * (p.radius ?? 400);
                y = -Math.cos(a) * (p.radius ?? 400) + (p.radius ?? 400);
                depthNorm = 1 - Math.min(1, dist / (p.count / 2));
                break;
            }
        case 'ring':
            {
                const a = p.index / p.count * Math.PI * 2 - p.phase * (Math.PI * 2 / p.count);
                x = Math.sin(a) * (p.radius ?? 400);
                y = -Math.cos(a) * (p.radius ?? 400);
                depthNorm = (Math.cos(a) + 1) / 2;
                break;
            }
        case 'zwall':
            {
                const z = offset;
                depthNorm = 1 - Math.min(1, Math.max(0, (z + p.count / 2) / p.count));
                x = 0;
                y = 0;
                break;
            }
    }
    return {
        x,
        y,
        featuredness,
        depthNorm
    };
}

Object.assign(exports,{cardPath});
},
"templates/variant":(require,exports)=>{
function variant(base, id, name, patch = {}, easing, meta) {
    return {
        ...base,
        meta: {
            ...base.meta,
            id,
            name,
            ...easing ? {
                defaultEasing: easing
            } : {},
            ...meta ?? {}
        },
        controls: base.controls.map((c)=>patch[c.key] !== undefined ? {
                ...c,
                default: patch[c.key]
            } : c),
        transform: base.transform,
        transform3d: base.transform3d,
        layerCount: base.layerCount,
        camera: base.camera
    };
}

Object.assign(exports,{variant});
},
"templates/wheel":(require,exports)=>{
const { loopCycles }=require("lib/motion");
const { cardPath }=require("lib/cardPath");
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
const wheel = {
    meta: {
        id: 'wheel-01',
        name: 'Ferris 01',
        group: 'Ferris',
        repeatAssets: true,
        defaultEasing: {
            id: 'flow'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'mode',
            label: 'Path',
            type: 'toggle',
            options: [
                'ring',
                'fan'
            ],
            default: 'fan'
        },
        {
            key: 'spinThumbs',
            label: 'Spin Thumbs',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'on'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 20,
            step: 1,
            default: 5
        },
        {
            key: 'radius',
            label: 'Ring Radius',
            type: 'slider',
            min: 100,
            max: 900,
            step: 1,
            default: 620
        },
        {
            key: 'cardSize',
            label: 'Thumb Size',
            type: 'slider',
            min: 40,
            max: 600,
            step: 1,
            default: 190
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 10
        },
        {
            key: 'bigScale',
            label: 'Big Scale',
            type: 'slider',
            min: 100,
            max: 200,
            step: 1,
            default: 115
        },
        {
            key: 'cycleDeg',
            label: 'Arc Span',
            type: 'slider',
            min: 30,
            max: 720,
            step: 1,
            default: 180,
            unit: '°',
            visibleWhen: {
                key: 'mode',
                equals: 'fan'
            }
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.1,
            default: 0.5
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: -160
            }
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'reverse' ? -1 : 1;
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir);
        const sizeFactor = v.cardSize / BASE;
        const kind = v.mode === 'fan' ? 'arc' : 'ring';
        const arcSpan = (v.cycleDeg ?? 180) * DEG;
        const p = cardPath({
            kind,
            index,
            count,
            phase,
            radius: v.radius,
            arcSpan,
            wrap: true
        });
        let angle = 0;
        const off = ((index - phase) % count + count) % count;
        if (kind === 'ring') {
            angle = off / count * Math.PI * 2;
        } else {
            const offS = off > count / 2 ? off - count : off;
            angle = -arcSpan / 2 + (offS + count / 2) * (arcSpan / count);
        }
        const scale = sizeFactor * (1 + (v.bigScale / 100 - 1) * p.featuredness);
        const alpha = 1 - v.fade / 100 * (1 - p.depthNorm);
        return {
            x: p.x + v.offset.x,
            y: p.y + v.offset.y,
            scale,
            rotation: v.spinThumbs === 'on' ? angle : 0,
            alpha,
            depth: p.depthNorm
        };
    }
};
const wheelVariants = [
    wheel,
    variant(wheel, 'wheel-02', 'Ferris 02', {
        mode: 'ring',
        count: 8,
        radius: 340,
        cardSize: 230,
        speed: 0.4,
        offset: {
            x: 0,
            y: 0
        },
        bigScale: 100
    }),
    variant(wheel, 'wheel-03', 'Ferris 03', {
        mode: 'ring',
        count: 12,
        radius: 380,
        cardSize: 130,
        speed: 0.7,
        offset: {
            x: 0,
            y: 0
        },
        bigScale: 125
    }),
    variant(wheel, 'wheel-04', 'Ferris 04', {
        mode: 'ring',
        count: 20,
        radius: 400,
        cardSize: 60,
        speed: 1,
        offset: {
            x: 0,
            y: 0
        },
        bigScale: 100,
        cornerRadius: 24
    }),
    variant(wheel, 'wheel-05', 'Ferris 05', {
        mode: 'ring',
        count: 10,
        radius: 360,
        cardSize: 180,
        speed: 1.1,
        offset: {
            x: 0,
            y: 0
        },
        bigScale: 100,
        cornerRadius: 0,
        spinThumbs: 'off'
    }),
    variant(wheel, 'wheel-06', 'Ferris 06', {
        mode: 'ring',
        count: 11,
        radius: 372,
        cardSize: 148,
        speed: 0.65,
        offset: {
            x: 0,
            y: 0
        },
        bigScale: 100,
        cornerRadius: 0
    })
];

Object.assign(exports,{wheelVariants});
},
"templates/wheelEllipse":(require,exports)=>{
const { TAU, clamp, loopCycles }=require("lib/motion");
const { DEG }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
const WHEEL_FOV = 35;
const WHEEL_REF_CARD = 170;
const FRAME_PER_DISTANCE = WHEEL_REF_CARD / 200;
const REF_DISTANCE = 631;
const WHEEL_BANK_DEG = 0.15;
const num = (value, fallback = 0)=>typeof value === 'number' && Number.isFinite(value) ? value : fallback;
const pick = (value, fallback)=>typeof value === 'string' ? value : fallback;
function cardAspectOf(ctx) {
    return Math.max(0.05, num(ctx.cardAspect, 0.8));
}
function refDistance(v) {
    return REF_DISTANCE * 100 / clamp(num(v.zoom, 100), 5, 1000);
}
function unitScale(v, ctx) {
    return ctx.height / 2 / (FRAME_PER_DISTANCE * refDistance(v));
}
function wheelOf(v, count, frame, ctx) {
    const n = Math.max(3, Math.round(count));
    const rx = Math.max(1, Math.max(0, num(v.diameter, 400)) / 2) + Math.max(1, num(v.cardSize, 170)) / 2 + Math.max(0, num(v.gap, 0));
    const ry = rx * (1 - clamp(num(v.ellipticity), 0, 0.9));
    const spin = spinAt(frame, v, n, ctx);
    const still = pick(v.spinCoupling, 'rotate') === 'static';
    return {
        n,
        rx,
        ry,
        axis: num(v.axis, 45) * DEG,
        spin,
        spoke0: still ? spin : 0,
        group: num(v.axis, 45) * DEG + (still ? 0 : spin),
        radial: pick(v.cardAlign, 'radial') === 'radial'
    };
}
function spinAt(frame, v, n, ctx) {
    const dir = pick(v.direction, 'forward') === 'forward' ? -1 : 1;
    const slots = Math.abs(loopCycles(num(v.speed, 1), ctx.duration, n));
    const p = frame / Math.max(1, ctx.totalFrames) * slots;
    const move = Math.max(0.01, 1 - clamp(num(v.hold) / 100, 0, 0.9));
    const stepped = Math.floor(p) + ctx.ease(Math.min(1, (p - Math.floor(p)) / move));
    return dir * stepped * (TAU / n);
}
function cardAt(index, w) {
    const spoke = index / w.n * TAU + w.spoke0;
    const local = {
        x: w.rx * Math.cos(spoke),
        y: w.ry * Math.sin(spoke)
    };
    const c = Math.cos(w.group), s = Math.sin(w.group);
    return {
        spoke,
        x: local.x * c - local.y * s,
        y: local.x * s + local.y * c
    };
}
function contrastScales(w, v, count) {
    const c = Math.max(0, num(v.scaleContrast));
    const n = Math.max(1, Math.round(count));
    if (c <= 0) return null;
    let lo = Infinity, hi = -Infinity;
    const values = [];
    for(let i = 0; i < n; i++){
        const value = -cardAt(i, w).y;
        values.push(value);
        if (value < lo) lo = value;
        if (value > hi) hi = value;
    }
    const span = Math.max(hi - lo, 1e-6);
    return values.map((value)=>1 + (1 / (1 + c / 100) - 1) * ((value - lo) / span));
}
const wheelEllipse = {
    meta: {
        id: 'wheel-r01',
        name: 'Wheel 01',
        group: 'Ferris',
        isNew: true,
        repeatAssets: true,
        cardAspect: 4 / 5,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.8,
                0,
                0.2,
                1
            ]
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 24,
            step: 1,
            default: 20,
            section: 'Layout'
        },
        {
            key: 'cardSize',
            label: 'Card Size',
            type: 'slider',
            min: 60,
            max: 320,
            step: 5,
            default: 75,
            section: 'Layout'
        },
        {
            key: 'diameter',
            label: 'Diameter',
            type: 'slider',
            min: 80,
            max: 1000,
            step: 10,
            default: 700,
            section: 'Layout',
            description: 'How far the cards sit from the hub. Half a card and the Gap are added on top, so they never crowd the centre.'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 200,
            step: 2,
            default: 0,
            section: 'Layout',
            description: 'Pushes the whole ring outward. Unlike the Orbit ring, this grows the circle instead of shrinking the cards.'
        },
        {
            key: 'ellipticity',
            label: 'Ellipticity',
            type: 'slider',
            min: 0,
            max: 0.6,
            step: 0.01,
            default: 0,
            section: 'Layout',
            precision: 2,
            description: 'Squashes the ring vertically into an ellipse — the cards keep their spacing in angle, not in distance.'
        },
        {
            key: 'axis',
            label: 'Axis',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 45,
            section: 'Layout',
            unit: '°',
            description: 'Turns the whole wheel in the frame. With an ellipse it decides which way the flat side faces.'
        },
        {
            key: 'cardAlign',
            label: 'Card Align',
            type: 'pills',
            options: [
                'radial',
                'normal'
            ],
            default: 'radial',
            section: 'Depth',
            description: 'Radial points each card along its spoke; Normal keeps every card upright whatever the wheel does.'
        },
        {
            key: 'spinCoupling',
            label: 'Spin',
            type: 'pills',
            options: [
                'rotate',
                'static'
            ],
            default: 'rotate',
            section: 'Motion',
            description: 'Rotate turns the whole wheel and the cards with it; Static walks the cards round a wheel that stands still.'
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 10,
            max: 300,
            step: 0.1,
            default: 100,
            section: 'Depth',
            unit: '%',
            precision: 1
        },
        {
            key: 'scaleContrast',
            label: 'Contrast',
            type: 'slider',
            min: 0,
            max: 500,
            step: 1,
            default: 0,
            section: 'Depth',
            unit: '%',
            description: 'Shrinks the cards low in the frame, so the wheel reads as leaning away at the bottom.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 10,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.05,
            default: 1,
            section: 'Motion',
            unit: '×',
            precision: 2,
            description: 'Cards per second. The clip always closes on a whole number of turns.'
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 60,
            step: 0.5,
            default: 12.5,
            section: 'Motion',
            unit: '%',
            precision: 1,
            description: 'How much of each card-to-card step is spent stopped. Its own presets on a shaped curve hold an eighth of the step.'
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const w = wheelOf(v, count, frame, ctx);
        const k = unitScale(v, ctx);
        const aspect = cardAspectOf(ctx);
        const card = cardAt(index, w);
        const scales = contrastScales(w, v, count);
        const size = Math.max(1, num(v.cardSize, 170));
        const turn = w.radial ? w.group + card.spoke - Math.PI / 2 : 0;
        return {
            x: card.x * k,
            y: -card.y * k,
            rotation: -turn,
            scale: size * Math.max(1, aspect) * k * (scales ? scales[index] ?? 1 : 1) / BASE,
            alpha: 1,
            depth: (index + 1) / (Math.max(1, Math.round(count)) + 1)
        };
    }
};
const NATURAL = {
    id: 'custom',
    bezier: [
        0.8,
        0,
        0.2,
        1
    ]
};
const LINEAR = {
    id: 'linear'
};
const SQUARE = {
    cardAspect: 1
};
const wheelEllipseVariants = [
    wheelEllipse,
    variant(wheelEllipse, 'wheel-r02', 'Wheel 02', {
        count: 24,
        cardSize: 60,
        diameter: 400,
        gap: 200,
        ellipticity: 0,
        axis: 45,
        cardAlign: 'normal',
        spinCoupling: 'rotate',
        speed: 2,
        hold: 0
    }, LINEAR),
    variant(wheelEllipse, 'wheel-r03', 'Wheel 03', {
        count: 12,
        cardSize: 170,
        diameter: 400,
        gap: 0,
        ellipticity: 0,
        axis: 45,
        cardAlign: 'normal',
        spinCoupling: 'rotate',
        speed: 1,
        hold: 12.5
    }, NATURAL, SQUARE),
    variant(wheelEllipse, 'wheel-r04', 'Wheel 04', {
        count: 10,
        cardSize: 170,
        diameter: 340,
        gap: 38,
        ellipticity: 0,
        axis: 45,
        cardAlign: 'radial',
        spinCoupling: 'rotate',
        speed: 1,
        hold: 12.5
    }, NATURAL),
    variant(wheelEllipse, 'wheel-r05', 'Wheel 05', {
        count: 12,
        cardSize: 200,
        diameter: 650,
        gap: 0,
        ellipticity: 0.33,
        axis: 37,
        cardAlign: 'normal',
        spinCoupling: 'static',
        speed: 1,
        hold: 0
    }, LINEAR, SQUARE)
];

Object.assign(exports,{wheelEllipseVariants});
},
"lib/tilt3d":(require,exports)=>{
const { clamp }=require("lib/motion");
const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;
function tiltPointCanvas(point, rig) {
    const ax = (rig.pitch ?? 0) * DEG;
    const ay = (rig.yaw ?? 0) * DEG;
    const az = (rig.roll ?? 0) * DEG;
    const sx = Math.sin(ax), cx = Math.cos(ax);
    const sy = Math.sin(ay), cy = Math.cos(ay);
    const sz = Math.sin(az), cz = Math.cos(az);
    const wx = point.x;
    const wy = -point.y;
    const wz = point.z;
    const xz = wx * cz - wy * sz;
    const yz = wx * sz + wy * cz;
    const zz = wz;
    const xx = xz;
    const yx = yz * cx - zz * sx;
    const zx = yz * sx + zz * cx;
    const xy = xx * cy + zx * sy;
    const yy = yx;
    const zy = -xx * sy + zx * cy;
    return {
        x: xy,
        y: -yy,
        z: zy
    };
}
function tiltNormalCanvas(normal, rig) {
    const p = tiltPointCanvas(normal, rig);
    const length = Math.hypot(p.x, p.y, p.z) || 1;
    return {
        x: p.x / length,
        y: p.y / length,
        z: p.z / length
    };
}
function softLimit(value, limit, softness = 1) {
    if (limit <= 0) return 0;
    return Math.tanh(value / limit * softness) * limit;
}
function smoother(t) {
    const x = clamp(t, 0, 1);
    return x * x * x * (x * (x * 6 - 15) + 10);
}
function wrapEnvelope(phase01, edge) {
    const e = clamp(edge, 0, 0.49);
    if (e <= 0) return 1;
    const p = (phase01 % 1 + 1) % 1;
    return smoother(Math.min(p / e, (1 - p) / e, 1));
}
function depthDim(sideZ, amount) {
    const a = clamp(amount / 100, 0, 1);
    const facing = smoother((sideZ + 0.15) / 1.15);
    return 1 - a * (1 - facing);
}
function backfaceFade(normalZ, amount) {
    const a = clamp(amount / 100, 0, 1);
    const facing = smoother((normalZ + 0.15) / 1.15);
    const dim = 1 - a * (1 - facing);
    const front = smoother(clamp(normalZ / 0.12, 0, 1));
    return dim * front;
}
function perspectiveFov(value, max = 100) {
    return 15 + clamp(value / max, 0, 1) * 80;
}
function shortestAngle(from, to) {
    const d = ((to - from + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    return from + d;
}
function normalizeQuaternion(q) {
    const n = Math.hypot(q.x, q.y, q.z, q.w) || 1;
    return {
        x: q.x / n,
        y: q.y / n,
        z: q.z / n,
        w: q.w / n
    };
}
function quaternionFromEuler(x, y, z) {
    const c1 = Math.cos(x / 2), c2 = Math.cos(y / 2), c3 = Math.cos(z / 2);
    const s1 = Math.sin(x / 2), s2 = Math.sin(y / 2), s3 = Math.sin(z / 2);
    return normalizeQuaternion({
        x: s1 * c2 * c3 + c1 * s2 * s3,
        y: c1 * s2 * c3 - s1 * c2 * s3,
        z: c1 * c2 * s3 + s1 * s2 * c3,
        w: c1 * c2 * c3 - s1 * s2 * s3
    });
}
function slerpQuaternion(a, b, t) {
    let end = b;
    let dot = a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
    if (dot < 0) {
        dot = -dot;
        end = {
            x: -b.x,
            y: -b.y,
            z: -b.z,
            w: -b.w
        };
    }
    if (dot > 0.9995) {
        return normalizeQuaternion({
            x: a.x + (end.x - a.x) * t,
            y: a.y + (end.y - a.y) * t,
            z: a.z + (end.z - a.z) * t,
            w: a.w + (end.w - a.w) * t
        });
    }
    const theta = Math.acos(clamp(dot, -1, 1));
    const sinTheta = Math.sin(theta);
    const wa = Math.sin((1 - t) * theta) / sinTheta;
    const wb = Math.sin(t * theta) / sinTheta;
    return normalizeQuaternion({
        x: a.x * wa + end.x * wb,
        y: a.y * wa + end.y * wb,
        z: a.z * wa + end.z * wb,
        w: a.w * wa + end.w * wb
    });
}
function multiplyQuaternion(a, b) {
    return normalizeQuaternion({
        x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
        y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
        z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
        w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z
    });
}
function criticallyDamped(t, response = 7) {
    const x = Math.max(0, t);
    return 1 - (1 + response * x) * Math.exp(-response * x);
}
function springOvershoot(t, damping = 7, frequency = 10) {
    const x = Math.max(0, t);
    return 1 - Math.exp(-damping * x) * (Math.cos(frequency * x) + damping / frequency * Math.sin(frequency * x));
}
function velocityLean(speed, referenceSpeed, maxDegrees = 3) {
    return softLimit(speed / Math.max(1e-6, referenceSpeed), 1, 1.15) * maxDegrees;
}

Object.assign(exports,{DEG,RAD,tiltPointCanvas,tiltNormalCanvas,softLimit,smoother,wrapEnvelope,depthDim,backfaceFade,perspectiveFov,shortestAngle,normalizeQuaternion,quaternionFromEuler,slerpQuaternion,multiplyQuaternion,criticallyDamped,springOvershoot,velocityLean});
},
"templates/arc":(require,exports)=>{
const { TAU, clamp }=require("lib/motion");
const { DEG }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
const ARC_FOV = 35;
const ARC_REF_CARD = 350;
const FRAME_PER_DISTANCE = ARC_REF_CARD / 200;
const REF_DISTANCE = 408;
const SWEEP_MIN = 55;
const SWEEP_MAX = 105;
const VISIBLE_LIMIT = 170 * DEG;
const RADIUS_MIN = 600;
const RADIUS_MAX = 2400;
const num = (value, fallback = 0)=>typeof value === 'number' && Number.isFinite(value) ? value : fallback;
const pick = (value, fallback)=>typeof value === 'string' ? value : fallback;
function cardAspectOf(ctx) {
    return Math.max(0.05, num(ctx.cardAspect, 5 / 7));
}
function refDistance(v) {
    return REF_DISTANCE * 100 / clamp(num(v.zoom, 100), 5, 1000);
}
function unitScale(v, ctx) {
    return ctx.height / 2 / (FRAME_PER_DISTANCE * refDistance(v));
}
function pitchOf(v, count) {
    const gap = clamp(num(v.gap, 20), 4, 80);
    const sweep = SWEEP_MIN + (gap - 4) / 76 * (SWEEP_MAX - SWEEP_MIN);
    return 2 * sweep * DEG / Math.max(1, count);
}
function radiusOf(v) {
    return clamp(num(v.diameter, 2500) / 2, RADIUS_MIN, RADIUS_MAX);
}
function stepsPerLoop(v, count) {
    return pick(v.movement, 'boomerang') === 'boomerang' ? 2 : Math.max(1, count);
}
function motionOf(v, count, ctx) {
    const step = Math.max(0.001, ctx.duration) / stepsPerLoop(v, count);
    const pause = Math.min(step, Math.max(0, num(v.pause, 0.25)));
    const stagger = Math.max(0, num(v.stagger, 0.05));
    return {
        step,
        stagger,
        action: Math.max(0.01, step - pause - (Math.max(1, count) - 1) * stagger)
    };
}
function staggerOrder(slot, count, dir, mode) {
    const last = Math.max(1, count - 1);
    let order = dir > 0 ? count - 1 - slot : slot;
    if (mode === 'pull') order = last - order;
    return order;
}
function arcOf(v, count) {
    const n = Math.max(1, Math.round(count));
    return {
        count: n,
        pitch: pitchOf(v, n),
        radius: radiusOf(v),
        dir: pick(v.direction, 'forward') === 'forward' ? -1 : 1,
        centre: (n - 1) / 2
    };
}
function angleAt(index, frame, arc, v, ctx) {
    const m = motionOf(v, arc.count, ctx);
    const t = frame / Math.max(1, ctx.totalFrames) * Math.max(0.001, ctx.duration);
    const slot = index;
    const delay = staggerOrder(slot, arc.count, arc.dir, pick(v.staggerMode, 'pull')) * m.stagger;
    const shaped = (u)=>ctx.ease(clamp(u, 0, 1));
    if (pick(v.movement, 'boomerang') === 'boomerang') {
        const loop = Math.max(0.1, ctx.duration);
        const u = (t / loop % 1 + 1) % 1;
        const out = u < 0.5;
        const local = (out ? u : u - 0.5) * loop;
        const swing = shaped((local - delay) / m.action);
        const offset = out ? -arc.dir * arc.pitch * swing : -arc.dir * arc.pitch * (1 - swing);
        return (slot - arc.centre) * arc.pitch + offset;
    }
    const p = Math.floor(t / m.step);
    const within = t - p * m.step;
    const advance = arc.dir * (p + shaped((within - delay) / Math.min(m.action, m.step)));
    const span = arc.count * arc.pitch;
    const raw = (slot - arc.centre - advance) * arc.pitch;
    return raw - span * Math.round(raw / span);
}
const arc = {
    meta: {
        id: 'arc-01',
        name: 'Arc 01',
        group: 'Ferris',
        isNew: true,
        repeatAssets: true,
        cardAspect: 5 / 7,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.8,
                0,
                0.2,
                1
            ]
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 1,
            max: 24,
            step: 1,
            default: 8,
            section: 'Layout'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 20,
            section: 'Layout',
            description: 'How much of the arc the row spans — 4 is a 55° sweep and 80 a 105° one, shared out between the cards.'
        },
        {
            key: 'cardSize',
            label: 'Card Size',
            type: 'slider',
            min: 50,
            max: 500,
            step: 10,
            default: 500,
            section: 'Layout'
        },
        {
            key: 'diameter',
            label: 'Diameter',
            type: 'slider',
            min: 1200,
            max: 5000,
            step: 20,
            default: 2500,
            section: 'Layout',
            description: 'The wheel the cards are glued to. Large values flatten the hill they ride over; small ones curl it.'
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 10,
            max: 300,
            step: 0.1,
            default: 100,
            section: 'Depth',
            unit: '%',
            precision: 1
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 10,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'movement',
            label: 'Movement',
            type: 'pills',
            options: [
                'normal',
                'boomerang'
            ],
            default: 'boomerang',
            section: 'Motion',
            description: 'Normal deals the cards past in one direction; Boomerang swings the row out by one card and back.'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'pause',
            label: 'Pause',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.01,
            default: 0.25,
            section: 'Motion',
            unit: 's',
            precision: 2,
            description: 'Held at the end of each step, in seconds — what makes the row settle rather than drift.'
        },
        {
            key: 'stagger',
            label: 'Stagger',
            type: 'slider',
            min: 0,
            max: 0.15,
            step: 0.01,
            default: 0.05,
            section: 'Motion',
            unit: 's',
            precision: 2,
            description: 'Delay from one end of the row to the other, so the advance ripples across it.'
        },
        {
            key: 'staggerMode',
            label: 'Mode',
            type: 'pills',
            options: [
                'pull',
                'push'
            ],
            default: 'pull',
            section: 'Motion'
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const a = arcOf(v, count);
        const k = unitScale(v, ctx);
        const aspect = cardAspectOf(ctx);
        const angle = angleAt(index, frame, a, v, ctx);
        const x = a.radius * Math.sin(angle);
        const drop = a.radius * (1 - Math.cos(angle));
        const size = Math.max(1, num(v.cardSize, 500));
        return {
            x: x * k,
            y: drop * k,
            rotation: angle,
            scale: size * Math.max(1, aspect) * k / BASE,
            alpha: Math.abs(angle) <= VISIBLE_LIMIT ? 1 : 0,
            depth: clamp(0.5 + Math.cos(angle) * 0.5, 0, 1)
        };
    }
};
const NATURAL = {
    id: 'custom',
    bezier: [
        0.8,
        0,
        0.2,
        1
    ]
};
const LINEAR = {
    id: 'linear'
};
const arcVariants = [
    arc,
    variant(arc, 'arc-02', 'Arc 02', {
        movement: 'normal'
    }, NATURAL),
    variant(arc, 'arc-03', 'Arc 03', {
        movement: 'normal',
        pause: 0,
        stagger: 0
    }, LINEAR)
];

Object.assign(exports,{arcVariants});
},
"templates/orbit":(require,exports)=>{
const { loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const orbit = {
    meta: {
        id: 'orbit-01',
        name: 'Orbit 01',
        group: 'Orbit',
        defaultEasing: {
            id: 'flow'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 12,
            step: 1,
            default: 4
        },
        {
            key: 'radiusX',
            label: 'Radius X',
            type: 'slider',
            min: 0,
            max: 700,
            step: 1,
            default: 330
        },
        {
            key: 'radiusY',
            label: 'Radius Y',
            type: 'slider',
            min: 0,
            max: 700,
            step: 1,
            default: 40
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 800,
            step: 1,
            default: 330
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 8
        },
        {
            key: 'bigScale',
            label: 'Big Scale',
            type: 'slider',
            min: 100,
            max: 220,
            step: 1,
            default: 140
        },
        {
            key: 'depthShrink',
            label: 'Depth Shrink',
            type: 'slider',
            min: 0,
            max: 90,
            step: 1,
            default: 45
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.1,
            default: 0.3
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 25
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'reverse' ? -1 : 1;
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir);
        const ang = (index - phase) / count * Math.PI * 2;
        const x = Math.sin(ang) * v.radiusX;
        const y = Math.cos(ang) * v.radiusY;
        const depthNorm = (Math.cos(ang) + 1) / 2;
        const featured = Math.max(0, depthNorm * 2 - 1);
        const shrink = 1 - v.depthShrink / 100 * (1 - depthNorm);
        const scale = v.cardSize / BASE * shrink * (1 + (v.bigScale / 100 - 1) * featured);
        const alpha = 1 - v.fade / 100 * (1 - depthNorm);
        return {
            x: x + v.offset.x,
            y: y + v.offset.y,
            scale,
            rotation: 0,
            alpha,
            depth: depthNorm
        };
    }
};
const orbitVariants = [
    orbit,
    variant(orbit, 'orbit-02', 'Orbit 02', {
        radiusX: 40,
        radiusY: 300,
        count: 3,
        bigScale: 150,
        speed: 0.25
    }),
    variant(orbit, 'orbit-03', 'Orbit 03', {
        radiusX: 300,
        radiusY: 300,
        count: 8,
        cardSize: 150,
        bigScale: 110,
        depthShrink: 25,
        fade: 10,
        speed: 0.5
    })
].map((template)=>({
        ...template,
        meta: {
            ...template.meta,
            catalogHidden: [
                'orbit-01',
                'orbit-03'
            ].includes(template.meta.id)
        }
    }));

Object.assign(exports,{orbitVariants});
},
"templates/orbit3d":(require,exports)=>{
const { TAU, clamp, loopCycles, smooth }=require("lib/motion");
const { DEG, multiplyQuaternion, quaternionFromEuler }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
const CARD = 100;
const HALF_CARD = CARD / 2;
const TAN_MIN = Math.tan(5 * DEG);
const TAN_MAX = Math.tan(60 * DEG);
const REF_DISTANCE = 247;
const ZOOM_BASE = 1.05;
const ZOOM_SPAN = 2.15;
const BOARD_CROP = 0.4675;
const num = (value, fallback = 0)=>typeof value === 'number' && Number.isFinite(value) ? value : fallback;
const pick = (value, fallback)=>typeof value === 'string' ? value : fallback;
function cardAspectOf(ctx) {
    return Math.max(0.05, num(ctx.cardAspect, 1));
}
function fovFor(v) {
    const t = TAN_MIN + clamp(num(v.perspective, 312), 0, 2000) / 1000 * (TAN_MAX - TAN_MIN);
    return 2 * Math.atan(t) / DEG;
}
function viewFovFor(v) {
    return 2 * Math.atan(BOARD_CROP * Math.tan(fovFor(v) * DEG / 2)) / DEG;
}
function refDistance(v) {
    return REF_DISTANCE * 100 / clamp(num(v.zoom, 100), 5, 1000);
}
function zoomFactor(v) {
    const c = refDistance(v) / 1000 * 3;
    return c <= 0.02 ? 0.35 : ZOOM_BASE + (c - 0.02) / 0.98 * ZOOM_SPAN;
}
const rotateX = (p, a)=>{
    const c = Math.cos(a), s = Math.sin(a);
    return {
        x: p.x,
        y: p.y * c - p.z * s,
        z: p.y * s + p.z * c
    };
};
const rotateY = (p, a)=>{
    const c = Math.cos(a), s = Math.sin(a);
    return {
        x: p.x * c + p.z * s,
        y: p.y,
        z: -p.x * s + p.z * c
    };
};
const rotateZ = (p, a)=>{
    const c = Math.cos(a), s = Math.sin(a);
    return {
        x: p.x * c - p.y * s,
        y: p.x * s + p.y * c,
        z: p.z
    };
};
function rigPoint(p, v) {
    return rotateX(rotateY(rotateZ(p, num(v.ringRoll) * DEG), num(v.ringYaw) * DEG), num(v.tiltX) * DEG);
}
function rigQuaternion(v) {
    return quaternionFromEuler(num(v.tiltX) * DEG, num(v.ringYaw) * DEG, num(v.ringRoll) * DEG);
}
function wrapAngle(a) {
    const t = (a + Math.PI) % TAU;
    return (t < 0 ? t + TAU : t) - Math.PI;
}
function rotateVectorByQuaternion(q, p) {
    const { x, y, z, w } = q;
    const tx = 2 * (y * p.z - z * p.y);
    const ty = 2 * (z * p.x - x * p.z);
    const tz = 2 * (x * p.y - y * p.x);
    return {
        x: p.x + w * tx + (y * tz - z * ty),
        y: p.y + w * ty + (z * tx - x * tz),
        z: p.z + w * tz + (x * ty - y * tx)
    };
}
function ringOf(v, count, ctx) {
    const n = Math.max(3, Math.round(count));
    const aspect = cardAspectOf(ctx);
    const rot = num(v.cardRotation) * DEG;
    const extent = Math.abs(CARD * aspect * Math.cos(rot)) + Math.abs(CARD * Math.sin(rot));
    const wrap = pick(v.surface, 'cylinder') === 'cylinder';
    const perUnit = wrap ? TAU / n : 2 * Math.tan(Math.PI / n);
    const W = extent / perUnit;
    const R = W + Math.max(0, num(v.diameter, 0)) / 2;
    const spacing = Math.max(0.05, 1 + num(v.gap, 6) / 100);
    const cardScale = clamp(perUnit * R / (extent * spacing), 0.05, 8);
    const frame = W * zoomFactor(v);
    const fov = fovFor(v);
    const dist = frame / Math.tan(fov * DEG / 2);
    return {
        n,
        aspect,
        extent,
        wrap,
        perUnit,
        W,
        R,
        cardScale,
        dist,
        frame,
        half: frame * BOARD_CROP,
        panX: -(num(v.offset?.x) / 100) * frame,
        panY: num(v.offset?.y) / 100 * frame
    };
}
function unitScale(ring, ctx) {
    return ctx.height / 2 / Math.max(1e-6, ring.half);
}
function spinAt(frame, v, n, ctx) {
    const dir = pick(v.direction, 'reverse') === 'forward' ? 1 : -1;
    const slots = Math.abs(loopCycles(num(v.speed, 1), ctx.duration, n));
    const p = frame / Math.max(1, ctx.totalFrames) * slots;
    const move = Math.max(0.01, 1 - clamp(num(v.hold) / 100, 0, 0.9));
    const stepped = Math.floor(p) + ctx.ease(Math.min(1, (p - Math.floor(p)) / move));
    return dir * stepped * (TAU / n);
}
function styleOf(v, ring, spin) {
    const style = pick(v.style, 'stream');
    const pulse = style === 'bloom' ? 1 + num(v.pulse, 15) / 100 * Math.sin(spin) : 1;
    return {
        width: ring.R * (style === 'showcase' ? num(v.spread, 100) / 100 : 1) * pulse,
        depth: ring.R * pulse,
        curve: style === 'bloom' ? num(v.curve) / 100 * ring.R * 0.28 : 0
    };
}
function slotAt(index, ring, v, spin) {
    const theta = index / ring.n * TAU + spin;
    const flipped = pick(v.flip, 'no') === 'yes';
    const face = theta + (flipped ? Math.PI : 0);
    const tiltDeg = num(v.cardTilt);
    const tilt = tiltDeg * DEG;
    const sinT = Math.sin(tilt), cosT = Math.cos(tilt);
    const pivot = (tiltDeg >= 0 ? -HALF_CARD : HALF_CARD) * ring.cardScale;
    const shape = styleOf(v, ring, spin);
    const cardQ = quaternionFromEuler(tilt, 0, num(v.cardRotation) * DEG);
    if (pick(v.facing, 'ring') === 'camera') {
        const point = rigPoint({
            x: Math.sin(theta) * shape.width,
            y: shape.curve,
            z: Math.cos(theta) * shape.depth
        }, v);
        return {
            point: {
                x: point.x,
                y: point.y + pivot * (1 - cosT),
                z: point.z - pivot * sinT
            },
            quaternion: cardQ,
            outward: rotateVectorByQuaternion(cardQ, {
                x: 0,
                y: 0,
                z: 1
            })
        };
    }
    const quaternion = multiplyQuaternion(rigQuaternion(v), multiplyQuaternion(quaternionFromEuler(0, face, 0), cardQ));
    const local = {
        x: Math.sin(theta) * shape.width - pivot * sinT * Math.sin(face),
        y: shape.curve + pivot * (1 - cosT),
        z: Math.cos(theta) * shape.depth - pivot * sinT * Math.cos(face)
    };
    return {
        point: rigPoint(local, v),
        quaternion,
        outward: rotateVectorByQuaternion(quaternion, {
            x: 0,
            y: 0,
            z: 1
        })
    };
}
function slotZ(index, ring, v, spin) {
    const theta = index / ring.n * TAU + spin;
    const tiltDeg = num(v.cardTilt);
    const tilt = tiltDeg * DEG;
    const sinT = Math.sin(tilt), cosT = Math.cos(tilt);
    const pivot = (tiltDeg >= 0 ? -HALF_CARD : HALF_CARD) * ring.cardScale;
    const shape = styleOf(v, ring, spin);
    const face = theta + (pick(v.flip, 'no') === 'yes' ? Math.PI : 0);
    if (pick(v.facing, 'ring') === 'camera') {
        return rigPoint({
            x: Math.sin(theta) * shape.width,
            y: shape.curve,
            z: Math.cos(theta) * shape.depth
        }, v).z - pivot * sinT;
    }
    return rigPoint({
        x: Math.sin(theta) * shape.width - pivot * sinT * Math.sin(face),
        y: shape.curve + pivot * (1 - cosT),
        z: Math.cos(theta) * shape.depth - pivot * sinT * Math.cos(face)
    }, v).z;
}
function depthsOf(ring, v, spin, count) {
    let lo = Infinity, hi = -Infinity, near = 0;
    const n = Math.max(1, Math.round(count));
    for(let i = 0; i < n; i++){
        const z = slotZ(i, ring, v, spin);
        if (z < lo) lo = z;
        if (z > hi) {
            hi = z;
            near = i;
        }
    }
    return {
        lo,
        hi,
        near,
        mid: (lo + hi) / 2
    };
}
function depthFraction(z, d) {
    const span = d.hi - d.lo;
    return span < 1e-6 ? 0 : clamp((d.hi - z) / span, 0, 1);
}
function viewFade(t, v) {
    const n = clamp(num(v.fade, 35) / 100, 0, 1);
    if (n === 0) return 1;
    return clamp(1 - Math.acos(1 - 2 * t) / Math.PI * (1 + n * n * 20) * n, 0, 1);
}
function contrastScale(t, v) {
    const c = Math.max(0, num(v.scaleContrast));
    return c <= 0 ? 1 : 1 + (1 / (1 + c / 100) - 1) * t;
}
function facingAlpha(slot, ring, v, z, d) {
    const front = pick(v.frontface, 'show') !== 'hide';
    const back = pick(v.backface, 'show') !== 'hide';
    if (front && back) return 1;
    if (!front && !back) return 0;
    if (pick(v.facing, 'ring') === 'camera') {
        const nearer = z > d.mid;
        return (front ? nearer : !nearer) ? 1 : 0;
    }
    const view = {
        x: ring.panX - slot.point.x,
        y: ring.panY - slot.point.y,
        z: ring.dist - slot.point.z
    };
    const len = Math.hypot(view.x, view.y, view.z) || 1;
    const towards = (slot.outward.x * view.x + slot.outward.y * view.y + slot.outward.z * view.z) / len;
    return smooth(clamp((front ? towards : -towards) / 0.06, 0, 1));
}
function bendOf(ring, v) {
    const sign = pick(v.flip, 'no') === 'yes' ? -1 : 1;
    const hug = ring.wrap ? ring.R * (1 - Math.cos(ring.extent / (2 * ring.R))) / (CARD * ring.aspect) : 0;
    const extra = clamp(num(v.cardBend) / 100, -0.45, 0.45);
    return clamp(sign * (extra - hug), -0.45, 0.45);
}
function cameraFor(v, ctx) {
    const ring = ringOf(v, num(v.count, 20), ctx);
    const k = unitScale(ring, ctx);
    return {
        fov: viewFovFor(v),
        position: {
            x: ring.panX * k,
            y: -ring.panY * k,
            z: ring.dist * k
        },
        target: {
            x: ring.panX * k,
            y: -ring.panY * k,
            z: 0
        },
        near: Math.max(0.1, 0.01 * ring.dist * k),
        far: (ring.dist + 6 * ring.W) * k
    };
}
const ring3d = {
    meta: {
        id: 'orbit-3d-01',
        name: 'Ring Stream',
        group: 'Orbit',
        isNew: true,
        defaultEasing: {
            id: 'linear'
        },
        engine: 'webgl',
        catalog3d: true,
        repeatAssets: true
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 40,
            step: 1,
            default: 20,
            section: 'Layout'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: -50,
            max: 200,
            step: 1,
            default: 6,
            section: 'Layout',
            unit: '%',
            description: 'Space between neighbours, as a share of the card. The ring keeps its size and the cards shrink inside their slots; below 0 they overlap.'
        },
        {
            key: 'diameter',
            label: 'Diameter',
            type: 'slider',
            min: 0,
            max: 1000,
            step: 1,
            default: 0,
            section: 'Layout',
            description: 'Pushes the ring outward. The slots grow with it, so the cards grow to match and the gaps stay honest.'
        },
        {
            key: 'cardRotation',
            label: 'Rotation',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0,
            section: 'Layout',
            unit: '°',
            description: 'Spins each card in its own plane. At ±90 a ring of portraits becomes a ring of landscapes.'
        },
        {
            key: 'surface',
            label: 'Surface',
            type: 'pills',
            options: [
                'flat',
                'cylinder'
            ],
            default: 'cylinder',
            section: 'Depth',
            description: 'Wrap curves each card around the ring it sits on, by exactly the arc its own slot spans.'
        },
        {
            key: 'facing',
            label: 'Face',
            type: 'pills',
            options: [
                'ring',
                'camera'
            ],
            default: 'ring',
            section: 'Depth',
            description: 'Cover turns each card outward along the ring; Billboard keeps it square to the viewer.'
        },
        {
            key: 'cardTilt',
            label: 'Bloom',
            type: 'slider',
            min: -90,
            max: 90,
            step: 1,
            default: 0,
            section: 'Depth',
            unit: '°',
            description: 'Leans every card out of the ring plane about its own edge — positive fans them outward like a crown.'
        },
        {
            key: 'cardBend',
            label: 'Card Bend',
            type: 'slider',
            min: -45,
            max: 45,
            step: 0.5,
            default: 0,
            section: 'Depth',
            unit: '%',
            precision: 1,
            description: 'Curls each image on top of Surface — positive cups it inward toward the ring, negative bows it outward at you. At 0 the card follows the ring exactly.'
        },
        {
            key: 'flip',
            label: 'Flip',
            type: 'toggle',
            options: [
                'no',
                'yes'
            ],
            default: 'no',
            section: 'Depth',
            description: 'Turns every card to show its reverse and inverts the wrap with it. What a ring filmed from the inside needs.'
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 10,
            max: 300,
            step: 0.1,
            default: 100,
            section: 'Depth',
            unit: '%',
            precision: 1,
            description: 'Moves the camera itself, at the same Perspective — a different move than widening the lens.'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 2000,
            step: 1,
            default: 312,
            section: 'Depth',
            description: 'The lens: 0 is a 10° telephoto, 1000 a 120° wide angle. Changes the keystone without changing how big a face-on card reads.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            max: 100,
            default: {
                x: 0,
                y: 0
            },
            section: 'Depth',
            description: 'Pans the camera rather than the ring, as a share of the frame — the ring keeps its own lens axis and simply sits off centre.'
        },
        {
            key: 'tiltX',
            label: 'Rotation X',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: -12,
            section: 'Depth',
            unit: '°'
        },
        {
            key: 'ringYaw',
            label: 'Rotation Y',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: -13,
            section: 'Depth',
            unit: '°'
        },
        {
            key: 'ringRoll',
            label: 'Rotation Z',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 55,
            section: 'Depth',
            unit: '°'
        },
        {
            key: 'scaleContrast',
            label: 'Contrast',
            type: 'slider',
            min: 0,
            max: 500,
            step: 1,
            default: 0,
            section: 'Depth',
            unit: '%',
            description: 'Shrinks the far cards, so a near one reads much bigger than its twin across the ring.'
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 35,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'fadeMode',
            label: 'Fade Mode',
            type: 'pills',
            options: [
                'solid',
                'alpha'
            ],
            default: 'alpha',
            section: 'Finish',
            description: 'Solid darkens the far arc and keeps it opaque; alpha makes it see-through.'
        },
        {
            key: 'frontface',
            label: 'Frontface',
            type: 'toggle',
            options: [
                'show',
                'hide'
            ],
            default: 'show',
            section: 'Finish'
        },
        {
            key: 'backface',
            label: 'Backface',
            type: 'toggle',
            options: [
                'show',
                'hide'
            ],
            default: 'show',
            section: 'Finish',
            description: 'Hiding it drops the arc that is facing away, leaving only the cards you can read.'
        },
        {
            key: 'isolated',
            label: 'Isolation',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Finish',
            description: 'Draws only the card nearest the camera.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 10,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'shadow',
            label: 'Shadow',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'off',
            section: 'Finish'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'reverse',
            section: 'Motion'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.05,
            default: 1,
            section: 'Motion',
            unit: '×',
            precision: 2,
            description: 'Cards per second. The clip always closes on a whole number of turns.'
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 60,
            step: 0.5,
            default: 0,
            section: 'Motion',
            unit: '%',
            precision: 1,
            description: 'How much of each card-to-card step is spent stopped. Pairs with a shaped curve to make the ring index rather than spin.'
        },
        {
            key: 'style',
            label: 'Style',
            type: 'pills',
            options: [
                'stream',
                'showcase',
                'bloom'
            ],
            default: 'stream',
            section: 'Layout',
            advanced: true
        },
        {
            key: 'spread',
            label: 'Ring Width',
            type: 'slider',
            min: 55,
            max: 135,
            step: 1,
            default: 100,
            section: 'Layout',
            unit: '%',
            visibleWhen: {
                key: 'style',
                equals: 'showcase'
            }
        },
        {
            key: 'pulse',
            label: 'Pulse',
            type: 'slider',
            min: 0,
            max: 35,
            step: 1,
            default: 15,
            section: 'Motion',
            unit: '%',
            visibleWhen: {
                key: 'style',
                equals: 'bloom'
            }
        },
        {
            key: 'curve',
            label: 'Curve',
            type: 'slider',
            min: -100,
            max: 100,
            step: 1,
            default: 0,
            section: 'Depth',
            unit: '%',
            visibleWhen: {
                key: 'style',
                equals: 'bloom'
            }
        }
    ],
    camera: cameraFor,
    transform3d: (frame, index, count, v, ctx)=>{
        const ring = ringOf(v, count, ctx);
        const k = unitScale(ring, ctx);
        const spin = spinAt(frame, v, ring.n, ctx);
        const slot = slotAt(index, ring, v, spin);
        const depths = depthsOf(ring, v, spin, count);
        const t = depthFraction(slot.point.z, depths);
        const fade = viewFade(t, v);
        const alphaFade = pick(v.fadeMode, 'alpha') === 'alpha';
        const shown = pick(v.isolated, 'off') === 'on' && index !== depths.near ? 0 : facingAlpha(slot, ring, v, slot.point.z, depths);
        const next = slotAt(index, ring, v, spinAt(frame + 1, v, ring.n, ctx));
        return {
            x: slot.point.x * k,
            y: -slot.point.y * k,
            z: slot.point.z * k,
            quaternion: slot.quaternion,
            scale: CARD * ring.cardScale * contrastScale(t, v) * k * Math.max(1, ring.aspect) / BASE,
            alpha: shown * (alphaFade ? fade : 1),
            dim: alphaFade ? 0 : 1 - fade,
            bend: bendOf(ring, v),
            thickness: 0,
            shadowStrength: pick(v.shadow, 'off') === 'on' ? 1 : 0,
            velocity: {
                x: (next.point.x - slot.point.x) * k * ctx.fps,
                y: -(next.point.y - slot.point.y) * k * ctx.fps,
                z: (next.point.z - slot.point.z) * k * ctx.fps
            }
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const ring = ringOf(v, count, ctx);
        const k = unitScale(ring, ctx);
        const spin = spinAt(frame, v, ring.n, ctx);
        const slot = slotAt(index, ring, v, spin);
        const depths = depthsOf(ring, v, spin, count);
        const t = depthFraction(slot.point.z, depths);
        const fade = viewFade(t, v);
        const alphaFade = pick(v.fadeMode, 'alpha') === 'alpha';
        const shown = pick(v.isolated, 'off') === 'on' && index !== depths.near ? 0 : facingAlpha(slot, ring, v, slot.point.z, depths);
        const NEAR_FLOOR = 0.25;
        const behind = slot.point.z >= ring.dist * (1 - NEAR_FLOOR);
        const f = ring.dist / Math.max(ring.dist * NEAR_FLOOR, ring.dist - slot.point.z);
        const u = rotateVectorByQuaternion(slot.quaternion, {
            x: 1,
            y: 0,
            z: 0
        });
        const w = rotateVectorByQuaternion(slot.quaternion, {
            x: 0,
            y: 1,
            z: 0
        });
        const ax = u.x, ay = -u.y;
        const bx = w.x, by = -w.y;
        const rotation = Math.atan2(ay, ax);
        const skewX = wrapAngle(rotation - Math.atan2(-bx, by));
        const scale = CARD * ring.cardScale * contrastScale(t, v) * k * Math.max(1, ring.aspect) / BASE;
        return {
            x: (slot.point.x - ring.panX) * f * k,
            y: -(slot.point.y - ring.panY) * f * k,
            scale: behind ? 0 : scale * f,
            scaleX: Math.hypot(ax, ay),
            scaleY: Math.hypot(bx, by),
            rotation,
            skewX,
            alpha: behind ? 0 : shown * (alphaFade ? fade : 1),
            dim: alphaFade ? 0 : 1 - fade,
            depth: clamp(0.5 + slot.point.z / (4 * Math.max(1, ring.R)), 0, 1)
        };
    }
};
const LINEAR = {
    id: 'linear'
};
const NATURAL = {
    id: 'custom',
    bezier: [
        0.8,
        0,
        0.2,
        1
    ]
};
const GLIDE = {
    id: 'custom',
    bezier: [
        0.85,
        0.15,
        0.15,
        0.85
    ]
};
const SQUARE = {
    cardAspect: 1
};
const PORTRAIT = {
    cardAspect: 0.8
};
const HIDDEN_CATALOG_IDS = new Set([
    'orbit-3d-02',
    'orbit-3d-07',
    'orbit-3d-08',
    'orbit-3d-10',
    'orbit-3d-18',
    'orbit-3d-25',
    'orbit-3d-27'
]);
const orbit3dVariants = [
    variant(ring3d, 'orbit-3d-01', 'Ring Stream', {
        count: 12,
        gap: 39,
        surface: 'cylinder',
        facing: 'ring',
        fade: 15,
        fadeMode: 'solid',
        tiltX: -8,
        ringYaw: 0,
        ringRoll: 0,
        perspective: 61,
        zoom: 182.7,
        cornerRadius: 3,
        shadow: 'on',
        speed: 0.3,
        direction: 'forward'
    }, LINEAR),
    variant(ring3d, 'orbit-3d-02', 'Orbit Showcase', {
        style: 'showcase',
        spread: 92,
        count: 10,
        gap: 39,
        surface: 'flat',
        facing: 'ring',
        fade: 15,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        perspective: 81,
        zoom: 118.2,
        cornerRadius: 3,
        shadow: 'on',
        speed: 0.25,
        direction: 'forward'
    }, LINEAR),
    variant(ring3d, 'orbit-3d-03', 'Orbit Bloom', {
        style: 'bloom',
        pulse: 16,
        count: 8,
        gap: 39,
        surface: 'flat',
        facing: 'ring',
        fade: 45,
        fadeMode: 'solid',
        tiltX: -29,
        ringYaw: 0,
        ringRoll: 0,
        perspective: 76,
        zoom: 83,
        cornerRadius: 3,
        shadow: 'on',
        speed: 0.3,
        direction: 'forward'
    }, LINEAR),
    variant(ring3d, 'orbit-3d-04', 'Ring Pure 01', {
        count: 18,
        gap: 35,
        surface: 'cylinder',
        facing: 'ring',
        fade: 30,
        fadeMode: 'solid',
        tiltX: -10,
        ringYaw: -10,
        ringRoll: 50,
        zoom: 100,
        perspective: 300,
        speed: 0.9
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-05', 'Ring Pure 02', {
        count: 6,
        gap: 15,
        surface: 'cylinder',
        facing: 'ring',
        fade: 15,
        fadeMode: 'solid',
        tiltX: -10,
        ringYaw: -10,
        ringRoll: 50,
        zoom: 75,
        perspective: 500,
        speed: 0.3
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-06', 'Ring Pure 03', {
        count: 9,
        gap: 15,
        surface: 'cylinder',
        facing: 'ring',
        fade: 15,
        fadeMode: 'solid',
        tiltX: -7,
        ringYaw: 0,
        ringRoll: 0,
        offset: {
            x: 0,
            y: 4
        },
        zoom: 75,
        perspective: 500,
        speed: 0.5
    }, GLIDE, SQUARE),
    variant(ring3d, 'orbit-3d-07', 'Ring Pure 04', {
        count: 18,
        gap: 15,
        surface: 'cylinder',
        facing: 'ring',
        fade: 15,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 100,
        perspective: 500,
        speed: 0.5
    }, NATURAL, SQUARE),
    variant(ring3d, 'orbit-3d-08', 'Ring Pure 05', {
        count: 12,
        gap: 15,
        diameter: 120,
        surface: 'cylinder',
        facing: 'ring',
        fade: 15,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 100,
        perspective: 500,
        speed: 0.35
    }, NATURAL, SQUARE),
    variant(ring3d, 'orbit-3d-09', 'Ring Pure 06', {
        count: 18,
        gap: 0,
        diameter: 120,
        cardRotation: 90,
        surface: 'cylinder',
        facing: 'ring',
        fade: 15,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: -90,
        zoom: 65,
        perspective: 300,
        speed: 0.5,
        direction: 'forward',
        cornerRadius: 0
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-10', 'Ring Carousel 01', {
        count: 18,
        gap: 35,
        surface: 'flat',
        facing: 'camera',
        fade: 30,
        fadeMode: 'solid',
        tiltX: -10,
        ringYaw: -10,
        ringRoll: 50,
        zoom: 100,
        perspective: 300,
        speed: 0.9
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-11', 'Ring Carousel 02', {
        count: 9,
        gap: 15,
        surface: 'flat',
        facing: 'camera',
        fade: 15,
        fadeMode: 'solid',
        tiltX: -10,
        ringYaw: -10,
        ringRoll: 50,
        zoom: 75,
        perspective: 500,
        speed: 0.45
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-12', 'Ring Carousel 03', {
        count: 6,
        gap: 15,
        surface: 'flat',
        facing: 'camera',
        fade: 15,
        fadeMode: 'solid',
        scaleContrast: 50,
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 56,
        zoom: 50,
        perspective: 500,
        speed: 0.55,
        hold: 13.5
    }, NATURAL, SQUARE),
    variant(ring3d, 'orbit-3d-13', 'Ring Carousel 04', {
        count: 20,
        gap: -50,
        surface: 'flat',
        facing: 'camera',
        fade: 15,
        fadeMode: 'solid',
        scaleContrast: 200,
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 90,
        zoom: 41,
        perspective: 740,
        speed: 0.8,
        hold: 20
    }, NATURAL, SQUARE),
    variant(ring3d, 'orbit-3d-14', 'Ring Carousel 05', {
        count: 6,
        gap: -15,
        surface: 'flat',
        facing: 'camera',
        fade: 15,
        fadeMode: 'solid',
        scaleContrast: 200,
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 25,
        perspective: 0,
        speed: 0.8,
        hold: 20
    }, NATURAL, SQUARE),
    variant(ring3d, 'orbit-3d-15', 'Ring Lightroom 01', {
        count: 10,
        gap: 6,
        surface: 'cylinder',
        facing: 'ring',
        flip: 'yes',
        fade: 0,
        fadeMode: 'alpha',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 100,
        perspective: 1600,
        speed: 0.5
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-16', 'Ring Lightroom 02', {
        count: 10,
        gap: 6,
        cardRotation: -90,
        surface: 'flat',
        facing: 'ring',
        flip: 'yes',
        fade: 0,
        fadeMode: 'alpha',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 90,
        zoom: 110,
        perspective: 1500,
        speed: 0.5
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-17', 'Ring Lightroom 03', {
        count: 10,
        gap: 6,
        cardRotation: -90,
        surface: 'flat',
        facing: 'ring',
        flip: 'yes',
        fade: 0,
        fadeMode: 'alpha',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 51,
        zoom: 105,
        perspective: 1500,
        speed: 0.5,
        hold: 12.5
    }, GLIDE, SQUARE),
    variant(ring3d, 'orbit-3d-18', 'Ring Lightroom 04', {
        count: 24,
        gap: 0,
        diameter: 1000,
        surface: 'flat',
        facing: 'ring',
        flip: 'yes',
        fade: 0,
        fadeMode: 'alpha',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 25,
        perspective: 2000,
        speed: 0.8,
        cornerRadius: 0
    }, LINEAR, PORTRAIT),
    variant(ring3d, 'orbit-3d-19', 'Ring Lightroom 05', {
        count: 6,
        gap: 15,
        diameter: 120,
        surface: 'flat',
        facing: 'ring',
        flip: 'yes',
        backface: 'hide',
        fade: 0,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 125,
        perspective: 2000,
        speed: 0.35,
        direction: 'forward',
        cornerRadius: 0
    }, NATURAL, PORTRAIT),
    variant(ring3d, 'orbit-3d-20', 'Ring Lightroom 06', {
        count: 6,
        gap: 15,
        diameter: 120,
        cardRotation: 90,
        surface: 'flat',
        facing: 'ring',
        flip: 'yes',
        backface: 'hide',
        fade: 0,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: -90,
        zoom: 125,
        perspective: 2000,
        speed: 0.35,
        direction: 'forward',
        cornerRadius: 0
    }, NATURAL, PORTRAIT),
    variant(ring3d, 'orbit-3d-21', 'Ring Lightroom 07', {
        count: 12,
        gap: 15,
        diameter: 58,
        surface: 'flat',
        facing: 'ring',
        backface: 'hide',
        fade: 0,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 37,
        perspective: 2000,
        speed: 0.35,
        direction: 'forward',
        cornerRadius: 0
    }, NATURAL, PORTRAIT),
    variant(ring3d, 'orbit-3d-22', 'Ring Lightroom 08', {
        count: 12,
        gap: 15,
        diameter: 58,
        cardRotation: -90,
        surface: 'flat',
        facing: 'ring',
        backface: 'hide',
        fade: 0,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 90,
        zoom: 42,
        perspective: 2000,
        speed: 0.35,
        direction: 'forward',
        cornerRadius: 0
    }, NATURAL, PORTRAIT),
    variant(ring3d, 'orbit-3d-23', 'Ring Bloom 01', {
        count: 12,
        gap: 18,
        cardTilt: 15,
        surface: 'flat',
        facing: 'ring',
        fade: 25,
        fadeMode: 'solid',
        tiltX: 0,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 85.2,
        perspective: 610,
        speed: 0.6,
        hold: 12.5
    }, NATURAL, PORTRAIT),
    variant(ring3d, 'orbit-3d-24', 'Ring Bloom 02', {
        count: 12,
        gap: 0,
        surface: 'flat',
        facing: 'camera',
        fade: 0,
        fadeMode: 'alpha',
        scaleContrast: 200,
        tiltX: 0,
        ringYaw: 85,
        ringRoll: 90,
        offset: {
            x: -5,
            y: 0
        },
        zoom: 40,
        perspective: 2000,
        speed: 1.2
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-25', 'Ring Bloom 03', {
        count: 12,
        gap: 0,
        surface: 'flat',
        facing: 'camera',
        fade: 0,
        fadeMode: 'alpha',
        scaleContrast: 200,
        tiltX: 24,
        ringYaw: 75,
        ringRoll: 90,
        offset: {
            x: -5,
            y: 7
        },
        zoom: 40,
        perspective: 2000,
        speed: 1.2
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-26', 'Ring Bloom 04', {
        count: 12,
        gap: 0,
        cardTilt: -44,
        surface: 'flat',
        facing: 'camera',
        fade: 0,
        fadeMode: 'alpha',
        tiltX: 97,
        ringYaw: -40,
        ringRoll: 0,
        zoom: 55,
        perspective: 2000,
        speed: 1.2
    }, LINEAR, SQUARE),
    variant(ring3d, 'orbit-3d-27', 'Ring Bloom 05', {
        count: 16,
        gap: 49,
        surface: 'flat',
        facing: 'ring',
        fade: 0,
        fadeMode: 'alpha',
        tiltX: 90,
        ringYaw: 0,
        ringRoll: 0,
        zoom: 119.3,
        perspective: 610,
        speed: 1.35
    }, LINEAR, {
        cardAspect: 0.5625
    })
].map((template)=>({
        ...template,
        meta: {
            ...template.meta,
            catalogHidden: HIDDEN_CATALOG_IDS.has(template.meta.id)
        }
    }));

Object.assign(exports,{orbit3dVariants});
},
"templates/spin":(require,exports)=>{
const { TAU, loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
const spin = {
    meta: {
        id: 'orbit-spin-01',
        name: 'Spin 01',
        group: 'Orbit',
        defaultEasing: {
            id: 'linear'
        },
        cardAspect: 1
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 16,
            step: 1,
            default: 8
        },
        {
            key: 'width',
            label: 'Orbit Width',
            type: 'slider',
            min: 10,
            max: 150,
            step: 1,
            default: 70
        },
        {
            key: 'squash',
            label: 'Flatten',
            type: 'slider',
            min: 5,
            max: 100,
            step: 1,
            default: 35
        },
        {
            key: 'xCurve',
            label: 'Curve X',
            type: 'slider',
            min: -90,
            max: 90,
            step: 1,
            default: 63
        },
        {
            key: 'yCurve',
            label: 'Curve Y',
            type: 'slider',
            min: -90,
            max: 90,
            step: 1,
            default: -47
        },
        {
            key: 'path',
            label: 'Path',
            type: 'toggle',
            options: [
                'curved',
                'straight'
            ],
            default: 'curved'
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 800,
            step: 1,
            default: 200
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.1,
            default: 1.2
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 15
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'reverse' ? -1 : 1;
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir);
        const phi = (index - phase) / count * TAU;
        const a = Math.max(1, v.width / 100 * ctx.width / 2);
        const b = a * (v.squash / 100);
        const tilt = Math.atan2(ctx.height, ctx.width);
        const ex = Math.cos(phi) * a;
        const ey = Math.sin(phi) * b;
        const x0 = ex * Math.cos(tilt) - ey * Math.sin(tilt);
        const y0 = ex * Math.sin(tilt) + ey * Math.cos(tilt);
        const ax = -v.yCurve * DEG;
        const ay = v.xCurve * DEG;
        const y1 = y0 * Math.cos(ax);
        const z1 = y0 * Math.sin(ax);
        const x2 = x0 * Math.cos(ay) + z1 * Math.sin(ay);
        const z2 = -x0 * Math.sin(ay) + z1 * Math.cos(ay);
        const d = Math.max(ctx.width, ctx.height);
        const pf = d / Math.max(d - z2, d * 0.05);
        const dNorm = (Math.cos(phi) + 1) / 2;
        const sf = v.path === 'curved' ? 0.6 + 0.8 * dNorm : 1;
        return {
            x: x2 * pf + v.offset.x,
            y: y1 * pf + v.offset.y,
            scale: v.cardSize / BASE * sf * pf,
            rotation: 0,
            alpha: 1 - v.fade / 100 * (1 - dNorm),
            depth: (z2 / a + 1) / 2 + y1 / a * 0.1
        };
    }
};
const spinVariants = [
    spin,
    variant(spin, 'orbit-spin-02', 'Spin 02', {
        xCurve: 0,
        yCurve: -70,
        squash: 60,
        count: 10,
        cardSize: 160,
        speed: 0.8
    }),
    variant(spin, 'orbit-spin-03', 'Spin 03', {
        xCurve: -80,
        yCurve: -15,
        count: 6,
        cardSize: 300,
        width: 90,
        fade: 35
    })
];

Object.assign(exports,{spinVariants});
},
"templates/revolve":(require,exports)=>{
const { clamp, loopCycles, stepHold }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
function edgeFactors(theta, halfExtent, camera) {
    const s = Math.sin(theta);
    const near = camera / Math.max(1e-3, camera - s * halfExtent);
    const far = camera / Math.max(1e-3, camera + s * halfExtent);
    return {
        near,
        far
    };
}
const revolve = {
    meta: {
        id: 'revolve-01',
        name: 'Revolve 01',
        group: 'Revolve',
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.7,
                0.101,
                0.3,
                0.899
            ]
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'axis',
            label: 'Axis',
            type: 'pills',
            options: [
                'y',
                'x'
            ],
            default: 'y',
            section: 'Motion',
            description: 'y turns the card like a door; x tips it like a page.'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 12,
            step: 1,
            default: 4,
            description: 'Images in the pool. One half turn hands over to the next.'
        },
        {
            key: 'imageScale',
            label: 'Image Scale',
            type: 'slider',
            min: 20,
            max: 200,
            step: 1,
            default: 65,
            unit: '%',
            description: 'Card size as a share of the frame-covering size. 100 fills the frame.'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 50,
            description: 'Strength of the turn’s foreshortening. 0 is orthographic; higher brings the camera in.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 0
        },
        {
            key: 'stepTime',
            label: 'Step Time',
            type: 'slider',
            min: 0.3,
            max: 8,
            step: 0.05,
            default: 2,
            unit: 's',
            precision: 2,
            section: 'Motion',
            description: 'Seconds one half turn takes, hold included.'
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.05,
            default: 0,
            unit: 's',
            precision: 2,
            section: 'Motion',
            description: 'Beat the card rests on each image before turning.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const n = clamp(Math.round(count), 2, 12);
        const step = Math.max(0.05, v.stepTime);
        const holdFrac = clamp(v.hold / step, 0, 0.95);
        const turns = stepHold(frame / ctx.totalFrames * loopCycles(1 / step, ctx.duration, n), holdFrac, ctx.ease);
        const span = n * 180;
        const angle = (turns * 180 % span + span) % span;
        const shown = Math.floor((angle + 90) / 180) % n;
        if (shown !== index % n) {
            return {
                x: 0,
                y: 0,
                scale: 0,
                rotation: 0,
                alpha: 0,
                depth: -1
            };
        }
        const dir = v.direction === 'reverse' ? -1 : 1;
        const theta = (angle - shown * 180) * dir * DEG;
        const cos = Math.cos(theta);
        if (Math.abs(cos) < 1e-3) {
            return {
                x: 0,
                y: 0,
                scale: 0,
                rotation: 0,
                alpha: 0,
                depth: -1
            };
        }
        const aspect = Math.max(0.05, ctx.cardAspect ?? 3 / 4);
        const cover = Math.max(ctx.width / (BASE * aspect), ctx.height / BASE);
        const scale = cover * Math.max(0.1, v.imageScale / 100);
        const cardW = BASE * aspect * scale;
        const cardH = BASE * scale;
        const strength = clamp(v.perspective, 0, 100);
        const camera = strength > 1e-3 ? Math.max(cardW, cardH) * (100 / strength) : 1e9;
        const turningY = v.axis !== 'x';
        const halfExtent = (turningY ? cardW : cardH) / 2;
        const { near, far } = edgeFactors(theta, halfExtent, camera);
        const along = cos * (near + far) / 2;
        const across = Math.max(near, far);
        const ratio = Math.min(near, far) / across;
        const shift = cos * halfExtent * (near - far) / 2;
        const positiveTurn = Math.sin(theta) > 0;
        const receding = turningY ? positiveTurn ? 'right' : 'left' : positiveTurn ? 'bottom' : 'top';
        return {
            x: (turningY ? -shift : 0) + v.offset.x,
            y: (turningY ? 0 : -shift) + v.offset.y,
            scale,
            rotation: 0,
            alpha: 1,
            scaleX: turningY ? along : across,
            scaleY: turningY ? across : along,
            ...ratio < 0.999 ? {
                taper: {
                    edge: receding,
                    ratio
                }
            } : {},
            depth: 0
        };
    }
};
const revolveVariants = [
    revolve,
    variant(revolve, 'revolve-02', 'Revolve 02', {
        axis: 'x',
        direction: 'reverse',
        stepTime: 1.75
    }),
    variant(revolve, 'revolve-03', 'Revolve 03', {
        direction: 'reverse',
        imageScale: 60,
        stepTime: 3
    }, {
        id: 'linear'
    }),
    variant(revolve, 'revolve-04', 'Revolve 04', {
        axis: 'x',
        imageScale: 60,
        stepTime: 2.5
    }, {
        id: 'linear'
    })
];

Object.assign(exports,{revolveVariants});
},
"templates/stack":(require,exports)=>{
const { frac, clamp, smooth, loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const stack = {
    meta: {
        id: 'stack-01',
        name: 'Shuffle 01',
        group: 'Shuffle',
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'down',
                'up'
            ],
            default: 'down'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 20,
            step: 1,
            default: 6
        },
        {
            key: 'visible',
            label: 'Visible',
            type: 'slider',
            min: 2,
            max: 8,
            step: 1,
            default: 3
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 800,
            step: 1,
            default: 300
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 50,
            max: 300,
            step: 1,
            default: 100
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 1000,
            step: 1,
            default: 0
        },
        {
            key: 'stagger',
            label: 'Stagger',
            type: 'slider',
            min: 0,
            max: 0.5,
            step: 0.01,
            default: 0.14
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.1,
            default: 0.6
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const n = Math.max(1, Math.round(count));
        const dir = v.direction === 'up' ? -1 : 1;
        const sizeFactor = v.cardSize / BASE * ((v.zoom ?? 100) / 100);
        const stepY = v.cardSize * 0.31 + v.perspective * 0.30;
        const vis = Math.min(Math.round(v.visible), n);
        const pointer = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, n);
        const base = Math.floor(pointer);
        const s = frac(pointer);
        const exitFrac = 0.35;
        const fadeStart = 0.9, fadeWin = 1 - fadeStart;
        const stag = v.stagger;
        const L = ((index - base) % n + n) % n;
        let cs;
        if (L === 0) {
            cs = -clamp(s / exitFrac, 0, 1);
        } else {
            const d = (L - 1) * stag;
            const local = clamp((s - d) / Math.max(0.05, 1 - d), 0, 1);
            cs = L - ctx.ease(local);
        }
        let y, scale, alpha, depth;
        if (cs < 0) {
            const ex = -cs;
            alpha = ex < fadeStart ? 1 : 1 - smooth((ex - fadeStart) / fadeWin);
            y = dir * (ex * stepY);
            scale = sizeFactor * (1 + ex * 0.02);
            depth = 3000;
        } else if (cs <= vis) {
            scale = sizeFactor * (1 - cs * 0.07);
            y = dir * (-cs * stepY);
            alpha = 1;
            depth = 2000 - cs * 10;
        } else if (cs <= vis + 1) {
            const slot = Math.min(cs, vis);
            const ep = vis + 1 - cs;
            scale = sizeFactor * (1 - slot * 0.07);
            y = dir * (-slot * stepY);
            alpha = ep < fadeWin ? smooth(ep / fadeWin) : 1;
            depth = 2000 - slot * 10;
        } else {
            return {
                x: v.offset.x,
                y: v.offset.y,
                scale: 0,
                rotation: 0,
                alpha: 0,
                depth: -1
            };
        }
        return {
            x: v.offset.x,
            y: y + v.offset.y,
            scale,
            rotation: 0,
            alpha,
            depth
        };
    }
};
const stackVariants = [
    stack,
    variant(stack, 'stack-02', 'Shuffle 02', {
        visible: 4,
        stagger: 0.24,
        perspective: 0,
        speed: 0.4
    }),
    variant(stack, 'stack-03', 'Shuffle 03', {
        visible: 6,
        cardSize: 220,
        zoom: 180,
        cornerRadius: 0,
        perspective: 90,
        stagger: 0,
        speed: 0.85
    }),
    variant(stack, 'stack-04', 'Shuffle 04', {
        direction: 'up',
        visible: 6,
        cardSize: 220,
        zoom: 180,
        cornerRadius: 0,
        perspective: 90,
        stagger: 0,
        speed: 0.85
    })
];

Object.assign(exports,{stackVariants});
},
"templates/stories":(require,exports)=>{
const { loopCycles }=require("lib/motion");
const { cardPath }=require("lib/cardPath");
const { variant }=require("templates/variant");
const BASE = 340;
const stories = {
    meta: {
        id: 'stories-01',
        name: 'Spotlight 01',
        group: 'Spotlight',
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 1,
            max: 12,
            step: 1,
            default: 5
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 800,
            step: 1,
            default: 300
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 16
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 600,
            step: 1,
            default: 110
        },
        {
            key: 'bigScale',
            label: 'Big Scale',
            type: 'slider',
            min: 100,
            max: 240,
            step: 1,
            default: 170
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.1,
            default: 0.4
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 40
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'reverse' ? -1 : 1;
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir);
        const sizeFactor = v.cardSize / BASE;
        const p = cardPath({
            kind: 'line',
            index,
            count,
            phase,
            gap: 1,
            wrap: true
        });
        const spacing = (v.cardSize + v.gap) * sizeFactor;
        const scale = sizeFactor * (1 + (v.bigScale / 100 - 1) * p.featuredness);
        const alpha = 1 - v.fade / 100 * (1 - p.depthNorm);
        return {
            x: p.x * spacing + v.offset.x,
            y: v.offset.y,
            scale,
            rotation: 0,
            alpha,
            depth: p.depthNorm
        };
    }
};
const storiesVariants = [
    stories,
    variant(stories, 'stories-02', 'Spotlight 02', {
        gap: 30,
        bigScale: 210,
        fade: 65,
        cornerRadius: 24,
        speed: 0.3
    })
];

Object.assign(exports,{storiesVariants});
},
"templates/flicker":(require,exports)=>{
const { loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const flicker = {
    meta: {
        id: 'flicker-01',
        name: 'Pulse 01',
        group: 'Pulse',
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'pacing',
            label: 'Pacing',
            type: 'toggle',
            options: [
                'equal',
                'eased'
            ],
            default: 'equal'
        },
        {
            key: 'effect',
            label: 'Effect',
            type: 'pills',
            options: [
                'off',
                'scale',
                'drift'
            ],
            default: 'off'
        },
        {
            key: 'driftDir',
            label: 'Drift Dir',
            type: 'pills',
            options: [
                'up',
                'down',
                'left',
                'right'
            ],
            default: 'up'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 12,
            step: 1,
            default: 6
        },
        {
            key: 'fit',
            label: 'Fit',
            type: 'pills',
            options: [
                'card',
                'frame'
            ],
            default: 'card',
            section: 'Layout'
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 800,
            step: 1,
            default: 420,
            visibleWhen: {
                key: 'fit',
                equals: 'card'
            }
        },
        {
            key: 'frameSize',
            label: 'Frame Size',
            type: 'slider',
            min: 20,
            max: 160,
            step: 1,
            default: 100,
            unit: '%',
            visibleWhen: {
                key: 'fit',
                equals: 'frame'
            },
            description: '100% exactly covers the canvas.'
        },
        {
            key: 'driftAmount',
            label: 'Drift Amount',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 40
        },
        {
            key: 'scaleAmount',
            label: 'Scale Amount',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 12,
            unit: '%',
            visibleWhen: {
                key: 'effect',
                equals: 'scale'
            }
        },
        {
            key: 'scaleDir',
            label: 'Scale Dir',
            type: 'pills',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            visibleWhen: {
                key: 'effect',
                equals: 'scale'
            },
            description: 'forward grows the outgoing card, reverse shrinks it away.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 10
        },
        {
            key: 'speed',
            label: 'Cycles',
            type: 'slider',
            min: 0.2,
            max: 6,
            step: 0.1,
            default: 1.5
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count));
        const w = ((phase - index) % count + count) % count;
        let vis = Math.max(0, 1 - w) + Math.max(0, 1 - (count - w));
        vis = Math.min(1, vis);
        if (v.pacing === 'eased') vis = vis * vis * (3 - 2 * vis);
        const out = w < 1 ? w : 0;
        let dx = 0, dy = 0, scl = 1;
        if (v.effect === 'drift') {
            const d = out * v.driftAmount;
            if (v.driftDir === 'up') dy = -d;
            else if (v.driftDir === 'down') dy = d;
            else if (v.driftDir === 'left') dx = -d;
            else dx = d;
        } else if (v.effect === 'scale') {
            const amt = (v.scaleAmount ?? 12) / 100;
            scl = v.scaleDir === 'reverse' ? 1 - out * amt : 1 + out * amt;
        }
        const base = v.fit === 'frame' ? Math.max(ctx.width, ctx.height) / BASE * ((v.frameSize ?? 100) / 100) : v.cardSize / BASE;
        return {
            x: v.offset.x + dx,
            y: v.offset.y + dy,
            scale: base * scl,
            rotation: 0,
            alpha: vis,
            depth: vis
        };
    }
};
const flickerVariants = [
    flicker,
    variant(flicker, 'flicker-02', 'Pulse 02', {
        effect: 'drift',
        driftDir: 'up',
        driftAmount: 60,
        pacing: 'eased',
        speed: 1
    })
];
function refFlicker(r) {
    const count = r.count ?? 6;
    return {
        fit: 'frame',
        frameSize: r.planeSize,
        count,
        pacing: r.pacing ?? 'equal',
        effect: r.effect ?? 'off',
        driftDir: r.driftDir ?? 'up',
        driftAmount: Math.round((r.drift ?? 40) * 0.75),
        scaleAmount: r.scaleAmount ?? 12,
        scaleDir: r.scaleDir ?? 'forward',
        cornerRadius: 0,
        speed: Math.round(count * (r.cycles ?? 1) / r.seconds * 100) / 100
    };
}
function refPreset(id, name, r, easing) {
    const t = variant(flicker, id, name, refFlicker(r));
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing,
            cardAspect: 'canvas'
        }
    };
}
const LINEAR = {
    id: 'linear'
};
const FLOW = {
    id: 'flow'
};
const flickerRefVariants = [
    refPreset('flicker-r01', 'Pulse 03', {
        planeSize: 100,
        seconds: 6
    }, LINEAR),
    refPreset('flicker-r02', 'Pulse 04', {
        planeSize: 73,
        count: 12,
        cycles: 2,
        seconds: 4,
        pacing: 'eased'
    }, {
        id: 'custom',
        bezier: [
            0.7,
            0.101,
            0.3,
            0.899
        ]
    }),
    refPreset('flicker-r03', 'Pulse 05', {
        planeSize: 118,
        seconds: 6,
        effect: 'scale',
        scaleAmount: 15
    }, FLOW),
    refPreset('flicker-r04', 'Pulse 06', {
        planeSize: 107,
        seconds: 6,
        effect: 'drift',
        drift: 7
    }, FLOW),
    refPreset('flicker-r05', 'Pulse 07', {
        planeSize: 107,
        seconds: 6,
        effect: 'drift',
        drift: 7,
        driftDir: 'left'
    }, FLOW),
    refPreset('flicker-r06', 'Pulse 08', {
        planeSize: 63,
        seconds: 8,
        effect: 'drift',
        drift: 80
    }, FLOW),
    refPreset('flicker-r07', 'Pulse 09', {
        planeSize: 63,
        seconds: 8,
        effect: 'drift',
        drift: 100,
        driftDir: 'left'
    }, FLOW),
    refPreset('flicker-r08', 'Pulse 10', {
        planeSize: 63,
        seconds: 8,
        effect: 'scale',
        drift: 40,
        driftDir: 'left',
        scaleAmount: 40,
        scaleDir: 'reverse'
    }, FLOW),
    refPreset('flicker-r09', 'Pulse 11', {
        planeSize: 63,
        seconds: 8,
        effect: 'scale',
        drift: 40,
        driftDir: 'left',
        scaleAmount: 40
    }, FLOW),
    refPreset('flicker-r10', 'Pulse 12', {
        planeSize: 63,
        seconds: 3,
        effect: 'scale',
        drift: 40,
        driftDir: 'left',
        scaleAmount: 5,
        scaleDir: 'reverse'
    }, FLOW)
];

Object.assign(exports,{flickerVariants,flickerRefVariants});
},
"templates/field":(require,exports)=>{
const { loopCycles, smooth }=require("lib/motion");
const { canvasScale }=require("templates/lattice");
const { variant }=require("templates/variant");
const BASE = 340;
const field = {
    meta: {
        id: 'field-01',
        name: 'Canvas Depth',
        group: 'Canvas',
        defaultEasing: {
            id: 'linear'
        },
        repeatAssets: true
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 4,
            max: 40,
            step: 1,
            default: 12
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 20,
            max: 400,
            step: 1,
            default: 280
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 6
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 100,
            max: 900,
            step: 1,
            default: 620
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.1,
            default: 0.6
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const resolution = canvasScale(ctx);
        const sizeFactor = v.cardSize * resolution / BASE;
        const laps = loopCycles(v.speed * 0.15, ctx.duration);
        const phase = ctx.easedPhase(frame / ctx.totalFrames * laps) + index / count;
        const progress = phase - Math.floor(phase);
        const perspective = 0.35 / (1 - progress * 0.76);
        const angle = index * Math.PI * (3 - Math.sqrt(5));
        const radius = v.spread / 620 * (0.16 + perspective * 0.64);
        const x = Math.cos(angle) * ctx.width * radius / 2;
        const y = Math.sin(angle) * ctx.height * radius / 2;
        const scale = sizeFactor * perspective;
        const alpha = smooth(progress / 0.12) * smooth((1 - progress) / 0.18);
        return {
            x: x + v.offset.x * resolution,
            y: y + v.offset.y * resolution,
            scale,
            rotation: 0,
            alpha,
            depth: progress
        };
    }
};
const fieldVariants = [
    field,
    variant(field, 'field-02', 'Warp 02', {
        count: 30,
        spread: 700,
        speed: 1.0
    }, undefined, {
        catalogHidden: true
    }),
    variant(field, 'field-03', 'Warp 03', {
        count: 40,
        spread: 400,
        speed: 1.6,
        cardSize: 100
    }, undefined, {
        catalogHidden: true
    }),
    variant(field, 'field-04', 'Warp 04', {
        count: 12,
        spread: 850,
        speed: 0.4,
        cardSize: 220
    }, undefined, {
        catalogHidden: true
    })
];

Object.assign(exports,{fieldVariants});
},
"templates/lattice":(require,exports)=>{
const canvasScale = (ctx)=>Math.max(1, ctx.width, ctx.height) / 1080;
const oddCover = (span, pitch)=>{
    const n = Math.max(1, Math.ceil(span / pitch));
    return n % 2 === 1 ? n : n + 1;
};
function divisorNear(n, want) {
    let best = 1;
    for(let d = 1; d <= n; d++){
        if (n % d === 0 && Math.abs(d - want) < Math.abs(best - want)) best = d;
    }
    return best;
}
function solveLattice(v, ctx, declaredAspect = 3 / 4, fixedCount) {
    const scale = canvasScale(ctx);
    const aspect = Math.max(0.05, ctx.cardAspect ?? declaredAspect);
    const size = Math.max(1, Number(v.cardSize) || 1);
    const w = size * Math.min(1, aspect), h = size * Math.min(1, 1 / aspect);
    const gap = Math.max(0, Number(v.gap) || 0);
    const cardW = w * scale, cardH = h * scale;
    const pitchX = (w + gap) * scale, pitchY = (h + gap) * scale;
    let motifCols = Math.max(3, oddCover(810, w + gap));
    let motifRows = Math.max(3, oddCover(1080, h + gap));
    const roll = Number(v.tilt ?? 0) * Math.PI / 180;
    const c = Math.abs(Math.cos(roll)), s = Math.abs(Math.sin(roll));
    const ox = Math.abs(Number(v.offset?.x ?? 0)) * scale;
    const oy = Math.abs(Number(v.offset?.y ?? 0)) * scale;
    const minSwell = v.breath === 'on' ? Math.max(0.1, 1 - (Number(v.pulseAmt) || 0) / 200) : 1;
    const cover = Math.max(1, Number(ctx.coverage) || 1);
    const vw = ctx.width * cover, vh = ctx.height * cover;
    const extentX = (c * (vw + 2 * ox) + s * (vh + 2 * oy)) / minSwell + cardW;
    const extentY = (s * (vw + 2 * ox) + c * (vh + 2 * oy)) / minSwell + cardH;
    const copiesX = oddCover(extentX + 2 * motifCols * pitchX, motifCols * pitchX);
    const copiesY = oddCover(extentY + 2 * motifRows * pitchY, motifRows * pitchY);
    let cols = motifCols * copiesX, rows = motifRows * copiesY;
    const fixed = Math.round(Number(fixedCount));
    if (Number.isFinite(fixed) && fixed >= 1 && fixed !== cols * rows) {
        cols = divisorNear(fixed, motifCols);
        rows = fixed / cols;
        motifCols = cols;
        motifRows = rows;
    }
    return {
        cols,
        rows,
        motifCols,
        motifRows,
        cardW,
        cardH,
        pitchX,
        pitchY,
        scale
    };
}
const latticeCount = (v, ctx, aspect = 3 / 4)=>{
    const l = solveLattice(v, ctx, aspect);
    return l.cols * l.rows;
};
function latticeMediaIndex(index, count, v, ctx) {
    const l = solveLattice(v, ctx, 3 / 4, count);
    return index % l.cols % l.motifCols + Math.floor(index / l.cols) % l.motifRows * l.motifCols;
}
function latticeAxis(cell, motif, cells, pitch, pan, shift = 0) {
    const span = motif * pitch;
    const raw = (cell % motif + shift) * pitch - pan;
    const wrapped = (raw % span + span) % span - span / 2;
    return wrapped + (Math.floor(cell / motif) - (cells / motif - 1) / 2) * span;
}

Object.assign(exports,{canvasScale,solveLattice,latticeCount,latticeMediaIndex,latticeAxis});
},
"templates/wipe":(require,exports)=>{
const { clamp, loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const wipe = {
    meta: {
        id: 'wipe-01',
        name: 'Takeover 01',
        group: 'Sweep',
        defaultEasing: {
            id: 'linear'
        },
        cardAspect: 'canvas'
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 8,
            step: 1,
            default: 4
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'left',
                'right',
                'up',
                'down'
            ],
            default: 'left'
        },
        {
            key: 'fit',
            label: 'Fit',
            type: 'pills',
            options: [
                'fill',
                'fit'
            ],
            default: 'fill',
            section: 'Layout',
            description: 'fill covers the frame; fit pushes a card sized by Plane Size.'
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 80,
            max: 160,
            step: 1,
            default: 110,
            visibleWhen: {
                key: 'fit',
                equals: 'fill'
            }
        },
        {
            key: 'planeSize',
            label: 'Plane Size',
            type: 'slider',
            min: 20,
            max: 120,
            step: 1,
            default: 68,
            unit: '%',
            visibleWhen: {
                key: 'fit',
                equals: 'fit'
            },
            description: 'Card height as a share of the frame.'
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 80,
            step: 1,
            default: 0,
            section: 'Motion',
            unit: '%',
            description: 'Share of each image’s turn spent parked at centre before the next push.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.2,
            max: 3,
            step: 0.1,
            default: 0.7
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const scale = v.fit === 'fit' ? ctx.height / BASE * (v.planeSize / 100) : Math.max(ctx.width, ctx.height) / BASE * 1.15 * (v.zoom / 100);
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count));
        const w = ((phase - index) % count + count) % count;
        let ox = 0;
        let oy = 0;
        let depth = -w;
        const push = 1 - clamp(v.hold / 100, 0, 0.8);
        const arriving = count - w;
        if (arriving < push) {
            const e = arriving / push;
            const horizontal = v.direction === 'left' || v.direction === 'right';
            const span = horizontal ? ctx.width : ctx.height;
            const sgn = v.direction === 'left' || v.direction === 'up' ? 1 : -1;
            if (horizontal) ox = sgn * e * span;
            else oy = sgn * e * span;
            depth = 10;
        }
        return {
            x: ox + v.offset.x,
            y: oy + v.offset.y,
            scale,
            rotation: 0,
            alpha: 1,
            depth
        };
    }
};
function preset(id, name, patch, easing, cardAspect) {
    const t = variant(wipe, id, name, patch);
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing,
            ...cardAspect === undefined ? {} : {
                cardAspect
            }
        }
    };
}
const wipeVariants = [
    wipe,
    variant(wipe, 'wipe-02', 'Takeover 02', {
        direction: 'up',
        zoom: 120,
        speed: 0.9
    }),
    variant(wipe, 'wipe-03', 'Takeover 03', {
        count: 6,
        direction: 'right',
        zoom: 100,
        speed: 0.5
    }),
    preset('wipe-04', 'Takeover 04', {
        count: 5,
        direction: 'up',
        speed: 0.6
    }, {
        id: 'flow'
    }),
    preset('wipe-05', 'Takeover 05', {
        count: 5,
        direction: 'right',
        speed: 0.6
    }, {
        id: 'flow'
    }),
    preset('wipe-06', 'Takeover 06', {
        count: 5,
        direction: 'down',
        fit: 'fit',
        planeSize: 68,
        hold: 37,
        speed: 0.375
    }, {
        id: 'glide'
    }, 3 / 4),
    preset('wipe-07', 'Takeover 07', {
        count: 5,
        direction: 'left',
        fit: 'fit',
        planeSize: 68,
        hold: 37,
        speed: 0.375
    }, {
        id: 'glide'
    }, 3 / 4)
];

Object.assign(exports,{wipeVariants});
},
"templates/wipeReveal":(require,exports)=>{
const { clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const wipeReveal = {
    meta: {
        id: 'wipe-r01',
        name: 'Wipe 01',
        group: 'Sweep',
        isNew: true,
        cardAspect: 'canvas',
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.86,
                0.14,
                0.14,
                0.86
            ]
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 20,
            step: 1,
            default: 5
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'up',
                'down',
                'left',
                'right'
            ],
            default: 'up'
        },
        {
            key: 'fit',
            label: 'Fit',
            type: 'pills',
            options: [
                'fill',
                'fit'
            ],
            default: 'fill',
            section: 'Layout'
        },
        {
            key: 'planeSize',
            label: 'Plane Size',
            type: 'slider',
            min: 10,
            max: 200,
            step: 1,
            default: 100,
            unit: '%',
            description: '100% exactly covers the frame.'
        },
        {
            key: 'scale',
            label: 'Scale',
            type: 'slider',
            min: 0,
            max: 25,
            step: 1,
            default: 4,
            unit: '%',
            section: 'Motion',
            description: 'A slow push on the image while it is revealed.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'seconds',
            label: 'Seconds',
            type: 'slider',
            min: 0.2,
            max: 6,
            step: 0.01,
            default: 1.67,
            section: 'Motion',
            description: 'How long one image holds the frame.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const n = Math.max(1, Math.round(count));
        const turns = Math.max(1, Math.round(ctx.duration / Math.max(0.05, v.seconds)));
        const pointer = frame / ctx.totalFrames * turns;
        const active = Math.floor(pointer) % n;
        const progress = ctx.ease(pointer - Math.floor(pointer));
        const age = ((active - index) % n + n) % n;
        const fill = v.fit !== 'fit';
        const size = fill ? Math.max(ctx.width, ctx.height) / BASE * 1.0 : Math.max(ctx.width, ctx.height) / BASE * (clamp(v.planeSize, 1, 400) / 100);
        const push = 1 + clamp(v.scale, 0, 100) / 100 * (age === 0 ? progress : 1);
        const base = {
            x: v.offset.x,
            y: v.offset.y,
            scale: size * push,
            rotation: 0,
            alpha: 1,
            depth: -age
        };
        if (age === 0) {
            const p = clamp(progress, 0, 1);
            const clip = v.direction === 'up' ? {
                x0: 0,
                y0: 1 - p,
                x1: 1,
                y1: 1
            } : v.direction === 'down' ? {
                x0: 0,
                y0: 0,
                x1: 1,
                y1: p
            } : v.direction === 'left' ? {
                x0: 1 - p,
                y0: 0,
                x1: 1,
                y1: 1
            } : {
                x0: 0,
                y0: 0,
                x1: p,
                y1: 1
            };
            return {
                ...base,
                clip
            };
        }
        return {
            ...base,
            alpha: age <= 1 ? 1 : 0
        };
    }
};
function preset(id, name, patch, easing) {
    const t = variant(wipeReveal, id, name, patch);
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing
        }
    };
}
const EASE_12 = {
    id: 'custom',
    bezier: [
        0.86,
        0.14,
        0.14,
        0.86
    ]
};
const EASE_34 = {
    id: 'custom',
    bezier: [
        0.33,
        0,
        0,
        1
    ]
};
const wipeRevealVariants = [
    wipeReveal,
    preset('wipe-r02', 'Wipe 02', {
        direction: 'right'
    }, EASE_12),
    preset('wipe-r03', 'Wipe 03', {
        direction: 'down',
        fit: 'fit',
        planeSize: 68,
        scale: 0
    }, EASE_34),
    preset('wipe-r04', 'Wipe 04', {
        direction: 'left',
        fit: 'fit',
        planeSize: 68,
        scale: 0
    }, EASE_34)
];

Object.assign(exports,{wipeRevealVariants});
},
"templates/globe":(require,exports)=>{
const { TAU, clamp, lerp, loopCycles, smooth }=require("lib/motion");
const { DEG, quaternionFromEuler }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
const GROUP = 'Globe';
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const TAN_MIN = Math.tan(5 * DEG);
const TAN_MAX = Math.tan(60 * DEG);
const num = (value, fallback = 0)=>typeof value === 'number' && Number.isFinite(value) ? value : fallback;
const pick = (value, fallback)=>typeof value === 'string' ? value : fallback;
function perspectiveToFov(value) {
    const t = TAN_MIN + clamp(value, 0, 2000) / 1000 * (TAN_MAX - TAN_MIN);
    return 2 * Math.atan(t) / DEG;
}
function rotateX(p, angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return {
        x: p.x,
        y: p.y * c - p.z * s,
        z: p.y * s + p.z * c
    };
}
function rotateY(p, angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return {
        x: p.x * c + p.z * s,
        y: p.y,
        z: -p.x * s + p.z * c
    };
}
function rotateZ(p, angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return {
        x: p.x * c - p.y * s,
        y: p.x * s + p.y * c,
        z: p.z
    };
}
function rotateOnAxis(p, axis, angle) {
    if (axis === 'x') return rotateX(p, angle);
    if (axis === 'z') return rotateZ(p, angle);
    return rotateY(p, angle);
}
function rigPoint(p, v) {
    return rotateX(rotateY(rotateZ(p, num(v.rotationZ) * DEG), num(v.rotationY) * DEG), num(v.rotationX) * DEG);
}
function basePoint(index, count, layoutValue) {
    const layout = pick(layoutValue, 'fibonacci');
    if (layout === 'latitude' || layout === 'grid') {
        const rows = Math.max(3, Math.round(Math.sqrt(count / 2)));
        const row = index % rows;
        const y = 1 - 2 * ((row + 0.5) / rows);
        const ring = Math.sqrt(Math.max(0, 1 - y * y));
        const columns = Math.max(3, Math.ceil(count / rows));
        const col = Math.floor(index / rows);
        const lon = (col + row % 2 * 0.5) / columns * TAU;
        return {
            x: ring * Math.sin(lon),
            y,
            z: ring * Math.cos(lon)
        };
    }
    const y = 1 - 2 * ((index + 0.5) / Math.max(1, count));
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const lon = index * GOLDEN_ANGLE;
    return {
        x: ring * Math.sin(lon),
        y,
        z: ring * Math.cos(lon)
    };
}
function spinAngle(frame, count, v, ctx) {
    const direction = pick(v.direction, 'forward') === 'reverse' ? -1 : 1;
    const turns = Math.abs(loopCycles(num(v.speed, 0.35), ctx.duration));
    const progress = frame / Math.max(1, ctx.totalFrames);
    if (pick(v.motion, 'continuous') !== 'stepped') {
        return direction * progress * turns * TAU;
    }
    const stepsPerTurn = Math.max(6, Math.round(Math.sqrt(Math.max(6, count)) * 2));
    const p = progress * turns * stepsPerTurn;
    const move = Math.max(0.02, 1 - clamp(num(v.hold, 18) / 100, 0, 0.9));
    const stepped = Math.floor(p) + ctx.ease(Math.min(1, (p - Math.floor(p)) / move));
    return direction * (stepped / stepsPerTurn) * TAU;
}
function globePose(frame, index, count, v, ctx) {
    const stage = Math.min(ctx.width, ctx.height);
    const radius = stage * clamp(num(v.globeSizePct, 70), 35, 100) / 200;
    const angle = spinAngle(frame, count, v, ctx);
    const spun = rotateOnAxis(basePoint(index, count, v.layout), pick(v.axis, 'y'), angle);
    const normal = rigPoint(spun, v);
    const point = {
        x: normal.x * radius + num(v.offset?.x),
        y: normal.y * radius - num(v.offset?.y),
        z: normal.z * radius
    };
    const cell = radius * Math.sqrt(4 * Math.PI / Math.max(6, count));
    const fill = clamp(num(v.cardSizePct, 82), 25, 180) / 100;
    const gap = 1 - clamp(num(v.gap, 6), 0, 35) / 100;
    const linearDepth = clamp((normal.z + 1) / 2, 0, 1);
    const contrast = clamp(num(v.contrast, 65), 0, 200) / 100;
    const nearness = smooth(lerp(linearDepth, Math.pow(linearDepth, 1 + contrast * 1.4), contrast * 0.72));
    const minScale = clamp(num(v.minScale, 62), 10, 160) / 100;
    const maxScale = clamp(num(v.maxScale, 118), 20, 240) / 100;
    const depthScale = lerp(minScale, maxScale, nearness);
    const style = pick(v.style, 'orbit');
    const styleScale = style === 'generative' ? 1.08 : style === 'brace' ? 0.9 : 1;
    const cardPx = cell * fill * gap * depthScale * styleScale;
    const fade = clamp(num(v.fade, 18), 0, 100) / 100;
    let alpha = 1 - fade * (1 - nearness);
    const surfaceFacing = pick(v.facing, 'camera') === 'surface';
    if (surfaceFacing && pick(v.backface, 'hide') === 'hide') {
        alpha *= smooth(clamp(normal.z / 0.12, 0, 1));
    }
    return {
        point,
        normal,
        radius,
        cardPx,
        nearness,
        alpha,
        dim: clamp(contrast * (1 - nearness) * 0.52, 0, 0.82)
    };
}
function cameraZ(v, ctx) {
    const fov = perspectiveToFov(num(v.perspective, 430));
    const fit = ctx.height / 2 / Math.tan(fov * DEG / 2);
    return fit * (100 / clamp(num(v.zoom, 100), 25, 200));
}
const globe = {
    meta: {
        id: 'globe-01',
        name: 'Orbit Globe',
        group: GROUP,
        isNew: true,
        engine: 'webgl',
        repeatAssets: true,
        cardAspect: 4 / 3,
        defaultEasing: {
            id: 'flow'
        }
    },
    controls: [
        {
            key: 'style',
            label: 'Globe Style',
            type: 'pills',
            options: [
                'orbit',
                'editorial',
                'billboard',
                'brace',
                'generative'
            ],
            default: 'orbit',
            section: 'Layout'
        },
        {
            key: 'layout',
            label: 'Distribution',
            type: 'pills',
            options: [
                'fibonacci',
                'latitude'
            ],
            default: 'fibonacci',
            section: 'Layout',
            advanced: true
        },
        {
            key: 'count',
            label: 'Card Count',
            type: 'slider',
            min: 8,
            max: 200,
            step: 1,
            default: 54,
            section: 'Layout'
        },
        {
            key: 'globeSizePct',
            label: 'Globe Size',
            type: 'slider',
            min: 35,
            max: 100,
            step: 1,
            default: 72,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'cardSizePct',
            label: 'Card Size',
            type: 'slider',
            min: 25,
            max: 180,
            step: 1,
            default: 88,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 35,
            step: 1,
            default: 7,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'facing',
            label: 'Card Facing',
            type: 'pills',
            options: [
                'camera',
                'surface'
            ],
            default: 'camera',
            section: 'Depth'
        },
        {
            key: 'surface',
            label: 'Surface',
            type: 'pills',
            options: [
                'flat',
                'wrap'
            ],
            default: 'flat',
            section: 'Depth',
            visibleWhen: {
                key: 'facing',
                equals: 'surface'
            }
        },
        {
            key: 'minScale',
            label: 'Far Scale',
            type: 'slider',
            min: 10,
            max: 160,
            step: 1,
            default: 62,
            section: 'Depth',
            unit: '%'
        },
        {
            key: 'maxScale',
            label: 'Near Scale',
            type: 'slider',
            min: 20,
            max: 240,
            step: 1,
            default: 118,
            section: 'Depth',
            unit: '%'
        },
        {
            key: 'contrast',
            label: 'Depth Contrast',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 65,
            section: 'Depth',
            unit: '%'
        },
        {
            key: 'fade',
            label: 'Depth Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 18,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'backface',
            label: 'Backface',
            type: 'toggle',
            options: [
                'hide',
                'show'
            ],
            default: 'hide',
            section: 'Finish',
            advanced: true
        },
        {
            key: 'motion',
            label: 'Motion',
            type: 'pills',
            options: [
                'continuous',
                'stepped'
            ],
            default: 'continuous',
            section: 'Motion'
        },
        {
            key: 'axis',
            label: 'Spin Axis',
            type: 'pills',
            options: [
                'y',
                'x',
                'z'
            ],
            default: 'y',
            section: 'Motion'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.05,
            default: 0.35,
            section: 'Motion',
            unit: '×',
            precision: 2
        },
        {
            key: 'hold',
            label: 'Step Hold',
            type: 'slider',
            min: 0,
            max: 80,
            step: 1,
            default: 18,
            section: 'Motion',
            unit: '%',
            visibleWhen: {
                key: 'motion',
                equals: 'stepped'
            }
        },
        {
            key: 'rotationX',
            label: 'Rotation X',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: -12,
            section: 'Depth',
            unit: '°',
            advanced: true
        },
        {
            key: 'rotationY',
            label: 'Rotation Y',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0,
            section: 'Depth',
            unit: '°',
            advanced: true
        },
        {
            key: 'rotationZ',
            label: 'Rotation Z',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 8,
            section: 'Depth',
            unit: '°',
            advanced: true
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 2000,
            step: 10,
            default: 430,
            section: 'Depth',
            advanced: true
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 25,
            max: 200,
            step: 1,
            default: 100,
            section: 'Depth',
            unit: '%'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 24,
            step: 1,
            default: 4,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'thickness',
            label: 'Thickness',
            type: 'slider',
            min: 0,
            max: 24,
            step: 1,
            default: 3,
            section: 'Finish',
            unit: 'px',
            advanced: true
        },
        {
            key: 'shadow',
            label: 'Shadow',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Finish',
            advanced: true
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            },
            section: 'Layout',
            advanced: true
        }
    ],
    camera: (v)=>({
            fov: perspectiveToFov(num(v.perspective, 430)),
            distance: 100 / clamp(num(v.zoom, 100), 25, 200),
            near: 0.1,
            far: 20000
        }),
    transform3d: (frame, index, count, v, ctx)=>{
        const g = globePose(frame, index, count, v, ctx);
        const surfaceFacing = pick(v.facing, 'camera') === 'surface';
        const roll = num(v.cardRoll) * DEG;
        const quaternion = surfaceFacing ? quaternionFromEuler(-Math.asin(clamp(g.normal.y, -1, 1)), Math.atan2(g.normal.x, g.normal.z), roll) : quaternionFromEuler(0, 0, roll);
        const wrapped = surfaceFacing && pick(v.surface, 'flat') === 'wrap';
        return {
            x: g.point.x,
            y: -g.point.y,
            z: g.point.z,
            quaternion,
            scale: g.cardPx / BASE,
            alpha: g.alpha,
            dim: g.dim,
            bend: wrapped ? -clamp(g.cardPx / Math.max(1, g.radius) * 0.34, 0.025, 0.24) : 0,
            thickness: num(v.thickness, 3),
            shadowStrength: pick(v.shadow, 'off') === 'on' ? 1 : 0,
            materialExposure: lerp(0.72, 1.08, g.nearness)
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const g = globePose(frame, index, count, v, ctx);
        const camZ = cameraZ(v, ctx);
        const perspectiveScale = clamp(camZ / Math.max(1, camZ - g.point.z), 0.2, 4);
        return {
            x: g.point.x * perspectiveScale,
            y: -g.point.y * perspectiveScale,
            scale: g.cardPx / BASE * perspectiveScale,
            rotation: num(v.cardRoll) * DEG,
            alpha: g.alpha,
            dim: g.dim,
            depth: g.point.z
        };
    }
};
const orbitGlobe = globe;
const globeVariants = [
    globe,
    variant(globe, 'globe-02', 'Editorial Globe', {
        style: 'editorial',
        layout: 'latitude',
        count: 96,
        globeSizePct: 76,
        cardSizePct: 92,
        gap: 5,
        facing: 'surface',
        surface: 'flat',
        minScale: 72,
        maxScale: 112,
        contrast: 38,
        fade: 12,
        rotationX: -18,
        rotationZ: -8,
        perspective: 310,
        speed: 0.25
    }, {
        id: 'linear'
    }, {
        cardAspect: 4 / 3
    }),
    variant(globe, 'globe-03', 'Billboard Globe', {
        style: 'billboard',
        layout: 'fibonacci',
        count: 42,
        globeSizePct: 70,
        cardSizePct: 72,
        gap: 12,
        facing: 'camera',
        minScale: 28,
        maxScale: 128,
        contrast: 92,
        fade: 42,
        rotationX: 0,
        rotationZ: 0,
        perspective: 520
    }, {
        id: 'smooth'
    }, {
        cardAspect: 1
    }),
    variant(globe, 'globe-04', 'Brace Globe', {
        style: 'brace',
        layout: 'fibonacci',
        count: 56,
        globeSizePct: 78,
        cardSizePct: 112,
        gap: 3,
        facing: 'surface',
        surface: 'wrap',
        minScale: 84,
        maxScale: 108,
        contrast: 24,
        fade: 0,
        rotationX: 12,
        rotationY: -14,
        rotationZ: 6,
        perspective: 480,
        thickness: 1
    }, {
        id: 'linear'
    }, {
        cardAspect: 1
    }),
    variant(globe, 'globe-05', 'Generative Globe', {
        style: 'generative',
        layout: 'fibonacci',
        count: 110,
        globeSizePct: 70,
        cardSizePct: 82,
        gap: 2,
        facing: 'camera',
        minScale: 48,
        maxScale: 124,
        contrast: 125,
        fade: 22,
        rotationX: -8,
        rotationZ: 12,
        perspective: 500,
        zoom: 86,
        speed: 0.2
    }, {
        id: 'flow'
    }, {
        cardAspect: 1
    }),
    variant(globe, 'globe-06', 'Halo Globe', {
        style: 'editorial',
        layout: 'latitude',
        count: 72,
        globeSizePct: 84,
        cardSizePct: 78,
        gap: 15,
        facing: 'camera',
        minScale: 30,
        maxScale: 106,
        contrast: 110,
        fade: 58,
        axis: 'z',
        rotationX: 64,
        rotationZ: 24,
        perspective: 250,
        speed: 0.3
    }, {
        id: 'glide'
    }, {
        cardAspect: 16 / 9
    }),
    variant(globe, 'globe-07', 'Step Globe', {
        style: 'orbit',
        layout: 'fibonacci',
        count: 64,
        globeSizePct: 74,
        cardSizePct: 84,
        facing: 'camera',
        motion: 'stepped',
        hold: 48,
        minScale: 45,
        maxScale: 132,
        contrast: 86,
        fade: 30,
        axis: 'x',
        rotationY: 24,
        rotationZ: -14,
        perspective: 560
    }, {
        id: 'settle'
    }, {
        cardAspect: 4 / 5
    }),
    variant(globe, 'globe-08', 'Wide Lens Globe', {
        style: 'generative',
        layout: 'fibonacci',
        count: 88,
        globeSizePct: 74,
        cardSizePct: 72,
        gap: 5,
        facing: 'surface',
        surface: 'flat',
        backface: 'show',
        minScale: 42,
        maxScale: 112,
        contrast: 105,
        fade: 42,
        rotationX: 18,
        rotationY: -22,
        rotationZ: 33,
        perspective: 650,
        zoom: 72,
        speed: 0.18,
        thickness: 4,
        shadow: 'on'
    }, {
        id: 'linear'
    }, {
        cardAspect: 1
    })
];

Object.assign(exports,{orbitGlobe,globeVariants});
},
"templates/globeRef":(require,exports)=>{
const { clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const { refCamera, refDepthDim, refFocal, refScale, refSpinRadians, refStopIndex, radialQuat, rotateVec, mulQuat, eulerQuat, slerp, conjugate }=require("templates/refScene3d");
const BASE = 340;
const DEG = Math.PI / 180;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
function sphereDir(i, n) {
    const l = (i + 0.5) / Math.max(1, n);
    const polar = Math.acos(1 - 2 * l);
    const azim = GOLDEN_ANGLE * i;
    return {
        x: Math.sin(polar) * Math.cos(azim),
        y: Math.cos(polar),
        z: Math.sin(polar) * Math.sin(azim)
    };
}
function faceCameraQuat(i, n, inside) {
    const d = sphereDir(i, n);
    const q = conjugate(radialQuat(d));
    return inside ? mulQuat({
        x: 0,
        y: 1,
        z: 0,
        w: 0
    }, q) : q;
}
const globeRef = {
    meta: {
        id: 'globe-r01',
        name: 'Sphere 01',
        group: 'Sphere',
        engine: 'webgl',
        isNew: true,
        defaultEasing: {
            id: 'linear'
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'axis',
            label: 'Axis',
            type: 'pills',
            options: [
                'y',
                'x',
                'z'
            ],
            default: 'y',
            section: 'Motion'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'motion',
            label: 'Motion',
            type: 'pills',
            options: [
                'continuous',
                'stepped'
            ],
            default: 'continuous',
            section: 'Motion',
            description: 'continuous spins the globe; stepped swings one card at a time to the front.'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 4,
            max: 80,
            step: 1,
            default: 40
        },
        {
            key: 'radius',
            label: 'Radius',
            type: 'slider',
            min: 50,
            max: 1600,
            step: 5,
            default: 355,
            section: 'Layout'
        },
        {
            key: 'minScale',
            label: 'Min Scale',
            type: 'slider',
            min: 0,
            max: 100,
            step: 0.01,
            default: 10,
            unit: '%',
            precision: 2,
            section: 'Depth',
            description: 'Card size at the back of the globe.'
        },
        {
            key: 'maxScale',
            label: 'Max Scale',
            type: 'slider',
            min: 0,
            max: 200,
            step: 0.01,
            default: 20,
            unit: '%',
            precision: 2,
            section: 'Depth',
            description: 'Card size at the front.'
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%',
            section: 'Depth',
            description: 'Darken the far side toward the background.'
        },
        {
            key: 'backface',
            label: 'Backface',
            type: 'pills',
            options: [
                'show',
                'hide'
            ],
            default: 'show',
            section: 'Depth'
        },
        {
            key: 'autoFaceCamera',
            label: 'Face Camera',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'on',
            section: 'Layout',
            description: 'on billboards every card; off lays them flat on the sphere.'
        },
        {
            key: 'flipImage',
            label: 'Mirror',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Layout',
            description: 'Show every card\u2019s reverse \u2014 what the globe needs when the camera is inside it.'
        },
        {
            key: 'distance',
            label: 'Distance',
            type: 'slider',
            min: 0,
            max: 6000,
            step: 50,
            default: 1000,
            section: 'Depth'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 10,
            max: 300,
            step: 5,
            default: 100,
            section: 'Depth',
            description: 'Lens width. Lower is wider; the camera does not move.'
        },
        {
            key: 'roll',
            label: 'Roll',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0,
            unit: '°',
            section: 'Layout',
            description: 'Tip the whole globe about the view axis.'
        },
        {
            key: 'cycles',
            label: 'Cycles',
            type: 'slider',
            min: 0.25,
            max: 12,
            step: 0.25,
            default: 1,
            section: 'Motion',
            description: 'Rounded to complete rotations or complete tours of the stops so the clip loops.'
        },
        {
            key: 'cycleDeg',
            label: 'Cycle Turn',
            type: 'slider',
            min: 15,
            max: 360,
            step: 15,
            default: 360,
            unit: '°',
            section: 'Motion',
            visibleWhen: {
                key: 'motion',
                equals: 'continuous'
            },
            description: 'Degrees the globe turns per cycle.'
        },
        {
            key: 'stops',
            label: 'Stops',
            type: 'slider',
            min: 0,
            max: 24,
            step: 1,
            default: 0,
            section: 'Motion',
            visibleWhen: {
                key: 'motion',
                equals: 'stepped'
            },
            description: 'Cards visited per cycle. 0 visits them all.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 0
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const p = globePose(frame, index, count, v, ctx);
        return {
            x: p.x * p.project,
            y: p.y * p.project,
            scale: p.scale,
            rotation: 0,
            alpha: p.alpha,
            dim: p.dim,
            depth: p.depth
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const p = globePose(frame, index, count, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: p.z,
            quaternion: p.quat,
            scale: p.scale,
            alpha: p.alpha,
            dim: p.dim
        };
    },
    camera: (v, ctx)=>refCamera('sphere', v.perspective, v.distance, ctx.height, v.radius + 1000)
};
function globePose(frame, index, count, v, ctx) {
    const n = Math.max(1, Math.round(count));
    const k = refScale(ctx.height);
    const radius = Math.max(1, v.radius);
    const focal = refFocal('sphere', v.perspective, ctx.height);
    const camZ = Math.abs(v.distance);
    const dir = v.direction === 'reverse' ? -1 : 1;
    const stepped = v.motion === 'stepped';
    let spin;
    if (stepped) {
        const stops = v.stops > 0 ? clamp(Math.round(v.stops), 1, n) : n;
        const total = v.cycles === 0 ? 0 : Math.max(1, Math.round(v.cycles)) * stops;
        const p = frame / Math.max(1, ctx.totalFrames) * total;
        const step = Math.floor(p);
        const eased = ctx.ease(clamp(p - step, 0, 1));
        const inside = camZ < radius;
        const at = (s)=>refStopIndex(((dir >= 0 ? s : -s) % stops + stops) % stops, n);
        spin = slerp(faceCameraQuat(at(step), n, inside), faceCameraQuat(at(step + 1), n, inside), eased);
    } else {
        const angle = dir * refSpinRadians('continuous', frame, ctx.totalFrames, ctx.easedPhase, n, v.cycles, v.cycleDeg);
        spin = v.axis === 'x' ? eulerQuat(-angle, 0, 0) : v.axis === 'z' ? eulerQuat(0, 0, -angle) : eulerQuat(0, angle, 0);
    }
    const authored = eulerQuat(0, 0, v.roll * DEG);
    const total = mulQuat(authored, spin);
    const d = sphereDir(index % n, n);
    const world = rotateVec({
        x: d.x * radius,
        y: d.y * radius,
        z: d.z * radius
    }, total);
    const gone = {
        x: 0,
        y: 0,
        z: 0,
        quat: {
            x: 0,
            y: 0,
            z: 0,
            w: 1
        },
        scale: 0,
        project: 1,
        alpha: 0,
        dim: 0,
        depth: -1
    };
    const front = clamp(world.z / radius, -1, 1);
    const radial = v.autoFaceCamera === 'off';
    if (v.backface === 'hide' && radial && front <= radius / (focal + camZ)) return gone;
    const depth = camZ - world.z;
    if (depth <= 1) return gone;
    const size = Math.max(0.001, v.minScale / 100 + (v.maxScale - v.minScale) / 100 * ((front + 1) / 2));
    const aspect = Math.max(0.05, ctx.cardAspect ?? 3 / 4);
    const screenPx = 1000 * size * k;
    const scale = screenPx / (BASE * aspect) * (depth / focal);
    const half = {
        x: 0,
        y: 1,
        z: 0,
        w: 0
    };
    const facing = radial ? mulQuat(total, radialQuat(d)) : {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    };
    const quat = v.flipImage === 'on' ? mulQuat(facing, half) : facing;
    const project = focal / depth;
    return {
        x: world.x * k + v.offset.x,
        y: -world.y * k + v.offset.y,
        z: world.z * k,
        quat,
        scale,
        project,
        alpha: 1,
        dim: refDepthDim(v.fade, (1 - front) / 2),
        depth: world.z
    };
}
const LINEAR = {
    id: 'linear'
};
const EASE_86 = {
    id: 'custom',
    bezier: [
        0.86,
        0.14,
        0.14,
        0.86
    ]
};
const EASE_80 = {
    id: 'custom',
    bezier: [
        0.8,
        0.27,
        0.2,
        0.75
    ]
};
const EASE_87 = {
    id: 'custom',
    bezier: [
        0.87,
        0,
        0.13,
        1
    ]
};
const globeRefVariants = [
    globeRef,
    variant(globeRef, 'globe-r02', 'Sphere 02', {
        axis: 'x',
        radius: 300,
        maxScale: 22,
        cycles: 6,
        cycleDeg: 60
    }, EASE_80),
    variant(globeRef, 'globe-r03', 'Sphere 03', {
        axis: 'z',
        radius: 890,
        minScale: 3,
        maxScale: 22,
        distance: 900,
        perspective: 150
    }, LINEAR),
    variant(globeRef, 'globe-r04', 'Sphere 04', {
        radius: 480,
        minScale: 2,
        maxScale: 6,
        fade: 23,
        distance: 750,
        direction: 'reverse',
        perspective: 135
    }, LINEAR),
    variant(globeRef, 'globe-r05', 'Sphere 05', {
        count: 60,
        radius: 480,
        minScale: 6,
        maxScale: 10.5,
        fade: 40,
        distance: 1250,
        direction: 'reverse',
        perspective: 110,
        autoFaceCamera: 'off'
    }, LINEAR),
    variant(globeRef, 'globe-r06', 'Sphere 06', {
        flipImage: 'on',
        count: 60,
        radius: 505,
        minScale: 7,
        maxScale: 12,
        distance: 0,
        direction: 'reverse',
        perspective: 145,
        autoFaceCamera: 'off'
    }, LINEAR),
    variant(globeRef, 'globe-r07', 'Sphere 07', {
        count: 60,
        radius: 800,
        minScale: 0.01,
        maxScale: 15.46,
        fade: 44,
        distance: 4450,
        perspective: 35,
        autoFaceCamera: 'off',
        backface: 'hide'
    }, LINEAR),
    variant(globeRef, 'globe-r08', 'Sphere 08', {
        count: 60,
        radius: 480,
        minScale: 1.5,
        maxScale: 6,
        fade: 15,
        cycles: 2,
        cycleDeg: 180,
        distance: 650,
        perspective: 150
    }, EASE_86),
    variant(globeRef, 'globe-r09', 'Sphere 09', {
        radius: 580,
        minScale: 14,
        maxScale: 51.5,
        cycles: 2,
        distance: 2000,
        direction: 'reverse',
        backface: 'hide',
        perspective: 135
    }, {
        id: 'custom',
        bezier: [
            0.7,
            0.101,
            0.3,
            0.899
        ]
    }),
    variant(globeRef, 'globe-r10', 'Sphere 10', {
        count: 10,
        radius: 480,
        minScale: 5,
        maxScale: 20,
        cycles: 6,
        cycleDeg: 60,
        distance: 650,
        direction: 'reverse',
        perspective: 150
    }, EASE_80),
    variant(globeRef, 'globe-r11', 'Sphere 11', {
        motion: 'stepped',
        stops: 8,
        radius: 595,
        minScale: 0.01,
        maxScale: 33.09,
        direction: 'reverse',
        perspective: 90,
        autoFaceCamera: 'off'
    }, {
        id: 'custom',
        bezier: [
            0.33,
            0,
            0,
            1
        ]
    }),
    variant(globeRef, 'globe-r12', 'Sphere 12', {
        axis: 'x',
        count: 30,
        motion: 'stepped',
        stops: 6,
        fade: 26,
        radius: 595,
        minScale: 0.01,
        maxScale: 33.09,
        perspective: 90
    }, EASE_87),
    variant(globeRef, 'globe-r13', 'Sphere 13', {
        axis: 'x',
        count: 16,
        motion: 'stepped',
        stops: 6,
        fade: 26,
        radius: 595,
        minScale: 4.4,
        maxScale: 44.79,
        perspective: 85
    }, EASE_87),
    variant(globeRef, 'globe-r14', 'Sphere 14', {
        count: 41,
        motion: 'stepped',
        stops: 6,
        radius: 905,
        minScale: 19.59,
        maxScale: 66.06,
        distance: 150,
        perspective: 105
    }, EASE_87),
    variant(globeRef, 'globe-r15', 'Sphere 15', {
        count: 60,
        motion: 'stepped',
        stops: 6,
        radius: 165,
        minScale: 6.73,
        maxScale: 23.99,
        distance: 150,
        perspective: 160
    }, {
        id: 'custom',
        bezier: [
            0.76,
            0,
            0.24,
            1
        ]
    }),
    variant(globeRef, 'globe-r16', 'Sphere 16', {
        radius: 480,
        minScale: 1.19,
        maxScale: 13.77,
        fade: 23,
        distance: 750,
        direction: 'reverse',
        roll: 33,
        perspective: 135
    }, LINEAR)
];

Object.assign(exports,{globeRefVariants});
},
"templates/refScene3d":(require,exports)=>{
const { multiplyQuaternion, normalizeQuaternion, quaternionFromEuler, slerpQuaternion }=require("lib/tilt3d");
const { clamp }=require("lib/motion");
const REF_H = 1440;
const refScale = (height)=>height / REF_H;
function refFocal(model, perspective, height) {
    const s = Math.max(0.001, perspective / 100);
    if (model === 'carousel3d') return 600 * s * (1080 / 1350);
    return 1000 / s;
}
function refCamera(model, perspective, distance, height, reach = 0) {
    const focal = refFocal(model, perspective, height);
    const k = refScale(height);
    return {
        fov: 2 * Math.atan(REF_H / 2 / focal) * 180 / Math.PI,
        distance: Math.max(0.01, Math.abs(distance) / focal),
        far: Math.max(2000, (Math.abs(distance) + reach) * k * 3),
        near: Math.max(0.1, Math.max(2000, (Math.abs(distance) + reach) * k * 3) / 50000)
    };
}
function refSpinRadians(model, frame, totalFrames, easedPhase, count, cycles, cycleDeg) {
    const u = frame / Math.max(1, totalFrames);
    if (cycles === 0 || model === 'continuous' && cycleDeg === 0) return 0;
    if (model === 'continuous') {
        const beats = Math.max(1, Math.round(Math.abs(cycles)));
        const revolutions = Math.max(1, Math.round(Math.abs(cycles * cycleDeg) / 360));
        return easedPhase(u * beats) / beats * revolutions * Math.PI * 2 * Math.sign(cycles * cycleDeg);
    }
    const steps = Math.max(1, Math.round(Math.abs(cycles))) * Math.max(1, count);
    return easedPhase(u * steps) * (Math.PI * 2 / Math.max(1, count)) * Math.sign(cycles);
}
function rotateVec(v, q) {
    const tx = 2 * (q.y * v.z - q.z * v.y);
    const ty = 2 * (q.z * v.x - q.x * v.z);
    const tz = 2 * (q.x * v.y - q.y * v.x);
    return {
        x: v.x + q.w * tx + (q.y * tz - q.z * ty),
        y: v.y + q.w * ty + (q.z * tx - q.x * tz),
        z: v.z + q.w * tz + (q.x * ty - q.y * tx)
    };
}
function radialQuat(d) {
    let ax = {
        x: 0 * d.z - 1 * d.y,
        y: 1 * d.x - 0 * d.z,
        z: 0 * d.y - 0 * d.x
    };
    let len = Math.hypot(ax.x, ax.y, ax.z);
    if (len < 1e-4) {
        ax = {
            x: 0 * d.z - 0 * d.y,
            y: 0 * d.x - 1 * d.z,
            z: 1 * d.y - 0 * d.x
        };
        len = Math.max(1e-6, Math.hypot(ax.x, ax.y, ax.z));
    }
    ax = {
        x: ax.x / len,
        y: ax.y / len,
        z: ax.z / len
    };
    const ay = {
        x: d.y * ax.z - d.z * ax.y,
        y: d.z * ax.x - d.x * ax.z,
        z: d.x * ax.y - d.y * ax.x
    };
    return quatFromBasis(ax, ay, d);
}
function quatFromBasis(x, y, z) {
    const m00 = x.x, m01 = y.x, m02 = z.x;
    const m10 = x.y, m11 = y.y, m12 = z.y;
    const m20 = x.z, m21 = y.z, m22 = z.z;
    const trace = m00 + m11 + m22;
    if (trace > 0) {
        const s = 0.5 / Math.sqrt(trace + 1);
        return normalizeQuaternion({
            x: (m21 - m12) * s,
            y: (m02 - m20) * s,
            z: (m10 - m01) * s,
            w: 0.25 / s
        });
    }
    if (m00 > m11 && m00 > m22) {
        const s = 2 * Math.sqrt(1 + m00 - m11 - m22);
        return normalizeQuaternion({
            x: 0.25 * s,
            y: (m01 + m10) / s,
            z: (m02 + m20) / s,
            w: (m21 - m12) / s
        });
    }
    if (m11 > m22) {
        const s = 2 * Math.sqrt(1 + m11 - m00 - m22);
        return normalizeQuaternion({
            x: (m01 + m10) / s,
            y: 0.25 * s,
            z: (m12 + m21) / s,
            w: (m02 - m20) / s
        });
    }
    const s = 2 * Math.sqrt(1 + m22 - m00 - m11);
    return normalizeQuaternion({
        x: (m02 + m20) / s,
        y: (m12 + m21) / s,
        z: 0.25 * s,
        w: (m10 - m01) / s
    });
}
const conjugate = (q)=>({
        x: -q.x,
        y: -q.y,
        z: -q.z,
        w: q.w
    });
const eulerQuat = (x, y, z)=>quaternionFromEuler(x, y, z);
const mulQuat = (a, b)=>multiplyQuaternion(a, b);
const slerp = (a, b, t)=>slerpQuaternion(a, b, t);
function refDepthDim(fade, depth01) {
    const p = clamp(fade / 100, 0, 1);
    if (p <= 0) return 0;
    const gain = 1 + p * p * 20;
    return clamp(Math.min(clamp(depth01, 0, 1) * gain, 1) * p, 0, 1);
}
function refStopIndex(step, count) {
    if (count <= 2) return 0;
    const target = Math.max(1, Math.round(count * 0.618033988749895));
    let stride = 1;
    outer: for(let n = 0; n < count; n++){
        for (const cand of [
            target - n,
            target + n
        ]){
            if (cand >= 1 && cand < count && gcd(cand, count) === 1) {
                stride = cand;
                break outer;
            }
        }
    }
    return (step * stride % count + count) % count;
}
function gcd(a, b) {
    let x = Math.abs(a), y = Math.abs(b);
    while(y){
        const t = y;
        y = x % y;
        x = t;
    }
    return x;
}
function flatFallback(p, ctx, base = 340) {
    const projected = p.scale * p.project;
    const cap = Math.max(ctx.width, ctx.height) * 8 / base;
    const wash = projected > cap;
    return {
        x: p.x * p.project,
        y: p.y * p.project,
        scale: Math.min(projected, cap),
        rotation: 0,
        alpha: wash ? 0 : p.alpha,
        dim: p.dim,
        depth: p.depth
    };
}

Object.assign(exports,{REF_H,refScale,refFocal,refCamera,refSpinRadians,rotateVec,radialQuat,quatFromBasis,conjugate,eulerQuat,mulQuat,slerp,refDepthDim,refStopIndex,flatFallback});
},
"templates/spiralRef":(require,exports)=>{
const { clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const { flatFallback, refCamera, refDepthDim, refFocal, refScale, refSpinRadians, quatFromBasis, rotateVec, mulQuat, eulerQuat }=require("templates/refScene3d");
const BASE = 340;
const DEG = Math.PI / 180;
function coilPoint(i, n, radius, turns, height) {
    const u = n === 1 ? 0.5 : (i + 0.5) / n;
    const a = u * Math.max(1e-4, turns) * Math.PI * 2;
    return {
        x: radius * Math.cos(a),
        y: -height / 2 + u * height,
        z: radius * Math.sin(a)
    };
}
const coil = {
    meta: {
        id: 'coil-01',
        name: 'Helix 05',
        group: 'Helix & Spiral',
        engine: 'webgl',
        isNew: true,
        defaultEasing: {
            id: 'linear'
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 6,
            max: 160,
            step: 1,
            default: 70
        },
        {
            key: 'turns',
            label: 'Turns',
            type: 'slider',
            min: 0.5,
            max: 12,
            step: 0.5,
            default: 6,
            section: 'Layout'
        },
        {
            key: 'radius',
            label: 'Radius',
            type: 'slider',
            min: 100,
            max: 3200,
            step: 5,
            default: 1060,
            section: 'Layout'
        },
        {
            key: 'height',
            label: 'Height',
            type: 'slider',
            min: 500,
            max: 9000,
            step: 50,
            default: 5000,
            section: 'Layout'
        },
        {
            key: 'planeSize',
            label: 'Plane Size',
            type: 'slider',
            min: 30,
            max: 900,
            step: 5,
            default: 250,
            section: 'Layout'
        },
        {
            key: 'autoFaceCamera',
            label: 'Face Camera',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'on',
            section: 'Layout'
        },
        {
            key: 'flipImage',
            label: 'Mirror',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Layout',
            description: 'Show every card\u2019s reverse \u2014 what a coil filmed from the inside needs.'
        },
        {
            key: 'cameraView',
            label: 'View',
            type: 'pills',
            options: [
                'side',
                'down'
            ],
            default: 'side',
            section: 'Depth',
            description: 'down films the coil from directly above.'
        },
        {
            key: 'wobble',
            label: 'Wobble',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%',
            section: 'Motion',
            description: 'Nutate the whole coil in step with its spin.'
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%',
            section: 'Depth'
        },
        {
            key: 'distance',
            label: 'Distance',
            type: 'slider',
            min: 0,
            max: 6000,
            step: 50,
            default: 3050,
            section: 'Depth'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 10,
            max: 300,
            step: 5,
            default: 100,
            section: 'Depth'
        },
        {
            key: 'cycles',
            label: 'Cycles',
            type: 'slider',
            min: 0.25,
            max: 12,
            step: 0.25,
            default: 1,
            section: 'Motion'
        },
        {
            key: 'cycleDeg',
            label: 'Cycle Turn',
            type: 'slider',
            min: 15,
            max: 360,
            step: 15,
            default: 360,
            unit: '°',
            section: 'Motion',
            description: 'Combined with Cycles and rounded to whole revolutions for a seamless loop.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 0
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>flatFallback(coilPose(frame, index, count, v, ctx), ctx, BASE),
    transform3d: (frame, index, count, v, ctx)=>{
        const p = coilPose(frame, index, count, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: p.z,
            quaternion: p.quat,
            scale: p.scale,
            alpha: p.alpha,
            dim: p.dim
        };
    },
    camera: (v, ctx)=>refCamera('spiral', v.perspective, v.distance, ctx.height, Math.max(v.radius, v.height / 2) + v.planeSize)
};
function coilPose(frame, index, count, v, ctx) {
    const n = Math.max(1, Math.round(count));
    const k = refScale(ctx.height);
    const radius = Math.max(1, v.radius);
    const camZ = Math.abs(v.distance);
    const dir = v.direction === 'reverse' ? -1 : 1;
    const spinAngle = dir * refSpinRadians('continuous', frame, ctx.totalFrames, ctx.easedPhase, n, Math.max(1, Math.round(v.cycles * v.cycleDeg / 360)), 360);
    const spin = eulerQuat(0, spinAngle, 0);
    const w = clamp(v.wobble, 0, 100) / 100 * 0.6;
    const nutate = w > 0 ? eulerQuat(w * Math.cos(spinAngle), 0, w * Math.sin(spinAngle)) : {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    };
    const overhead = v.cameraView === 'down' ? eulerQuat(Math.PI / 2, 0, 0) : {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    };
    const rig = mulQuat(overhead, nutate);
    const total = mulQuat(rig, spin);
    const local = coilPoint(index % n, n, radius, v.turns, v.height);
    const world = rotateVec(local, total);
    const gone = {
        x: 0,
        y: 0,
        z: 0,
        quat: {
            x: 0,
            y: 0,
            z: 0,
            w: 1
        },
        scale: 0,
        project: 1,
        alpha: 0,
        dim: 0,
        depth: -1
    };
    const depth = camZ - world.z;
    if (depth <= 1) return gone;
    const half = {
        x: 0,
        y: 1,
        z: 0,
        w: 0
    };
    const mirror = v.flipImage === 'on';
    let quat = mirror ? half : {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    };
    if (v.autoFaceCamera === 'off') {
        const nx = Math.hypot(local.x, local.z) > 1e-6 ? {
            x: local.x,
            y: 0,
            z: local.z
        } : {
            x: 0,
            y: 0,
            z: 1
        };
        const len = Math.hypot(nx.x, nx.z);
        const zAxis = {
            x: nx.x / len,
            y: 0,
            z: nx.z / len
        };
        const xAxis = {
            x: zAxis.z,
            y: 0,
            z: -zAxis.x
        };
        const yAxis = {
            x: 0,
            y: 1,
            z: 0
        };
        const facing = quatFromBasis(xAxis, yAxis, zAxis);
        quat = mulQuat(total, mirror ? mulQuat(facing, half) : facing);
    }
    const aspect = Math.max(0.05, ctx.cardAspect ?? 3 / 4);
    const scale = v.planeSize * k / (BASE * aspect);
    const project = refFocal('spiral', v.perspective, ctx.height) / depth;
    return {
        x: world.x * k + v.offset.x,
        y: -world.y * k + v.offset.y,
        z: world.z * k,
        quat,
        scale,
        project,
        alpha: 1,
        dim: refDepthDim(v.fade, (radius - world.z) / (2 * radius)),
        depth: world.z
    };
}
const LINEAR = {
    id: 'linear'
};
const coilVariants = [
    coil,
    variant(coil, 'coil-02', 'Helix 06', {
        count: 72,
        turns: 3.5,
        radius: 1435,
        planeSize: 265,
        fade: 43,
        distance: 3150,
        direction: 'reverse',
        autoFaceCamera: 'off'
    }, LINEAR),
    variant(coil, 'coil-03', 'Helix 07', {
        count: 33,
        turns: 2,
        radius: 1195,
        planeSize: 320,
        distance: 3100,
        direction: 'reverse'
    }, LINEAR),
    variant(coil, 'coil-04', 'Helix 08', {
        count: 55,
        turns: 10,
        radius: 915,
        planeSize: 300,
        distance: 0,
        direction: 'reverse',
        perspective: 215
    }, LINEAR),
    variant(coil, 'coil-05', 'Helix 09', {
        count: 120,
        turns: 3,
        radius: 955,
        planeSize: 145,
        fade: 29,
        distance: 1200,
        perspective: 300
    }, LINEAR),
    variant(coil, 'coil-06', 'Helix 10', {
        count: 120,
        turns: 2,
        radius: 450,
        planeSize: 50,
        cycles: 12,
        cycleDeg: 60,
        distance: 700,
        perspective: 260
    }, LINEAR),
    variant(coil, 'coil-07', 'Helix 11', {
        count: 73,
        turns: 7.5,
        radius: 1595,
        planeSize: 235,
        wobble: 50,
        distance: 3450,
        cameraView: 'down'
    }, LINEAR),
    variant(coil, 'coil-08', 'Helix 12', {
        count: 73,
        turns: 2,
        radius: 1535,
        planeSize: 170,
        distance: 3450,
        cameraView: 'down'
    }, LINEAR),
    variant(coil, 'coil-09', 'Helix 13', {
        flipImage: 'on',
        count: 53,
        turns: 10,
        radius: 3000,
        planeSize: 810,
        cycles: 12,
        cycleDeg: 60,
        distance: 4650,
        direction: 'reverse',
        cameraView: 'down',
        perspective: 140,
        autoFaceCamera: 'off'
    }, {
        id: 'custom',
        bezier: [
            0.8,
            0.27,
            0.2,
            0.75
        ]
    })
];

Object.assign(exports,{coilVariants});
},
"templates/ring3dRef":(require,exports)=>{
const { clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const { flatFallback, refCamera, refDepthDim, refFocal, refScale, refSpinRadians, rotateVec, mulQuat, eulerQuat }=require("templates/refScene3d");
const BASE = 340;
const DEG = Math.PI / 180;
const HALF_TURN = {
    x: 0,
    y: 1,
    z: 0,
    w: 0
};
function ringPose(kind, frame, index, count, v, ctx) {
    const n = Math.max(1, Math.round(count));
    const k = refScale(ctx.height);
    const radius = Math.max(1, v.orbitRadius);
    const camZ = Math.abs(v.distance);
    const dir = v.direction === 'reverse' ? -1 : 1;
    const vertical = kind === 'ring' && v.axis === 'vertical';
    const spinAngle = dir * refSpinRadians(kind === 'carousel' ? 'continuous' : 'step', frame, ctx.totalFrames, ctx.easedPhase, n, v.cycles, v.cycleDeg);
    const spin = vertical ? eulerQuat(-spinAngle, 0, 0) : eulerQuat(0, spinAngle, 0);
    const rx = v.rotationX * DEG, ry = v.rotationY * DEG, rz = v.rotationZ * DEG;
    const authored = kind === 'carousel' ? mulQuat(mulQuat(eulerQuat(0, 0, rz), eulerQuat(0, ry, 0)), eulerQuat(rx, 0, 0)) : eulerQuat(rx, ry, rz);
    const mirror = kind === 'carousel' ? {
        x: 1,
        y: 0,
        z: 0,
        w: 0
    } : {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    };
    const total = mulQuat(mirror, mulQuat(authored, spin));
    const c = index % n / n * Math.PI * 2;
    const sin = Math.sin(c), cos = Math.cos(c);
    let local;
    let face;
    if (kind === 'carousel') {
        local = {
            x: radius * cos,
            y: 0,
            z: radius * sin
        };
        const b = ((180 - index % n / n * 360) % 180 + 180) % 180 * DEG;
        face = mulQuat(eulerQuat(0, b, 0), mirror);
    } else if (vertical) {
        local = {
            x: 0,
            y: -radius * sin,
            z: radius * cos
        };
        face = eulerQuat(c, 0, 0);
    } else {
        local = {
            x: radius * sin,
            y: 0,
            z: radius * cos
        };
        face = eulerQuat(0, c, 0);
    }
    const flipped = v.flipImage === 'on';
    const world = rotateVec(local, total);
    const quat = mulQuat(total, flipped ? mulQuat(face, HALF_TURN) : face);
    const gone = {
        x: 0,
        y: 0,
        z: 0,
        quat: {
            x: 0,
            y: 0,
            z: 0,
            w: 1
        },
        scale: 0,
        project: 1,
        alpha: 0,
        dim: 0,
        depth: -1,
        bend: 0
    };
    const depth = camZ - world.z;
    if (depth <= 1) return gone;
    if (kind === 'ring' && v.backface === 'hide') {
        const normal = rotateVec({
            x: 0,
            y: 0,
            z: 1
        }, quat);
        const toCam = {
            x: -world.x,
            y: -world.y,
            z: camZ - world.z
        };
        const len = Math.max(1e-6, Math.hypot(toCam.x, toCam.y, toCam.z));
        if ((normal.x * toCam.x + normal.y * toCam.y + normal.z * toCam.z) / len <= 0) return gone;
    }
    const aspect = Math.max(0.05, ctx.cardAspect ?? 3 / 4);
    const scale = v.planeSize * k / (BASE * aspect);
    const bend = v.surface === 'cylinder' ? (flipped ? 1 : -1) * clamp(v.planeSize / (8 * radius), 0, 0.45) : 0;
    const project = refFocal(kind === 'carousel' ? 'carousel3d' : 'ring3d', v.perspective, ctx.height) / depth;
    return {
        x: world.x * k + v.offsetX / 100 * ctx.width,
        y: -world.y * k + v.offsetY / 100 * ctx.height,
        z: world.z * k,
        quat,
        scale,
        project,
        alpha: 1,
        dim: refDepthDim(v.fade, (radius - world.z) / (2 * radius)),
        depth: world.z,
        bend
    };
}
const SHARED_CONTROLS = [
    {
        key: 'direction',
        label: 'Direction',
        type: 'pills',
        options: [
            'forward',
            'reverse'
        ],
        default: 'forward',
        section: 'Motion'
    },
    {
        key: 'count',
        label: 'Count',
        type: 'slider',
        min: 3,
        max: 40,
        step: 1,
        default: 10
    },
    {
        key: 'planeSize',
        label: 'Plane Size',
        type: 'slider',
        min: 50,
        max: 9000,
        step: 1,
        default: 3015,
        section: 'Layout'
    },
    {
        key: 'orbitRadius',
        label: 'Ring Radius',
        type: 'slider',
        min: 50,
        max: 14000,
        step: 1,
        default: 10915,
        section: 'Layout'
    },
    {
        key: 'rotationX',
        label: 'Pitch',
        type: 'slider',
        min: -180,
        max: 360,
        step: 1,
        default: 0,
        unit: '°',
        section: 'Layout'
    },
    {
        key: 'rotationY',
        label: 'Yaw',
        type: 'slider',
        min: -180,
        max: 360,
        step: 1,
        default: 0,
        unit: '°',
        section: 'Layout'
    },
    {
        key: 'rotationZ',
        label: 'Roll',
        type: 'slider',
        min: -180,
        max: 360,
        step: 1,
        default: 0,
        unit: '°',
        section: 'Layout'
    },
    {
        key: 'fade',
        label: 'Fade',
        type: 'slider',
        min: 0,
        max: 100,
        step: 1,
        default: 0,
        unit: '%',
        section: 'Depth'
    },
    {
        key: 'distance',
        label: 'Distance',
        type: 'slider',
        min: 0,
        max: 30000,
        step: 1,
        default: 24212,
        section: 'Depth'
    },
    {
        key: 'perspective',
        label: 'Perspective',
        type: 'slider',
        min: 10,
        max: 300,
        step: 5,
        default: 100,
        section: 'Depth'
    },
    {
        key: 'cycles',
        label: 'Cycles',
        type: 'slider',
        min: 0.25,
        max: 12,
        step: 0.25,
        default: 1,
        section: 'Motion',
        description: 'Rounded to complete rotations or complete tours of the stops so the clip loops.'
    },
    {
        key: 'cornerRadius',
        label: 'Corner Radius',
        type: 'slider',
        min: 0,
        max: 400,
        step: 1,
        default: 0
    },
    {
        key: 'offsetX',
        label: 'Shift X',
        type: 'slider',
        min: -50,
        max: 50,
        step: 0.5,
        default: 0,
        unit: '%',
        section: 'Layout',
        precision: 1
    },
    {
        key: 'offsetY',
        label: 'Shift Y',
        type: 'slider',
        min: -50,
        max: 50,
        step: 0.5,
        default: 0,
        unit: '%',
        section: 'Layout',
        precision: 1
    }
];
const ring = {
    meta: {
        id: 'ring-base',
        name: 'Ring',
        group: 'Orbit',
        engine: 'webgl',
        isNew: true,
        catalog3d: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.86,
                0.14,
                0.14,
                0.86
            ]
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'axis',
            label: 'Axis',
            type: 'pills',
            options: [
                'horizontal',
                'vertical'
            ],
            default: 'horizontal',
            section: 'Motion'
        },
        ...SHARED_CONTROLS,
        {
            key: 'surface',
            label: 'Surface',
            type: 'pills',
            options: [
                'flat',
                'cylinder'
            ],
            default: 'flat',
            section: 'Layout',
            description: 'cylinder bends each card onto the ring it rides.'
        },
        {
            key: 'flipImage',
            label: 'Mirror',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Layout',
            description: 'Show every card\u2019s reverse. What a ring filmed from the inside needs, or its images read backwards.'
        },
        {
            key: 'backface',
            label: 'Backface',
            type: 'pills',
            options: [
                'show',
                'hide'
            ],
            default: 'show',
            section: 'Depth'
        },
        {
            key: 'cycleDeg',
            label: 'Cycle Turn',
            type: 'slider',
            min: 15,
            max: 360,
            step: 15,
            default: 360,
            unit: '°',
            section: 'Motion',
            advanced: true
        }
    ],
    transform: (frame, index, count, v, ctx)=>flatFallback(ringPose('ring', frame, index, count, v, ctx), ctx, BASE),
    transform3d: (frame, index, count, v, ctx)=>{
        const p = ringPose('ring', frame, index, count, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: p.z,
            quaternion: p.quat,
            bend: p.bend,
            scale: p.scale,
            alpha: p.alpha,
            dim: p.dim
        };
    },
    camera: (v, ctx)=>refCamera('ring3d', v.perspective, v.distance, ctx.height, v.orbitRadius + v.planeSize)
};
const carousel3d = {
    meta: {
        id: 'carousel3d-01',
        name: 'Carousel 3D 01',
        group: 'Spinner',
        engine: 'webgl',
        isNew: true,
        defaultEasing: {
            id: 'linear'
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        ...SHARED_CONTROLS.map((c)=>c.key === 'count' ? {
                ...c,
                default: 12
            } : c.key === 'planeSize' ? {
                ...c,
                min: 50,
                max: 1200,
                default: 400
            } : c.key === 'orbitRadius' ? {
                ...c,
                min: 50,
                max: 2000,
                default: 280
            } : c.key === 'distance' ? {
                ...c,
                min: 0,
                max: 6000,
                default: 1300
            } : c.key === 'perspective' ? {
                ...c,
                default: 140
            } : c.key === 'rotationX' ? {
                ...c,
                default: 30
            } : c.key === 'rotationY' ? {
                ...c,
                default: 38
            } : c),
        {
            key: 'flipImage',
            label: 'Mirror',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Layout'
        },
        {
            key: 'cycleDeg',
            label: 'Cycle Turn',
            type: 'slider',
            min: 15,
            max: 360,
            step: 15,
            default: 360,
            unit: '°',
            section: 'Motion'
        }
    ],
    transform: (frame, index, count, v, ctx)=>flatFallback(ringPose('carousel', frame, index, count, v, ctx), ctx, BASE),
    transform3d: (frame, index, count, v, ctx)=>{
        const p = ringPose('carousel', frame, index, count, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: p.z,
            quaternion: p.quat,
            scale: p.scale,
            alpha: p.alpha,
            dim: p.dim
        };
    },
    camera: (v, ctx)=>refCamera('carousel3d', v.perspective, v.distance, ctx.height, v.orbitRadius + v.planeSize)
};
const E86 = {
    id: 'custom',
    bezier: [
        0.86,
        0.14,
        0.14,
        0.86
    ]
};
const LIN = {
    id: 'linear'
};
const HIDDEN_RING_CATALOG_IDS = new Set([
    'ring-r03',
    'ring-r06',
    'ring-r07',
    'ring-r12',
    'ring-r15'
]);
const BOX_CATALOG_NAMES = {
    'ring-r02': 'Box Fold',
    'ring-r08': 'Box Inside',
    'ring-r09': 'Box Inside Vertical',
    'ring-r10': 'Box Fold Open',
    'ring-r11': 'Box Tower'
};
const ringRefVariants = [
    variant(ring, 'ring-r01', 'Ring 01', {
        axis: 'vertical',
        distance: 18770
    }, E86),
    variant(ring, 'ring-r02', 'Ring 02', {
        axis: 'vertical',
        count: 4,
        cycles: 2,
        distance: 15683,
        planeSize: 7940,
        orbitRadius: 5270
    }, E86),
    variant(ring, 'ring-r03', 'Ring 03', {
        offsetY: -3.5,
        rotationX: 12
    }, LIN),
    variant(ring, 'ring-r04', 'Ring 04', {
        axis: 'vertical',
        count: 15,
        distance: 20302,
        planeSize: 1566
    }, E86),
    variant(ring, 'ring-r05', 'Ring 05', {
        count: 15,
        distance: 23257,
        planeSize: 1566
    }, E86),
    variant(ring, 'ring-r06', 'Ring 06', {
        flipImage: 'on',
        distance: 0,
        planeSize: 4041,
        rotationY: 180,
        orbitRadius: 7235,
        perspective: 140
    }, E86),
    variant(ring, 'ring-r07', 'Ring 07', {
        flipImage: 'on',
        axis: 'vertical',
        distance: 0,
        rotationX: 180,
        rotationZ: 180,
        orbitRadius: 7587
    }, E86),
    variant(ring, 'ring-r08', 'Ring 08', {
        flipImage: 'on',
        count: 4,
        distance: 1511,
        planeSize: 3889,
        rotationY: 180,
        orbitRadius: 5934
    }, E86),
    variant(ring, 'ring-r09', 'Ring 09', {
        flipImage: 'on',
        axis: 'vertical',
        count: 4,
        distance: 1511,
        planeSize: 3889,
        rotationX: 180,
        rotationZ: 180,
        orbitRadius: 5934
    }, E86),
    variant(ring, 'ring-r10', 'Ring 10', {
        axis: 'vertical',
        count: 4,
        cycles: 2,
        distance: 15683,
        planeSize: 7105,
        orbitRadius: 6556
    }, E86),
    variant(ring, 'ring-r11', 'Ring 11', {
        axis: 'vertical',
        backface: 'hide',
        distance: 16706,
        planeSize: 4222,
        orbitRadius: 8662,
        perspective: 110
    }, {
        id: 'custom',
        bezier: [
            0.33,
            0,
            0,
            1
        ]
    }),
    variant(ring, 'ring-r12', 'Ring 12', {
        count: 16,
        offsetY: 5,
        surface: 'cylinder',
        distance: 20302,
        planeSize: 2478,
        rotationX: 20,
        rotationY: 230,
        rotationZ: 48,
        orbitRadius: 9047
    }, LIN),
    variant(ring, 'ring-r13', 'Ring 13', {
        axis: 'vertical',
        surface: 'cylinder',
        distance: 16754,
        planeSize: 4222,
        orbitRadius: 8920
    }, E86),
    variant(ring, 'ring-r14', 'Ring 14', {
        flipImage: 'on',
        axis: 'vertical',
        surface: 'cylinder',
        distance: 7740,
        planeSize: 4222,
        rotationZ: 180,
        orbitRadius: 8920,
        perspective: 90
    }, E86),
    variant(ring, 'ring-r15', 'Ring 15', {
        flipImage: 'on',
        count: 16,
        surface: 'cylinder',
        distance: 4214,
        planeSize: 2478,
        rotationY: 360,
        orbitRadius: 7073,
        perspective: 120
    }, LIN)
].map((template)=>({
        ...template,
        meta: {
            ...template.meta,
            ...BOX_CATALOG_NAMES[template.meta.id] ? {
                group: 'Box',
                name: BOX_CATALOG_NAMES[template.meta.id]
            } : {},
            catalogHidden: HIDDEN_RING_CATALOG_IDS.has(template.meta.id)
        }
    }));
const carousel3dRefVariants = [
    carousel3d,
    variant(carousel3d, 'carousel3d-02', 'Carousel 3D 02', {
        count: 9,
        cycles: 6,
        cycleDeg: 60,
        distance: 990,
        direction: 'reverse',
        rotationX: 6,
        rotationY: 18,
        rotationZ: -17,
        orbitRadius: 330,
        perspective: 100
    }, E86),
    variant(carousel3d, 'carousel3d-03', 'Carousel 3D 03', {
        count: 12,
        cycles: 2,
        cycleDeg: 180,
        distance: 1870,
        direction: 'reverse',
        rotationX: 0,
        rotationY: -17,
        orbitRadius: 330,
        perspective: 210
    }, E86),
    variant(carousel3d, 'carousel3d-04', 'Carousel 3D 04', {
        count: 9,
        cycles: 6,
        cycleDeg: 60,
        offsetX: 50.5,
        distance: 1250,
        direction: 'reverse',
        planeSize: 410,
        rotationX: 0,
        rotationY: 0,
        orbitRadius: 210,
        perspective: 300
    }, E86),
    variant(carousel3d, 'carousel3d-05', 'Carousel 3D 05', {
        count: 33,
        offsetY: -6,
        distance: 1370,
        direction: 'reverse',
        planeSize: 250,
        rotationX: 22,
        rotationY: 0,
        orbitRadius: 480,
        perspective: 160
    }, LIN)
].map((template)=>({
        ...template,
        meta: {
            ...template.meta,
            catalogHidden: template.meta.id !== 'carousel3d-04'
        }
    }));

Object.assign(exports,{ringRefVariants,carousel3dRefVariants});
},
"templates/spiral":(require,exports)=>{
const { loopCycles }=require("lib/motion");
const { canvasScale }=require("templates/lattice");
const { variant }=require("templates/variant");
const BASE = 340;
const HELIX_RATE = 0.2;
const lerp = (a, b, t)=>a + (b - a) * t;
function helixCopies(v, ctx) {
    const k = canvasScale(ctx);
    const span = Math.max(1, v.count * v.pitch) * k;
    const extent = ctx.height + (2 * Math.abs(v.offset?.y ?? 0) + v.cardSize * 1.15) * k;
    const n = Math.ceil(extent / span + 2);
    return n % 2 ? n : n + 1;
}
const spiral = {
    meta: {
        id: 'spiral-01',
        name: 'Helix 01',
        group: 'Helix & Spiral',
        repeatAssets: true,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 8,
            max: 70,
            step: 1,
            default: 40
        },
        {
            key: 'radius',
            label: 'Radius',
            type: 'slider',
            min: 80,
            max: 600,
            step: 1,
            default: 300
        },
        {
            key: 'turns',
            label: 'Turns',
            type: 'slider',
            min: 1,
            max: 6,
            step: 1,
            default: 3
        },
        {
            key: 'pitch',
            label: 'Pitch',
            type: 'slider',
            min: 10,
            max: 120,
            step: 1,
            default: 40
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 20,
            max: 300,
            step: 1,
            default: 110
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.05,
            default: 0.2,
            unit: '×',
            precision: 2,
            description: 'Helix motion multiplier. Low values select the slowest seamless traversal supported by the clip.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    layerCount: (v, ctx)=>Math.max(1, Math.round(v.count)) * helixCopies(v, ctx),
    mediaCount: (v)=>Math.max(1, Math.round(v.count)),
    mediaIndex: (index, _count, v)=>index % Math.max(1, Math.round(v.count)),
    transform: (frame, index, count, v, ctx)=>{
        frame = (frame % ctx.totalFrames + ctx.totalFrames) % ctx.totalFrames;
        const k = canvasScale(ctx);
        const motifCount = Math.max(1, Math.round(v.count));
        const copies = count === motifCount * helixCopies(v, ctx) ? count / motifCount : 1;
        const n = copies === 1 ? count : motifCount;
        const i = index % n;
        const dir = v.direction === 'reverse' ? -1 : 1;
        const t = frame / ctx.totalFrames * loopCycles(v.speed * HELIX_RATE, ctx.duration) * dir;
        const sizeFactor = v.cardSize * k / BASE;
        const a = i * (Math.PI * 2 * v.turns / n) + t * Math.PI * 2;
        const x = (Math.sin(a) * v.radius + v.offset.x) * k;
        const depthN = (Math.cos(a) + 1) / 2;
        const span = Math.max(1, n * v.pitch) * k;
        const raw = i * v.pitch * k - t * span;
        const y = (raw % span + span) % span - span / 2 + (Math.floor(index / n) - (copies - 1) / 2) * span + v.offset.y * k;
        const scale = sizeFactor * lerp(0.4, 1.15, depthN);
        const localY = y - v.offset.y * k;
        const edge = Math.max(0, Math.min(1, (span / 2 - Math.abs(localY)) / Math.max(1, v.cardSize * k)));
        const alpha = lerp(0.2, 1, depthN) * (copies > 1 ? 1 : edge * edge * (3 - 2 * edge));
        return {
            x,
            y,
            scale,
            rotation: 0,
            alpha,
            depth: depthN
        };
    }
};
const spiralVariants = [
    spiral,
    variant(spiral, 'spiral-02', 'Helix 02', {
        turns: 5,
        radius: 200,
        pitch: 30,
        speed: 0.18
    }),
    variant(spiral, 'spiral-03', 'Helix 03', {
        turns: 2,
        radius: 480,
        pitch: 70,
        count: 30,
        speed: 0.14
    }),
    variant(spiral, 'spiral-04', 'Helix 04', {
        turns: 6,
        radius: 140,
        pitch: 20,
        count: 60,
        cardSize: 80,
        speed: 0.16
    })
];

Object.assign(exports,{spiralVariants});
},
"templates/spiralImages":(require,exports)=>{
const { TAU, clamp, frac }=require("lib/motion");
const { variant }=require("templates/variant");
const { canvasScale }=require("templates/lattice");
const BASE = 340;
const SPIRAL_RATE = 0.3;
const arcFromCentre = (u, k)=>(k * u * Math.sqrt(1 + k * k * u * u) + Math.asinh(k * u)) / (2 * k);
function radiusForArc(f, k) {
    const target = clamp(f, 0, 1) * arcFromCentre(1, k);
    let u = clamp(Math.sqrt(2 * target / k), 0, 1);
    for(let i = 0; i < 8; i++){
        u = clamp(u - (arcFromCentre(u, k) - target) / Math.sqrt(1 + k * k * u * u), 0, 1);
    }
    return u;
}
const spiralImages = {
    meta: {
        id: 'spiral-images-01',
        name: 'Spiral 01',
        group: 'Helix & Spiral',
        isNew: true,
        repeatAssets: true,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 6,
            max: 60,
            step: 1,
            default: 42,
            section: 'Layout'
        },
        {
            key: 'turns',
            label: 'Turns',
            type: 'slider',
            min: 0.5,
            max: 8,
            step: 0.1,
            default: 3.5,
            section: 'Layout',
            precision: 1
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 20,
            max: 160,
            step: 1,
            default: 90,
            section: 'Layout',
            unit: '%',
            description: 'Outer radius, as a share of the canvas short edge. Above ~55% the outermost arm sweeps off frame, which is where the default sits.'
        },
        {
            key: 'spacing',
            label: 'Card Spacing',
            type: 'slider',
            min: 50,
            max: 200,
            step: 5,
            default: 100,
            section: 'Layout',
            unit: '%',
            description: 'Scales the spiral path to open or tighten the distance between neighbouring cards.'
        },
        {
            key: 'cardGap',
            label: 'Card Gap',
            type: 'slider',
            min: 0,
            max: 80,
            step: 1,
            default: 25,
            section: 'Layout',
            unit: '%',
            description: 'Minimum empty space between card edges, measured from each card slot along the spiral.'
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 40,
            max: 400,
            step: 1,
            default: 200,
            section: 'Layout'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            },
            section: 'Layout'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'inward',
                'outward'
            ],
            default: 'inward',
            section: 'Motion'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 0.5,
            step: 0.01,
            default: 0.1,
            section: 'Motion',
            unit: '×',
            precision: 2,
            description: 'Spiral motion multiplier. Low values remain genuinely slow instead of being forced to one full trip per clip.'
        },
        {
            key: 'fadeIn',
            label: 'Fade In',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 20,
            section: 'Motion',
            unit: '%',
            description: 'Share of the path a card spends fading up after it enters. The entry end follows Direction.'
        },
        {
            key: 'fadeOut',
            label: 'Fade Out',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 0,
            section: 'Motion',
            unit: '%'
        },
        {
            key: 'taper',
            label: 'Taper',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.1,
            default: 2,
            section: 'Depth',
            precision: 1,
            description: 'How hard the cards shrink toward the centre. 0 keeps every card the same size the whole way.'
        },
        {
            key: 'align',
            label: 'Alignment',
            type: 'toggle',
            options: [
                'flow',
                'upright'
            ],
            default: 'flow',
            section: 'Finish'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 5,
            section: 'Finish'
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const k = Math.max(1e-3, v.turns * TAU);
        const outward = v.direction === 'outward';
        const phase = ctx.easedPhase(frame / ctx.totalFrames * v.speed * SPIRAL_RATE * ctx.duration);
        const s = frac(index / count + (outward ? -phase : phase));
        const spacing = clamp((v.spacing ?? 100) / 100, 0.5, 2);
        const R = v.spread / 100 * spacing * Math.min(ctx.width, ctx.height);
        const centrePitch = R * arcFromCentre(1, k) / Math.max(1, count);
        const gap = clamp((v.cardGap ?? 25) / 100, 0, 0.8);
        const resolution = canvasScale(ctx);
        const spacedCardSize = Math.min(v.cardSize * resolution, centrePitch * (1 - gap));
        const u = radiusForArc(1 - s, k);
        const ang = (1 - u) * k;
        const cos = Math.cos(ang);
        const sin = Math.sin(ang);
        const rotation = v.align === 'upright' ? 0 : Math.atan2(sin - u * k * cos, -cos - u * k * sin);
        const e = outward ? 1 - s : s;
        const fadeIn = Math.max(0.015, v.fadeIn / 100);
        const fadeOut = Math.max(0.015, v.fadeOut / 100);
        let alpha = 1;
        if (fadeIn > 0 && e < fadeIn) alpha = e / fadeIn;
        else if (fadeOut > 0 && e > 1 - fadeOut) alpha = (1 - e) / fadeOut;
        return {
            x: R * u * cos + v.offset.x * resolution,
            y: -R * u * sin + v.offset.y * resolution,
            scale: spacedCardSize / BASE * Math.pow(u, v.taper * 0.5),
            rotation,
            alpha: clamp(alpha, 0, 1),
            depth: e
        };
    }
};
const legacySpiral02 = variant(spiralImages, 'spiral-images-02', 'Spiral 02 (Legacy)', {
    turns: 4,
    count: 50,
    cardSize: 135,
    spread: 75,
    spacing: 110,
    cardGap: 20,
    speed: 0.15,
    fadeIn: 12
});
const spiralImagesVariants = [
    spiralImages,
    {
        ...legacySpiral02,
        meta: {
            ...legacySpiral02.meta,
            catalogHidden: true
        }
    },
    variant(spiralImages, 'spiral-images-03', 'Spiral 02', {
        direction: 'outward',
        turns: 2.5,
        count: 22,
        cardSize: 240,
        spread: 75,
        fadeIn: 25,
        fadeOut: 25,
        taper: 1.4
    }),
    variant(spiralImages, 'spiral-images-04', 'Spiral 03', {
        align: 'upright',
        taper: 0,
        turns: 3.5,
        count: 46,
        cardSize: 110,
        spread: 70,
        spacing: 110,
        cardGap: 30,
        speed: 0.1,
        fadeIn: 10,
        fadeOut: 10
    })
];

Object.assign(exports,{spiralImagesVariants});
},
"templates/tour":(require,exports)=>{
const { loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const lerp = (a, b, t)=>a + (b - a) * t;
const h = (k)=>{
    const s = Math.sin(k * 127.1 + 1.7) * 43758.5453;
    return s - Math.floor(s);
};
const tour = {
    meta: {
        id: 'tour-01',
        name: 'Voyage 01',
        group: 'Voyage',
        repeatAssets: true,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 4,
            max: 24,
            step: 1,
            default: 14
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 400,
            step: 1,
            default: 200
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 14
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 400,
            max: 1600,
            step: 1,
            default: 1000
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 25
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.5
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const sizeFactor = v.cardSize / BASE;
        const px = (h(index) - 0.5) * v.spread;
        const py = (h(index + 37.2) - 0.5) * v.spread;
        const cardBaseSize = sizeFactor * (0.7 + h(index + 5) * 0.6);
        const u = frame / ctx.totalFrames;
        const TAU = Math.PI * 2;
        const n1 = loopCycles(v.speed * 0.7 / TAU, ctx.duration);
        const n2 = loopCycles(v.speed * 0.9 / TAU, ctx.duration);
        const n3 = loopCycles(v.speed * 0.6 / TAU, ctx.duration);
        const camX = Math.sin(TAU * u * n1) * v.spread * 0.4;
        const camY = Math.cos(TAU * u * n2) * v.spread * 0.3;
        const camZoom = 1 + v.zoom / 100 * (0.5 + 0.5 * Math.sin(TAU * u * n3));
        const x = (px - camX) * camZoom + v.offset.x;
        const y = (py - camY) * camZoom + v.offset.y;
        let scale = cardBaseSize * camZoom;
        const dist = Math.hypot(px - camX, py - camY);
        const focus = Math.max(0, 1 - dist / (v.spread * 0.35));
        scale *= 1 + focus * 0.15;
        return {
            x,
            y,
            scale,
            rotation: 0,
            alpha: lerp(0.5, 1, focus),
            depth: focus + h(index) * 0.01
        };
    }
};
const tourVariants = [
    tour,
    variant(tour, 'tour-02', 'Voyage 02', {
        spread: 700,
        zoom: 40,
        count: 18
    }),
    variant(tour, 'tour-03', 'Voyage 03', {
        spread: 1400,
        zoom: 15,
        count: 10
    }),
    variant(tour, 'tour-04', 'Voyage 04', {
        spread: 1000,
        zoom: 55,
        count: 24
    })
];

Object.assign(exports,{tourVariants});
},
"templates/gravity":(require,exports)=>{
const { variant }=require("templates/variant");
const { smoother }=require("lib/tilt3d");
const BASE = 340;
const lerp = (a, b, t)=>a + (b - a) * t;
const clamp = (x, lo, hi)=>Math.max(lo, Math.min(hi, x));
const h = (k)=>{
    const s = Math.sin(k * 127.1 + 1.7) * 43758.5453;
    return s - Math.floor(s);
};
function bounceHeight(tau, H, g, e) {
    if (tau <= 0) return H;
    if (H <= 0 || g <= 1e-6) return 0;
    const t0 = Math.sqrt(2 * H / g);
    if (tau < t0) return H - 0.5 * g * tau * tau;
    const v0 = g * t0;
    const rest = clamp(e, 0, 0.999);
    let rem = tau - t0;
    let u = v0 * rest;
    for(let k = 0; k < 40; k++){
        const T = 2 * u / g;
        if (T < 1e-4) break;
        if (rem < T) return u * rem - 0.5 * g * rem * rem;
        rem -= T;
        u *= rest;
    }
    return 0;
}
const gravity = {
    meta: {
        id: 'gravity-01',
        name: 'Bounce 01',
        group: 'Bounce',
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 14,
            step: 1,
            default: 8
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 400,
            step: 1,
            default: 200
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'gravity',
            label: 'Gravity',
            type: 'slider',
            min: 0.2,
            max: 3,
            step: 0.1,
            default: 1
        },
        {
            key: 'bounce',
            label: 'Bounce',
            type: 'slider',
            min: 0,
            max: 0.9,
            step: 0.05,
            default: 0.2
        },
        {
            key: 'friction',
            label: 'Friction',
            type: 'slider',
            min: 0,
            max: 1,
            step: 0.05,
            default: 0.4
        },
        {
            key: 'stagger',
            label: 'Stagger',
            type: 'slider',
            min: 0,
            max: 0.6,
            step: 0.02,
            default: 0.18
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 100,
            max: 800,
            step: 1,
            default: 500
        },
        {
            key: 'spin',
            label: 'Spin',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.1,
            default: 1
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: 0,
            max: 45,
            step: 1,
            default: 18
        },
        {
            key: 'drops',
            label: 'Drops',
            type: 'slider',
            min: 1,
            max: 6,
            step: 1,
            default: 2
        },
        {
            key: 'recycleFade',
            label: 'Recycle Fade',
            type: 'slider',
            min: 0,
            max: 90,
            step: 1,
            default: 30
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const cycles = Math.max(1, Math.round(v.drops));
        const cycleFrames = ctx.totalFrames / cycles;
        const fLocal = (frame % cycleFrames + cycleFrames) % cycleFrames;
        const T = fLocal / ctx.fps;
        const sizeFactor = v.cardSize / BASE;
        const cardPx = v.cardSize * sizeFactor;
        const numCols = Math.max(1, Math.min(6, Math.round(v.spread / Math.max(1, cardPx))));
        const colOf = (i)=>Math.min(numCols - 1, Math.floor(h(i + 3) * numCols));
        const col = colOf(index);
        const columnX = -v.spread / 2 + (col + 0.5) * (v.spread / numCols);
        let pileRow = 0;
        for(let j = 0; j < index; j++)if (colOf(j) === col) pileRow++;
        const floorY = ctx.height / 2 - cardPx * 0.5;
        const restY = floorY - pileRow * (cardPx * 0.35);
        const margin = cardPx;
        const spawnY = -ctx.height / 2 - margin;
        const spawnX = columnX + (h(index + 7) - 0.5) * v.spread * 0.3;
        const H = restY - spawnY;
        const start = index * v.stagger;
        const tau = T - start;
        if (tau < 0) {
            return {
                x: spawnX + v.offset.x,
                y: spawnY + v.offset.y,
                scale: sizeFactor,
                rotation: 0,
                alpha: 0,
                depth: index
            };
        }
        const g = v.gravity * 2000;
        const e = v.bounce;
        const t0 = g > 1e-6 && H > 0 ? Math.sqrt(2 * H / g) : 0;
        const v0 = g * t0;
        const eC = clamp(e, 0, 0.999);
        const tTotal = t0 + (g > 1e-6 ? 2 * v0 / g * (eC / (1 - eC)) : 0);
        const above = bounceHeight(tau, H, g, e);
        const y = restY - above;
        const driftVx = (h(index + 11) - 0.5) * 500 * (1 - v.friction);
        const airX = spawnX + driftVx * Math.min(tau, tTotal);
        const settle = tTotal > 1e-6 ? clamp(tau / tTotal, 0, 1) : 1;
        const settle2 = smoother(settle);
        const x = clamp(lerp(airX, columnX, settle2), -ctx.width / 2, ctx.width / 2);
        const spinDir = h(index + 17) < 0.5 ? -1 : 1;
        const spinSpeed = v.spin * 4;
        const airRot = spinDir * spinSpeed * Math.min(tau, tTotal);
        const restTilt = (h(index + 13) - 0.5) * 2 * v.tilt * Math.PI / 180;
        const rotation = lerp(airRot, restTilt, settle2);
        let alpha = 1;
        const fadeSpan = v.recycleFade / 100 * cycleFrames;
        if (fadeSpan > 0.5) {
            const left = cycleFrames - fLocal;
            if (left < fadeSpan) {
                const u = clamp(left / fadeSpan, 0, 1);
                alpha = u * u * (3 - 2 * u);
            }
        }
        return {
            x: x + v.offset.x,
            y: y + v.offset.y,
            scale: sizeFactor,
            rotation,
            alpha,
            depth: index
        };
    }
};
const gravityVariants = [
    gravity,
    variant(gravity, 'gravity-02', 'Bounce 02', {
        bounce: 0.7,
        friction: 0.1,
        spin: 1.6,
        stagger: 0.1,
        spread: 600
    }),
    variant(gravity, 'gravity-03', 'Bounce 03', {
        gravity: 0.35,
        bounce: 0.3,
        friction: 0.5,
        spin: 0.5,
        tilt: 12,
        stagger: 0.3,
        cardSize: 160
    })
];

Object.assign(exports,{gravityVariants});
},
"templates/parallax":(require,exports)=>{
const { TAU, clamp, hash2, lerp }=require("lib/motion");
const { canvasScale }=require("templates/lattice");
const { repeatCopies, repeatCoordinate }=require("templates/infiniteField");
const { variant }=require("templates/variant");
const BASE = 340;
const CAMERA_PATHS = {
    p1: [
        {
            c: 3,
            r: 3,
            t: 0
        },
        {
            c: 5,
            r: 2,
            t: 1 / 6
        },
        {
            c: 6,
            r: 5,
            t: 2 / 6
        },
        {
            c: 3,
            r: 5,
            t: 0.5
        },
        {
            c: 1,
            r: 4,
            t: 4 / 6
        },
        {
            c: 2,
            r: 0,
            t: 5 / 6
        },
        {
            c: 3,
            r: 3,
            t: 1
        }
    ],
    p2: [
        {
            c: 1,
            r: 3,
            t: 0
        },
        {
            c: 4,
            r: 0,
            t: 1 / 6
        },
        {
            c: 6,
            r: 4,
            t: 2 / 6
        },
        {
            c: 3,
            r: 6,
            t: 0.5
        },
        {
            c: 3,
            r: 3,
            t: 4 / 6
        },
        {
            c: 0,
            r: 6,
            t: 5 / 6
        },
        {
            c: 1,
            r: 3,
            t: 1
        }
    ],
    p3: [
        {
            c: 1,
            r: 0,
            t: 0
        },
        {
            c: 4,
            r: 0,
            t: 1 / 6
        },
        {
            c: 5,
            r: 4,
            t: 2 / 6
        },
        {
            c: 3,
            r: 6,
            t: 0.5
        },
        {
            c: 3,
            r: 3,
            t: 4 / 6
        },
        {
            c: 0,
            r: 6,
            t: 5 / 6
        },
        {
            c: 1,
            r: 0,
            t: 1
        }
    ]
};
const GRID_CENTRE = 3;
const GRID_REACH = 3;
const PAN_PER_CELL = 0.20;
const CARDS_PER_FRAME = 4;
const JITTER = 1.15;
function cameraPathAt(path, u, shape) {
    let seg = path.length - 2;
    for(let i = 0; i < path.length - 1; i++){
        if (u >= path[i].t && u <= path[i + 1].t) {
            seg = i;
            break;
        }
    }
    const a = path[seg], b = path[seg + 1];
    const span = Math.max(1e-6, b.t - a.t);
    const local = shape(clamp((u - a.t) / span, 0, 1));
    return {
        nx: lerp(a.c, b.c, local) - GRID_CENTRE,
        ny: lerp(a.r, b.r, local) - GRID_CENTRE
    };
}
function fieldGeometry(v, ctx) {
    const n = Math.max(1, Math.round(v.count));
    const k = canvasScale(ctx);
    const density = Math.sqrt(n / CARDS_PER_FRAME) * clamp(v.spread ?? 100, 20, 400) / 100;
    const width = ctx.width * density, height = ctx.height * density;
    const card = Math.max(v.minSize, v.maxSize) * k * 1.06;
    return {
        n,
        k,
        width,
        height,
        copiesX: repeatCopies(ctx.width, width, card, (v.offset?.x ?? 0) * k),
        copiesY: repeatCopies(ctx.height, height, card, (v.offset?.y ?? 0) * k)
    };
}
const parallax = {
    meta: {
        id: 'parallax-01',
        name: 'Drift 01',
        group: 'Drift',
        repeatAssets: true,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 250,
            step: 1,
            default: 100
        },
        {
            key: 'minSize',
            label: 'Min Size',
            type: 'slider',
            min: 10,
            max: 900,
            step: 5,
            default: 110
        },
        {
            key: 'maxSize',
            label: 'Max Size',
            type: 'slider',
            min: 10,
            max: 900,
            step: 5,
            default: 300
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 150,
            step: 1,
            default: 0
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 20,
            max: 200,
            step: 5,
            default: 100,
            unit: '%',
            description: '100% scatters the cards across the whole frame.'
        },
        {
            key: 'travel',
            label: 'Travel',
            type: 'slider',
            min: 20,
            max: 350,
            step: 5,
            default: 130,
            description: 'How far the camera moves between pins.'
        },
        {
            key: 'depth',
            label: 'Depth',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 60,
            description: '0 makes every card the same size; 100 is the full near/far spread.'
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 45,
            description: 'Dims far cards toward the background.'
        },
        {
            key: 'seed',
            label: 'Seed',
            type: 'slider',
            min: 1,
            max: 999,
            step: 1,
            default: 1
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'camPath',
            label: 'Camera Path',
            type: 'select',
            options: [
                'orbit',
                'p1',
                'p2',
                'p3'
            ],
            default: 'orbit',
            section: 'Motion',
            description: 'orbit is a generic drift; p1-p3 replay the reference’s own authored pin paths.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    layerCount: (v, ctx)=>{
        const g = fieldGeometry(v, ctx);
        return g.n * g.copiesX * g.copiesY;
    },
    mediaCount: (v)=>Math.max(1, Math.round(v.count)),
    mediaIndex: (index, _count, v)=>index % Math.max(1, Math.round(v.count)),
    transform: (frame, index, count, v, ctx)=>{
        const geo = fieldGeometry(v, ctx);
        const repeated = count === geo.n * geo.copiesX * geo.copiesY;
        const copy = Math.floor(index / geo.n);
        if (repeated) {
            index %= geo.n;
            count = geo.n;
        }
        const seed = v.seed ?? 1;
        const strength = clamp(v.depth, 0, 100) / 100;
        const d = lerp(0.5, hash2(index, seed * 91.7), strength);
        const sizeFactor = lerp(v.minSize, v.maxSize, d) * geo.k / BASE;
        const long = Math.max(ctx.width, ctx.height);
        const spreadFactor = clamp(v.spread ?? 100, 0, 400) / 100;
        const fieldScale = Math.sqrt(Math.max(1, count) / CARDS_PER_FRAME) * spreadFactor;
        const fieldW = ctx.width * fieldScale;
        const fieldH = ctx.height * fieldScale;
        const gCols = Math.max(1, Math.round(Math.sqrt(Math.max(1, count) * (fieldW / fieldH))));
        const gRows = Math.max(1, Math.ceil(Math.max(1, count) / gCols));
        const cellW = fieldW / gCols, cellH = fieldH / gRows;
        const col = index % gCols, row = Math.floor(index / gCols) % gRows;
        const jx = (hash2(index, seed * 17.3) - 0.5) * JITTER;
        const jy = (hash2(index, seed * 53.1) - 0.5) * JITTER;
        const x = (col + 0.5 + jx) * cellW - fieldW / 2 + v.offset.x * geo.k;
        const y = (row + 0.5 + jy) * cellH - fieldH / 2 + v.offset.y * geo.k;
        const panPerCell = clamp(v.travel, 0, 1000) / 100 * PAN_PER_CELL * long;
        const dim = v.fade / 100 * (1 - d);
        const dir = v.direction === 'reverse' ? -1 : 1;
        const u = (frame / ctx.totalFrames * dir % 1 + 1) % 1;
        const path = CAMERA_PATHS[v.camPath];
        let camX, camY, camZoom;
        if (path) {
            const { nx, ny } = cameraPathAt(path, u, ctx.ease);
            camX = -nx * panPerCell;
            camY = -ny * panPerCell;
            camZoom = 1;
        } else {
            const angle = TAU * ctx.easedPhase(u);
            camZoom = 1 + 0.06 * (0.5 - 0.5 * Math.cos(angle));
            camX = Math.cos(angle) * panPerCell * GRID_REACH * 0.5;
            camY = Math.sin(angle) * panPerCell * GRID_REACH * 0.5;
        }
        return {
            x: repeated ? repeatCoordinate(x * camZoom + camX, fieldW * camZoom, copy % geo.copiesX, geo.copiesX) : x * camZoom + camX,
            y: repeated ? repeatCoordinate(y * camZoom + camY, fieldH * camZoom, Math.floor(copy / geo.copiesX), geo.copiesY) : y * camZoom + camY,
            scale: sizeFactor * camZoom,
            rotation: 0,
            alpha: 1,
            dim,
            depth: d
        };
    }
};
function preset(id, name, patch, easing) {
    const t = variant(parallax, id, name, patch);
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing,
            group: 'Parallax',
            isNew: true
        }
    };
}
const EASE_12 = {
    id: 'custom',
    bezier: [
        0.76,
        0,
        0.24,
        1
    ]
};
const EASE_3 = {
    id: 'custom',
    bezier: [
        0.33,
        0,
        0,
        1
    ]
};
const parallaxVariants = [
    parallax,
    variant(parallax, 'parallax-02', 'Drift 02', {
        count: 140,
        spread: 130,
        travel: 150,
        seed: 2
    }),
    variant(parallax, 'parallax-03', 'Drift 03', {
        count: 40,
        spread: 60,
        travel: 80,
        seed: 3
    }),
    variant(parallax, 'parallax-04', 'Drift 04', {
        count: 200,
        spread: 160,
        travel: 200,
        seed: 4
    }),
    preset('parallax-r01', 'Parallax 01', {
        count: 133,
        minSize: 179,
        maxSize: 332,
        spread: 100,
        travel: 300,
        depth: 60,
        fade: 0,
        seed: 10,
        camPath: 'p1'
    }, EASE_12),
    preset('parallax-r02', 'Parallax 02', {
        count: 200,
        minSize: 179,
        maxSize: 332,
        spread: 100,
        travel: 150,
        depth: 100,
        fade: 78,
        seed: 10,
        camPath: 'p2'
    }, EASE_12),
    preset('parallax-r03', 'Parallax 03', {
        count: 140,
        minSize: 179,
        maxSize: 332,
        spread: 100,
        travel: 100,
        depth: 60,
        fade: 80,
        seed: 10,
        camPath: 'p3'
    }, EASE_3)
];

Object.assign(exports,{parallaxVariants});
},
"templates/infiniteField":(require,exports)=>{
function repeatCopies(view, period, card, offset = 0) {
    return Math.max(2, Math.ceil((view + card + 2 * Math.abs(offset)) / Math.max(1, period)) + 1);
}
function repeatCoordinate(position, period, copy, copies) {
    const span = Math.max(1, period);
    const local = ((position + span / 2) % span + span) % span - span / 2;
    const start = -Math.floor((copies - 1) / 2) - (copies % 2 === 0 && local > 0 ? 1 : 0);
    return local + (start + copy) * span;
}

Object.assign(exports,{repeatCopies,repeatCoordinate});
},
"templates/scale":(require,exports)=>{
const { loopCycles, clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const { canvasScale }=require("templates/lattice");
const BASE = 340;
const lerp = (a, b, t)=>a + (b - a) * t;
const scale = {
    meta: {
        id: 'scale-01',
        name: 'Dive 01',
        group: 'Dive',
        defaultEasing: {
            id: 'custom',
            bezier: [
                0,
                0,
                0,
                0.99
            ]
        },
        cardAspect: 'canvas'
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 10,
            step: 1,
            default: 5
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 600,
            step: 1,
            default: 340
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 0,
            max: 80,
            step: 1,
            default: 30
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'in',
                'out'
            ],
            default: 'in'
        },
        {
            key: 'anchor',
            label: 'Anchor',
            type: 'pills',
            options: [
                'center',
                'tl',
                'tr',
                'bl',
                'br'
            ],
            default: 'center'
        },
        {
            key: 'spin',
            label: 'Spin',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'off'
        },
        {
            key: 'spinAmt',
            label: 'Spin Amount',
            type: 'slider',
            min: 0,
            max: 30,
            step: 1,
            default: 6
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.2,
            max: 3,
            step: 0.1,
            default: 0.5
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const sizeFactor = v.cardSize / BASE;
        const phase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count);
        const w = ((phase - index) % count + count) % count;
        let vis = Math.max(0, 1 - w) + Math.max(0, 1 - (count - w));
        vis = Math.min(1, vis);
        const age = clamp((w <= 1 ? w + 1 : w - count + 1) / 2, 0, 1);
        const z = ctx.ease(age);
        const zoomAmt = v.zoom / 100;
        const s = v.direction === 'out' ? lerp(1 + zoomAmt, 1, z) : lerp(1, 1 + zoomAmt, z);
        const scl = sizeFactor * (Math.max(ctx.width, ctx.height) / BASE) * s;
        const ax = v.anchor.includes('l') ? -1 : v.anchor.includes('r') ? 1 : 0;
        const ay = v.anchor.startsWith('t') ? -1 : v.anchor.startsWith('b') ? 1 : 0;
        const x = (-ax * (s - 1) * v.cardSize * 0.6 + v.offset.x) * canvasScale(ctx);
        const y = (-ay * (s - 1) * v.cardSize * 0.6 + v.offset.y) * canvasScale(ctx);
        const rotation = v.spin === 'on' ? (z - 0.5) * (v.spinAmt * Math.PI / 180) : 0;
        return {
            x,
            y,
            scale: scl,
            rotation,
            alpha: vis,
            depth: index / Math.max(1, count)
        };
    }
};
const scaleVariants = [
    scale,
    variant(scale, 'scale-02', 'Dive 02', {
        anchor: 'tl',
        direction: 'in',
        zoom: 45
    }),
    variant(scale, 'scale-03', 'Dive 03', {
        anchor: 'br',
        direction: 'out',
        zoom: 55
    }),
    variant(scale, 'scale-04', 'Dive 04', {
        anchor: 'center',
        direction: 'in',
        zoom: 20,
        spin: 'on',
        spinAmt: 10
    })
];

Object.assign(exports,{scaleVariants});
},
"templates/proximity":(require,exports)=>{
const { TAU, frac, wave, clamp, lerp, hash2, loopCycles, smooth }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const proximity = {
    meta: {
        id: 'proximity-01',
        name: 'Dock 01',
        group: 'Dock',
        defaultEasing: {
            id: 'flow'
        },
        repeatAssets: true
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 6,
            max: 200,
            step: 1,
            default: 30
        },
        {
            key: 'cols',
            label: 'Columns',
            type: 'slider',
            min: 3,
            max: 16,
            step: 1,
            default: 6
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 20,
            max: 200,
            step: 1,
            default: 90
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 80,
            step: 1,
            default: 12
        },
        {
            key: 'magnify',
            label: 'Magnify',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.05,
            default: 1
        },
        {
            key: 'focusRadius',
            label: 'Focus Radius',
            type: 'slider',
            min: 80,
            max: 600,
            step: 1,
            default: 260
        },
        {
            key: 'path',
            label: 'Focal Path',
            type: 'select',
            options: [
                'lissajous',
                'sweep',
                'diagonal',
                'figure8'
            ],
            default: 'lissajous'
        },
        {
            key: 'sizeMix',
            label: 'Size Mix',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: 0,
            max: 45,
            step: 1,
            default: 0
        },
        {
            key: 'atmosphere',
            label: 'Atmosphere',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'buildInOut',
            label: 'Build In/Out',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'off'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.1,
            default: 0.6
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const sizeFactor = v.cardSize / BASE;
        const cols = Math.max(1, Math.round(v.cols));
        const rows = Math.ceil(count / cols);
        const col = index % cols;
        const row = Math.floor(index / cols);
        const spacingX = (v.cardSize + v.gap) * sizeFactor;
        const spacingY = (v.cardSize + v.gap) * sizeFactor;
        const baseX = (col - (cols - 1) / 2) * spacingX;
        const baseY = (row - (rows - 1) / 2) * spacingY;
        const th = TAU * frac(frame / ctx.totalFrames * loopCycles(v.speed * 0.15, ctx.duration));
        const ampX = cols * spacingX * 0.35;
        const ampY = rows * spacingY * 0.35;
        let fx = 0, fy = 0;
        switch(v.path){
            case 'sweep':
                fx = Math.sin(th) * ampX;
                fy = 0;
                break;
            case 'diagonal':
                fx = Math.sin(th) * ampX;
                fy = Math.sin(th) * ampY;
                break;
            case 'figure8':
                fx = Math.sin(th) * ampX;
                fy = Math.sin(2 * th) * ampY * 0.5;
                break;
            default:
                fx = Math.sin(2 * th) * ampX;
                fy = Math.cos(3 * th) * ampY;
        }
        const dist = Math.hypot(baseX - fx, baseY - fy);
        const r = v.focusRadius;
        const influence = smooth(clamp(1 - dist / r, 0, 1));
        const mag = 1 + v.magnify * influence;
        const mix = 1 - v.sizeMix / 100 * 0.6 * hash2(index, 13.7);
        const rotation = (hash2(index, 71.3) - 0.5) * 2 * v.tilt * Math.PI / 180 * influence;
        const env = v.buildInOut === 'on' ? Math.pow(wave(frame / ctx.totalFrames), 0.75) : 1;
        const scale = sizeFactor * mag * mix * env;
        let alpha = lerp(0.45, 1, Math.max(0, 1 - dist / (r * 1.6)));
        alpha *= 1 - v.atmosphere / 100 * clamp(dist / (r * 2), 0, 1);
        return {
            x: baseX + v.offset.x,
            y: baseY + v.offset.y,
            scale,
            rotation,
            alpha,
            depth: mag
        };
    }
};
const proximityVariants = [
    proximity,
    variant(proximity, 'proximity-02', 'Dock 02', {
        cols: 8,
        count: 40,
        magnify: 1.4
    }),
    variant(proximity, 'proximity-03', 'Dock 03', {
        cols: 4,
        count: 20,
        magnify: 0.8,
        cardSize: 120
    }),
    variant(proximity, 'proximity-04', 'Dock 04', {
        cols: 10,
        count: 60,
        magnify: 1.8,
        cardSize: 70,
        focusRadius: 340
    }),
    variant(proximity, 'proximity-05', 'Dock 05', {
        path: 'figure8',
        cols: 12,
        count: 96,
        cardSize: 64,
        gap: 8,
        magnify: 1.6,
        sizeMix: 35,
        atmosphere: 30
    }),
    variant(proximity, 'proximity-06', 'Dock 06', {
        path: 'sweep',
        buildInOut: 'on',
        cols: 14,
        count: 140,
        cardSize: 48,
        gap: 6,
        magnify: 1.2,
        tilt: 12,
        atmosphere: 45
    })
];

Object.assign(exports,{proximityVariants});
},
"templates/proximityField":(require,exports)=>{
const { clamp }=require("lib/motion");
const { repeatCoordinate }=require("templates/infiniteField");
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
const REF_W = 1080;
const CELL = 360;
const CENTRE_X = 540;
const CENTRE_Y = 675;
const CARD_W = 400;
const MARGIN = CARD_W * 0.5;
const PATHS = {
    wander: [
        {
            c: 3,
            r: 3,
            t: 0
        },
        {
            c: 2.083,
            r: 2.497,
            t: 0.125
        },
        {
            c: 1.262,
            r: 3.449,
            t: 0.25
        },
        {
            c: 4.294,
            r: 3.809,
            t: 0.375
        },
        {
            c: 4.84,
            r: 2.167,
            t: 0.5
        },
        {
            c: 2.569,
            r: 2.167,
            t: 0.625
        },
        {
            c: 0.211,
            r: 4.249,
            t: 0.75
        },
        {
            c: 0.211,
            r: 2.929,
            t: 0.875
        },
        {
            c: 3,
            r: 3,
            t: 1
        }
    ],
    shuttle: [
        {
            c: 3,
            r: 3,
            t: 0
        },
        {
            c: 1,
            r: 3,
            t: 0.25
        },
        {
            c: 3,
            r: 3,
            t: 0.5
        },
        {
            c: 5,
            r: 3,
            t: 0.75
        },
        {
            c: 3,
            r: 3,
            t: 1
        }
    ],
    circle: [
        {
            c: 5,
            r: 3,
            t: 0
        },
        {
            c: 4,
            r: 2,
            t: 0.125
        },
        {
            c: 3,
            r: 1,
            t: 0.25
        },
        {
            c: 2,
            r: 2,
            t: 0.375
        },
        {
            c: 1,
            r: 3,
            t: 0.5
        },
        {
            c: 2,
            r: 4,
            t: 0.625
        },
        {
            c: 3,
            r: 5,
            t: 0.75
        },
        {
            c: 4,
            r: 4,
            t: 0.875
        },
        {
            c: 5,
            r: 3,
            t: 1
        }
    ],
    diamond: [
        {
            c: 3,
            r: 3,
            t: 0
        },
        {
            c: 0,
            r: 3,
            t: 0.2
        },
        {
            c: 3,
            r: 6,
            t: 0.4
        },
        {
            c: 6,
            r: 3,
            t: 0.6
        },
        {
            c: 3,
            r: 0,
            t: 0.8
        },
        {
            c: 3,
            r: 3,
            t: 1
        }
    ],
    figure8: [
        {
            c: 3,
            r: 3,
            t: 0
        },
        {
            c: 4,
            r: 2,
            t: 0.125
        },
        {
            c: 5,
            r: 3,
            t: 0.25
        },
        {
            c: 4,
            r: 4,
            t: 0.375
        },
        {
            c: 3,
            r: 3,
            t: 0.5
        },
        {
            c: 2,
            r: 2,
            t: 0.625
        },
        {
            c: 1,
            r: 3,
            t: 0.75
        },
        {
            c: 2,
            r: 4,
            t: 0.875
        },
        {
            c: 3,
            r: 3,
            t: 1
        }
    ]
};
const pinPoint = (p)=>[
        CENTRE_X + (p.c - 3) * CELL,
        CENTRE_Y + (p.r - 3) * CELL
    ];
const hash1 = (x)=>{
    const s = Math.sin(x * 12.9898) * 43758.5453;
    return s - Math.floor(s);
};
function focusAt(pins, u, ease) {
    const n = Math.max(2, pins.length - 1);
    const pts = [];
    for(let i = 0; i < n; i++)pts.push(pinPoint(pins[i]));
    let seg = n - 1;
    let local = 0;
    for(let i = 0; i < n; i++){
        const t0 = pins[i].t;
        const t1 = i + 1 < pins.length ? pins[i + 1].t : 1;
        if (u >= t0 && u <= t1) {
            seg = i;
            local = t1 > t0 ? (u - t0) / (t1 - t0) : 0;
            break;
        }
    }
    const s = ease(clamp(local, 0, 1));
    const p0 = pts[(seg - 1 + n) % n], p1 = pts[seg % n];
    const p2 = pts[(seg + 1) % n], p3 = pts[(seg + 2) % n];
    const s2 = s * s, s3 = s2 * s;
    const spline = (a, b, c, d)=>0.5 * (2 * b + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3);
    return [
        spline(p0[0], p1[0], p2[0], p3[0]),
        spline(p0[1], p1[1], p2[1], p3[1])
    ];
}
function buildEnvelope(u) {
    const inEnd = 0.06997084548104957;
    const outStart = 300 / 343;
    const shape = (x)=>{
        let r = clamp(x, 0, 1);
        for(let k = 0; k < 8; k++){
            const i = 1 - r;
            const fx = 3 * i * i * r * 0.8 + 3 * i * r * r * 0.2 + r * r * r;
            const dx = 3 * i * i * 0.8 + 6 * i * r * (0.2 - 0.8) + 3 * r * r * (1 - 0.2);
            if (Math.abs(dx) < 1e-6) break;
            r = clamp(r - (fx - x) / dx, 0, 1);
        }
        return 3 * (1 - r) * r * r + r * r * r;
    };
    if (u <= inEnd) return shape(u / inEnd);
    if (u >= outStart) return shape((1 - u) / (1 - outStart));
    return 1;
}
const proximityField = {
    meta: {
        id: 'field-prox-01',
        name: 'Proximity 01',
        group: 'Proximity',
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.86,
                0.14,
                0.14,
                0.86
            ]
        },
        cardAspect: 2 / 3,
        repeatAssets: true
    },
    controls: [
        {
            key: 'path',
            label: 'Path',
            type: 'select',
            options: [
                'wander',
                'shuttle',
                'circle',
                'diamond',
                'figure8'
            ],
            default: 'wander',
            section: 'Motion',
            description: 'The closed tour the focus point walks.'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 50,
            max: 800,
            step: 10,
            default: 500,
            description: 'Plates in the field. They cover the path, not the frame.'
        },
        {
            key: 'maxScale',
            label: 'Max Scale',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 60,
            unit: '%',
            section: 'Depth',
            description: 'Plate size where the focus point is standing.'
        },
        {
            key: 'minScale',
            label: 'Min Scale',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 5,
            unit: '%',
            section: 'Depth',
            description: 'Plate size out beyond the focus reach.'
        },
        {
            key: 'maxDist',
            label: 'Reach',
            type: 'slider',
            min: 5,
            max: 100,
            step: 1,
            default: 35,
            unit: '%',
            section: 'Depth',
            description: 'How far the focus swells plates, as a share of the stage width.'
        },
        {
            key: 'atmosphere',
            label: 'Atmosphere',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%',
            section: 'Depth',
            description: 'Haze that dissolves the far plates into the background.'
        },
        {
            key: 'sizeMix',
            label: 'Size Mix',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%',
            section: 'Layout',
            description: 'Random size variation between plates.'
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: 0,
            max: 45,
            step: 1,
            default: 0,
            unit: '°',
            section: 'Layout',
            description: 'Random rotation spread.'
        },
        {
            key: 'panRange',
            label: 'Pan Range',
            type: 'slider',
            min: 0,
            max: 200,
            step: 5,
            default: 100,
            unit: '%',
            section: 'Motion',
            description: 'Scales the path about the stage centre.'
        },
        {
            key: 'buildInOut',
            label: 'Build In/Out',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Motion',
            description: 'Collapse the field to nothing at both ends of the loop.'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    layerCount: (v)=>Math.max(1, Math.round(v.count)) * 9,
    mediaCount: (v)=>Math.max(1, Math.round(v.count)),
    mediaIndex: (index, _count, v)=>index % Math.max(1, Math.round(v.count)),
    transform: (frame, index, count, v, ctx)=>{
        const motifCount = Math.max(1, Math.round(v.count));
        const repeated = count === motifCount * 9;
        const copy = Math.floor(index / motifCount);
        if (repeated) {
            index %= motifCount;
            count = motifCount;
        }
        const u = (frame / ctx.totalFrames % 1 + 1) % 1;
        const pins = PATHS[v.path] ?? PATHS.wander;
        const k = ctx.width / REF_W;
        const halfH = ctx.height / 2 / Math.max(1e-6, k);
        const pan = Math.max(0, v.panRange) / 100;
        const [fxRaw, fyRaw] = focusAt(pins, u, ctx.ease);
        const fx = CENTRE_X + (fxRaw - CENTRE_X) * pan;
        const fy = CENTRE_Y + (fyRaw - CENTRE_Y) * pan;
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const p of pins){
            const [px, py] = pinPoint(p);
            const sx = CENTRE_X + (px - CENTRE_X) * pan;
            const sy = CENTRE_Y + (py - CENTRE_Y) * pan;
            if (sx < minX) minX = sx;
            if (sx > maxX) maxX = sx;
            if (sy < minY) minY = sy;
            if (sy > maxY) maxY = sy;
        }
        const maxCard = CARD_W * Math.max(v.maxScale, v.minScale) / 100 * (1 + clamp(v.sizeMix, 0, 100) / 200) / Math.min(1, ctx.cardAspect ?? 2 / 3);
        const marginX = Math.max(MARGIN, maxCard / 2, Math.abs(v.offset.x));
        const marginY = Math.max(MARGIN, maxCard / 2, Math.abs(v.offset.y));
        const x0 = minX - CENTRE_X - marginX;
        const x1 = maxX + CENTRE_X + marginX;
        const y0 = minY - halfH - marginY;
        const y1 = maxY + halfH + marginY;
        const spanX = x1 - x0;
        const spanY = y1 - y0;
        const n = Math.max(1, Math.round(count));
        const cols = Math.max(1, Math.round(Math.sqrt(n * (spanX / spanY))));
        const rows = Math.max(1, Math.ceil(n / cols));
        const cellW = spanX / cols;
        const cellH = spanY / rows;
        const col = index % cols;
        const row = Math.floor(index / cols);
        const px = x0 + (col + 0.5 + (hash1(index * 2 + 1) - 0.5) * 0.85) * cellW;
        const py = y0 + (row + 0.5 + (hash1(index * 2 + 9) - 0.5) * 0.85) * cellH;
        const env = v.buildInOut === 'on' ? buildEnvelope(u) : 1;
        const near = Math.max(0, v.maxScale) / 100 * env;
        const far = Math.max(0, v.minScale) / 100 * env;
        const reach = Math.max(0.01, Math.max(0.001, v.maxDist) / 100 * REF_W * env);
        const nearX = repeatCoordinate(px - fx, spanX, 0, 1);
        const nearY = repeatCoordinate(py - fy, spanY, 0, 1);
        const dist = Math.hypot(repeated ? nearX : px - fx, repeated ? nearY : py - fy);
        const t = dist >= reach ? 1 : dist <= 0 ? 0 : dist / reach;
        const mix = clamp(v.sizeMix, 0, 100) / 100;
        const jitterSize = mix > 0 ? 1 + (hash1(index * 3.137 + 4.2) - 0.5) * mix : 1;
        const plate = (near + (far - near) * t) * jitterSize;
        const haze = clamp(v.atmosphere, 0, 100) / 100;
        let alpha = 1;
        if (haze > 0) {
            const w = clamp((t - 0.5) * 2, 0, 1);
            alpha = 1 - haze * w * w * (3 - 2 * w);
        }
        const aspect = Math.max(0.05, ctx.cardAspect ?? 2 / 3);
        const widthPx = CARD_W * plate * k;
        const spread = clamp(v.tilt, 0, 45);
        return {
            x: (repeated ? repeatCoordinate(px - fx, spanX, copy % 3, 3) : px - fx) * k + v.offset.x * k,
            y: (repeated ? repeatCoordinate(py - fy, spanY, Math.floor(copy / 3), 3) : py - fy) * k + v.offset.y * k,
            scale: widthPx / (BASE * Math.min(1, aspect)),
            rotation: spread > 0 ? (hash1(index * 1.917 + 8.3) - 0.5) * 2 * spread * DEG : 0,
            alpha: plate > 0 ? alpha : 0,
            depth: plate
        };
    }
};
const proximityFieldVariants = [
    proximityField,
    variant(proximityField, 'field-prox-02', 'Proximity 02', {
        path: 'shuttle',
        maxDist: 43,
        panRange: 165,
        buildInOut: 'off'
    }),
    variant(proximityField, 'field-prox-03', 'Proximity 03', {
        path: 'circle',
        maxDist: 41,
        maxScale: 63,
        minScale: 8,
        sizeMix: 50,
        atmosphere: 50,
        panRange: 145,
        buildInOut: 'off'
    }, {
        id: 'custom',
        bezier: [
            0.33,
            0,
            0,
            1
        ]
    }),
    variant(proximityField, 'field-prox-04', 'Proximity 04', {
        path: 'diamond',
        count: 100,
        maxDist: 5,
        maxScale: 63,
        minScale: 43,
        sizeMix: 100,
        tilt: 6,
        panRange: 125,
        buildInOut: 'off'
    }, {
        id: 'custom',
        bezier: [
            0.33,
            0,
            0,
            1
        ]
    }),
    variant(proximityField, 'field-prox-05', 'Proximity 05', {
        path: 'figure8',
        maxDist: 32,
        maxScale: 99,
        minScale: 0,
        panRange: 180,
        buildInOut: 'off'
    }, {
        id: 'custom',
        bezier: [
            0.76,
            0,
            0.24,
            1
        ]
    })
];

Object.assign(exports,{proximityFieldVariants});
},
"templates/storiesFocus":(require,exports)=>{
const { smooth, lerp, loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const storiesFocus = {
    meta: {
        id: 'stories-03',
        name: 'Spotlight 03',
        group: 'Spotlight',
        defaultEasing: {
            id: 'snap'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 10,
            step: 1,
            default: 5
        },
        {
            key: 'bigScale',
            label: 'Big Scale',
            type: 'slider',
            min: 100,
            max: 200,
            step: 1,
            default: 115
        },
        {
            key: 'bigDrift',
            label: 'Big Drift',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 40
        },
        {
            key: 'thumbSize',
            label: 'Thumb Size',
            type: 'slider',
            min: 40,
            max: 200,
            step: 1,
            default: 85
        },
        {
            key: 'gap',
            label: 'Tray Gap',
            type: 'slider',
            min: 0,
            max: 120,
            step: 1,
            default: 18
        },
        {
            key: 'dimAmount',
            label: 'Dim',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 20
        },
        {
            key: 'trayDirection',
            label: 'Tray Direction',
            type: 'pills',
            options: [
                'right',
                'left',
                'down',
                'up'
            ],
            default: 'right'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 16
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.1,
            max: 2,
            step: 0.1,
            default: 0.4
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count));
        let off = ((index - phase) % count + count) % count;
        if (off > count / 2) off -= count;
        const f = smooth(Math.max(0, 1 - Math.abs(off)));
        const horiz = v.trayDirection === 'right' || v.trayDirection === 'left';
        const sgn = v.trayDirection === 'right' || v.trayDirection === 'down' ? 1 : -1;
        const step = v.thumbSize + v.gap;
        const trayMain = sgn * (index - (count - 1) / 2) * step;
        const trayX = horiz ? trayMain : ctx.width * 0.32;
        const trayY = horiz ? ctx.height * 0.32 : trayMain;
        const bigSize = Math.min(ctx.width, ctx.height) * 0.55 * (v.bigScale / 100);
        const bigX = (horiz ? 0 : -ctx.width * 0.08) - off * v.bigDrift * (horiz ? 1 : 0);
        const bigY = (horiz ? -ctx.height * 0.10 : 0) - off * v.bigDrift * (horiz ? 0 : 1);
        const x = lerp(trayX, bigX, f) + v.offset.x;
        const y = lerp(trayY, bigY, f) + v.offset.y;
        const scale = lerp(v.thumbSize / BASE, bigSize / BASE, f);
        const alpha = lerp(1 - v.dimAmount / 100, 1, f);
        return {
            x,
            y,
            scale,
            rotation: 0,
            alpha,
            depth: f
        };
    }
};
const storiesFocusVariants = [
    storiesFocus,
    variant(storiesFocus, 'stories-04', 'Spotlight 04', {
        trayDirection: 'down',
        bigScale: 160,
        dimAmount: 45,
        thumbSize: 70,
        gap: 12
    })
];

Object.assign(exports,{storiesFocusVariants});
},
"templates/zoom":(require,exports)=>{
const { smooth, clamp, loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const { canvasScale }=require("templates/lattice");
const BASE = 340;
const zoom = {
    meta: {
        id: 'scale-05',
        name: 'Dive Zoom',
        group: 'Dive',
        defaultEasing: {
            id: 'linear'
        },
        repeatAssets: true,
        cardAspect: 'canvas'
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 10,
            step: 1,
            default: 6
        },
        {
            key: 'zoomBase',
            label: 'Zoom Ratio',
            type: 'slider',
            min: 1.2,
            max: 3,
            step: 0.05,
            default: 1.6
        },
        {
            key: 'mode',
            label: 'Mode',
            type: 'toggle',
            options: [
                'bloom',
                'recede'
            ],
            default: 'bloom'
        },
        {
            key: 'growFrom',
            label: 'Grow From',
            type: 'pills',
            options: [
                'center',
                'top',
                'bottom',
                'left',
                'right'
            ],
            default: 'center'
        },
        {
            key: 'fade',
            label: 'Edge Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 70
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 100,
            max: 800,
            step: 1,
            default: 520
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.1,
            max: 2,
            step: 0.1,
            default: 0.35
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.mode === 'recede' ? -1 : 1;
        const q = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count)) * dir;
        let e = ((index - q) % count + count) % count - count / 2;
        const s = Math.min(64, Math.pow(v.zoomBase, -e));
        const edge = Math.abs(e) / (count / 2);
        const edgeAlpha = 1 - v.fade / 100 * smooth(clamp((edge - 0.6) / 0.4, 0, 1));
        const handoff = smooth(clamp((count / 2 - Math.abs(e)) / 0.25, 0, 1));
        const alpha = edgeAlpha * handoff;
        const renderScale = v.cardSize * canvasScale(ctx) / BASE * s;
        const aspect = ctx.cardAspect ?? ctx.width / ctx.height;
        const long = BASE * renderScale;
        const cardW = long * Math.min(1, aspect);
        const cardH = long * Math.min(1, 1 / aspect);
        const pinX = v.growFrom === 'left' ? -ctx.width / 2 + cardW / 2 : v.growFrom === 'right' ? ctx.width / 2 - cardW / 2 : 0;
        const pinY = v.growFrom === 'top' ? -ctx.height / 2 + cardH / 2 : v.growFrom === 'bottom' ? ctx.height / 2 - cardH / 2 : 0;
        const x = pinX + v.offset.x * canvasScale(ctx);
        const y = pinY + v.offset.y * canvasScale(ctx);
        return {
            x,
            y,
            scale: renderScale,
            rotation: 0,
            alpha,
            depth: s
        };
    }
};
const zoomVariants = [
    zoom,
    variant(zoom, 'scale-06', 'Dive Recede', {
        mode: 'recede',
        growFrom: 'top',
        zoomBase: 1.8,
        fade: 85,
        speed: 0.3
    })
];

Object.assign(exports,{zoomVariants});
},
"templates/bloom":(require,exports)=>{
const { clamp, lerp, loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const bloom = {
    meta: {
        id: 'bloom-01',
        name: 'Bloom 01',
        group: 'Bloom',
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0,
                0,
                0,
                0.99
            ]
        },
        cardAspect: 'canvas',
        repeatAssets: true
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 20,
            step: 1,
            default: 10
        },
        {
            key: 'style',
            label: 'Style',
            type: 'pills',
            options: [
                'bloom',
                'recede'
            ],
            default: 'bloom',
            section: 'Motion',
            description: 'bloom grows in to cover; recede starts full and shrinks away.'
        },
        {
            key: 'growFrom',
            label: 'Grow From',
            type: 'pills',
            options: [
                'center',
                'bottom'
            ],
            default: 'center',
            section: 'Layout'
        },
        {
            key: 'planeSize',
            label: 'Plane Size',
            type: 'slider',
            min: 20,
            max: 120,
            step: 1,
            default: 100,
            unit: '%',
            description: 'Full size as a share of the frame.'
        },
        {
            key: 'startScale',
            label: 'Start Scale',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12,
            unit: '%',
            visibleWhen: {
                key: 'style',
                equals: 'bloom'
            },
            description: 'Size an image enters at before it grows.'
        },
        {
            key: 'grow',
            label: 'Grow Turns',
            type: 'slider',
            min: 1,
            max: 10,
            step: 0.1,
            default: 5,
            section: 'Motion',
            description: 'Turns an image takes to finish. Above 1, images overlap.'
        },
        {
            key: 'spin',
            label: 'Spin',
            type: 'slider',
            min: -90,
            max: 90,
            step: 1,
            default: 0,
            section: 'Motion',
            unit: '°',
            description: 'Rotation unwound over the growth.'
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.2,
            max: 6,
            step: 0.05,
            default: 2.5
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const phase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count);
        const w = ((phase - index) % count + count) % count;
        const span = Math.max(0.001, v.grow);
        const age = clamp(w / span, 0, 1);
        const full = v.planeSize / 100;
        const start = v.startScale / 100;
        const recede = v.style === 'recede';
        const settle = recede ? 1 - ctx.ease(1 - age) : ctx.ease(age);
        const s = recede ? full * (1 - settle) : full * lerp(start, 1, settle);
        const spent = recede && age >= 1;
        const cardH = ctx.height * s;
        const y = v.growFrom === 'bottom' ? (ctx.height - cardH) / 2 : 0;
        const alpha = spent ? 0 : 1 - v.fade / 100 * (1 - settle);
        const rotation = v.spin * (1 - settle) * Math.PI / 180;
        const longEdge = Math.max(ctx.width, ctx.height);
        return {
            x: v.offset.x,
            y: y + v.offset.y,
            scale: longEdge / BASE * s,
            rotation,
            alpha,
            depth: -w
        };
    }
};
function preset(id, name, patch, easing) {
    const t = variant(bloom, id, name, patch);
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing
        }
    };
}
const bloomVariants = [
    bloom,
    preset('bloom-02', 'Bloom 02', {
        style: 'recede',
        grow: 4.7
    }, {
        id: 'custom',
        bezier: [
            0,
            0,
            0,
            0.99
        ]
    }),
    preset('bloom-03', 'Bloom 03', {
        spin: -45
    }, {
        id: 'expoOut'
    }),
    preset('bloom-04', 'Bloom 04', {
        growFrom: 'bottom',
        grow: 6.5,
        speed: 1.67
    }, {
        id: 'ease'
    })
];

Object.assign(exports,{bloomVariants});
},
"templates/scatter":(require,exports)=>{
const { frac, lerp, hash2 }=require("lib/motion");
const { canvasScale }=require("templates/lattice");
const { variant }=require("templates/variant");
const BASE = 340;
const scatter = {
    meta: {
        id: 'parallax-05',
        name: 'Drift Scatter',
        group: 'Drift',
        defaultEasing: {
            id: 'linear'
        },
        repeatAssets: true
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 6,
            max: 120,
            step: 1,
            default: 24
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 40,
            max: 300,
            step: 1,
            default: 130
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 14
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 200,
            max: 1400,
            step: 10,
            default: 800
        },
        {
            key: 'seed',
            label: 'Seed',
            type: 'slider',
            min: 1,
            max: 999,
            step: 1,
            default: 1
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.1,
            max: 2,
            step: 0.1,
            default: 0.5
        },
        {
            key: 'depthFade',
            label: 'Depth Fade',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'on'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'up',
                'down'
            ],
            default: 'up'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const k = canvasScale(ctx);
        const d = hash2(index, v.seed * 1.31);
        const x0 = (hash2(index, v.seed) - 0.5) * v.spread;
        const y0 = hash2(index, v.seed * 2.17);
        const span = ctx.height + (v.cardSize * 1.6 + 2 * Math.abs(v.offset.y)) * k;
        const laps = v.speed === 0 ? 0 : Math.max(1, Math.round(v.speed * ctx.duration * (0.3 + d)));
        const t = ctx.easedPhase(frame / ctx.totalFrames * laps);
        const u = frac(y0 + (v.direction === 'down' ? t : -t));
        const y = (u - 0.5) * span;
        const scale = v.cardSize * k / BASE * lerp(0.55, 1.3, d);
        const alpha = v.depthFade === 'on' ? lerp(0.35, 1, d) : 1;
        return {
            x: (x0 + v.offset.x) * k,
            y: y + v.offset.y * k,
            scale,
            rotation: 0,
            alpha,
            depth: d
        };
    }
};
const scatterVariants = [
    scatter,
    variant(scatter, 'parallax-06', 'Drift Scatter 02', {
        count: 60,
        spread: 1200,
        seed: 7,
        cardSize: 90,
        speed: 0.8
    })
];

Object.assign(exports,{scatterVariants});
},
"templates/reveal":(require,exports)=>{
const { smooth, clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const { tiltPointCanvas }=require("lib/tilt3d");
const BASE = 340;
const TEX_RATIO = 480 / 600;
const LAYOUTS = {
    splitTop: [
        {
            x: 0,
            y: -0.22,
            w: 0.90,
            h: 0.50,
            row: 0
        },
        {
            x: -0.235,
            y: 0.28,
            w: 0.43,
            h: 0.42,
            row: 1
        },
        {
            x: 0.235,
            y: 0.28,
            w: 0.43,
            h: 0.42,
            row: 1
        }
    ],
    thirds: [
        {
            x: -0.28,
            y: 0,
            w: 0.38,
            h: 0.92,
            row: 0
        },
        {
            x: 0.20,
            y: -0.24,
            w: 0.52,
            h: 0.42,
            row: 1
        },
        {
            x: 0.20,
            y: 0.24,
            w: 0.52,
            h: 0.42,
            row: 2
        }
    ],
    grid6: [
        {
            x: -0.235,
            y: -0.31,
            w: 0.43,
            h: 0.28,
            row: 0
        },
        {
            x: 0.235,
            y: -0.31,
            w: 0.43,
            h: 0.28,
            row: 0
        },
        {
            x: -0.235,
            y: 0,
            w: 0.43,
            h: 0.28,
            row: 1
        },
        {
            x: 0.235,
            y: 0,
            w: 0.43,
            h: 0.28,
            row: 1
        },
        {
            x: -0.235,
            y: 0.31,
            w: 0.43,
            h: 0.28,
            row: 2
        },
        {
            x: 0.235,
            y: 0.31,
            w: 0.43,
            h: 0.28,
            row: 2
        }
    ],
    columns: [
        {
            x: -0.235,
            y: 0,
            w: 0.43,
            h: 0.92,
            row: 0
        },
        {
            x: 0.235,
            y: 0,
            w: 0.43,
            h: 0.92,
            row: 1
        }
    ]
};
const reveal = {
    meta: {
        id: 'frames-05',
        name: 'Editorial Reveal',
        group: 'Editorial',
        defaultEasing: {
            id: 'flow'
        },
        repeatAssets: true
    },
    controls: [
        {
            key: 'layout',
            label: 'Layout',
            type: 'select',
            options: [
                'splitTop',
                'thirds',
                'grid6',
                'columns'
            ],
            default: 'splitTop'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 6,
            step: 1,
            default: 6
        },
        {
            key: 'sweep',
            label: 'Sweep',
            type: 'slider',
            min: 20,
            max: 90,
            step: 1,
            default: 40
        },
        {
            key: 'rowsSkipped',
            label: 'Rows Skipped',
            type: 'slider',
            min: 0,
            max: 2,
            step: 1,
            default: 0
        },
        {
            key: 'gap',
            label: 'Inset',
            type: 'slider',
            min: 50,
            max: 130,
            step: 1,
            default: 100
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: -15,
            max: 15,
            step: 0.5,
            default: 0
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const panels = LAYOUTS[v.layout] ?? LAYOUTS.splitTop;
        const panel = panels[index];
        if (!panel) return {
            x: 0,
            y: 0,
            scale: 0,
            rotation: 0,
            alpha: 0,
            depth: -1
        };
        const rows = Math.max(...panels.map((p)=>p.row)) + 1;
        const skip = Math.min(Math.round(v.rowsSkipped), Math.max(0, rows - 1)) + 1;
        const rowRank = new Array(rows).fill(0);
        let rank = 0;
        for(let start = 0; start < skip; start++)for(let r = start; r < rows; r += skip)rowRank[r] = rank++;
        const order = panels.map((p, i)=>({
                i,
                key: rowRank[p.row] * 100 + p.x
            })).sort((a, b)=>a.key - b.key).findIndex((o)=>o.i === index);
        const n = panels.length;
        const tn = frame / ctx.totalFrames;
        const half = clamp(v.sweep / 100, 0.2, 0.9) / 2;
        const win = 1.5 / n;
        let vis;
        if (tn < half) {
            const p = ctx.ease(tn / half) * (1 + win);
            vis = smooth((p - order / n) / win);
        } else if (tn > 1 - half) {
            const p = ctx.ease((1 - tn) / half) * (1 + win);
            vis = smooth((p - (n - 1 - order) / n) / win);
        } else {
            vis = 1;
        }
        const inset = v.gap / 100;
        const pw = panel.w * ctx.width * inset;
        const ph = panel.h * ctx.height * inset;
        const scale = ph / BASE;
        const scaleX = pw / ph / TEX_RATIO;
        const layoutPoint = tiltPointCanvas({
            x: panel.x * ctx.width,
            y: panel.y * ctx.height,
            z: 0
        }, {
            roll: v.tilt
        });
        return {
            x: layoutPoint.x + v.offset.x,
            y: layoutPoint.y + v.offset.y,
            scale: scale * (0.94 + 0.06 * vis),
            scaleX,
            rotation: v.tilt * Math.PI / 180,
            alpha: vis,
            depth: order
        };
    }
};
const revealVariants = [
    reveal,
    variant(reveal, 'frames-06', 'Editorial Reveal 02', {
        layout: 'grid6',
        sweep: 55,
        rowsSkipped: 1
    }),
    variant(reveal, 'frames-07', 'Editorial Reveal 03', {
        layout: 'thirds',
        sweep: 35,
        tilt: -4
    }),
    variant(reveal, 'frames-08', 'Editorial Reveal 04', {
        layout: 'columns',
        sweep: 50,
        cornerRadius: 10
    })
];

Object.assign(exports,{revealVariants});
},
"templates/frames":(require,exports)=>{
const { clamp, stepHold }=require("lib/motion");
const { variant }=require("templates/variant");
const { latticeCount, solveLattice, latticeAxis, latticeMediaIndex }=require("templates/lattice");
const BASE = 340;
const framesBase = {
    meta: {
        id: 'wall-01',
        name: 'Frames 01',
        group: 'Frames',
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.7,
                0,
                0.3,
                1
            ]
        },
        repeatAssets: true,
        cardAspect: 3 / 4
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 60,
            max: 1000,
            step: 1,
            default: 762
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 300,
            step: 1,
            default: 30
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'rowsSkipped',
            label: 'Rows Skipped',
            type: 'slider',
            min: 0,
            max: 2,
            step: 1,
            default: 1,
            section: 'Layout',
            description: 'Masonry offset: 0 aligns columns, 1 shifts every other row, 2 steps in thirds.'
        },
        {
            key: 'weave',
            label: 'Weave',
            type: 'pills',
            options: [
                'same',
                'opposed',
                'varied'
            ],
            default: 'varied',
            section: 'Motion',
            description: 'Whether rows share a sideways drift, alternate direction, or each take their own rate.'
        },
        {
            key: 'sweep',
            label: 'Sweep',
            type: 'slider',
            min: 0,
            max: 1,
            step: 0.1,
            default: 0.4,
            section: 'Motion',
            description: 'How far rows drift sideways. 0 is a straight vertical lift.'
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 90,
            step: 1,
            default: 30,
            section: 'Motion',
            unit: '%',
            description: 'Share of each cell step spent stopped.'
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: -15,
            max: 15,
            step: 0.5,
            default: 0,
            section: 'Depth',
            unit: '°',
            description: 'Rotates the complete wall.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.05,
            default: 0.5,
            description: 'Requested cells per second, rounded to complete image-motif repeats. 0 stops motion.'
        }
    ],
    layerCount: (v, ctx)=>latticeCount(v, ctx, 3 / 4),
    mediaCount: (v, ctx)=>{
        const l = solveLattice(v, ctx);
        return l.motifCols * l.motifRows;
    },
    mediaIndex: latticeMediaIndex,
    transform: (frame, index, count, v, ctx)=>{
        frame = (frame % ctx.totalFrames + ctx.totalFrames) % ctx.totalFrames;
        const { cols, rows, motifCols, motifRows, pitchX, pitchY, scale } = solveLattice(v, ctx, 3 / 4, count);
        const col = index % cols;
        const row = Math.floor(index / cols);
        const motifRow = row % motifRows;
        const sizeFactor = v.cardSize * scale / BASE;
        const period = Math.round(clamp(v.rowsSkipped, 0, 2)) + 1;
        const rowShift = period > 1 ? motifRow % period / period : 0;
        const spanX = motifCols * pitchX;
        const stepsY = v.speed === 0 ? 0 : motifRows * Math.max(1, Math.round(v.speed * ctx.duration / motifRows));
        const dir = v.direction === 'reverse' ? -1 : 1;
        const t = frame / ctx.totalFrames;
        const hold = clamp(v.hold / 100, 0, 0.95);
        const advance = hold > 0 ? stepHold(t * stepsY, hold, ctx.ease) : ctx.easedPhase(t * stepsY);
        const panY = advance * pitchY * dir;
        const baseLaps = v.sweep > 0 ? Math.max(1, Math.round(v.sweep * stepsY * pitchY / spanX)) : 0;
        const alternate = motifRow % 2 === 1 ? -1 : 1;
        const laps = baseLaps === 0 ? 0 : v.weave === 'same' ? baseLaps : v.weave === 'opposed' ? baseLaps * alternate : (baseLaps + motifRow % 3) * alternate;
        const panX = (stepsY === 0 ? 0 : advance / stepsY) * laps * spanX * dir;
        const px = latticeAxis(col, motifCols, cols, pitchX, panX, rowShift);
        const py = latticeAxis(row, motifRows, rows, pitchY, panY);
        const roll = Number(v.tilt ?? 0) * Math.PI / 180;
        const x = px * Math.cos(roll) - py * Math.sin(roll) + v.offset.x * scale;
        const y = px * Math.sin(roll) + py * Math.cos(roll) + v.offset.y * scale;
        return {
            x,
            y,
            scale: sizeFactor,
            rotation: roll,
            alpha: 1,
            depth: motifRow + col % motifCols * 0.01
        };
    }
};
function preset(base, id, name, patch, easing) {
    const t = variant(base, id, name, patch);
    return easing ? {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing
        }
    } : t;
}
const framesVariants = [
    framesBase,
    preset(framesBase, 'wall-02', 'Frames 02', {
        cardSize: 670,
        rowsSkipped: 0,
        hold: 0
    }),
    preset(framesBase, 'wall-03', 'Frames 03', {
        cardSize: 610,
        rowsSkipped: 2,
        hold: 50,
        direction: 'reverse'
    }),
    preset(framesBase, 'wall-04', 'Frames 04', {
        cardSize: 610,
        hold: 0
    }, {
        id: 'linear'
    }),
    preset(framesBase, 'wall-05', 'Frames 05', {
        tilt: -15,
        hold: 0
    }, {
        id: 'flow'
    }),
    preset(framesBase, 'wall-06', 'Frames 06', {
        cardSize: 152,
        gap: 80,
        hold: 0,
        direction: 'reverse'
    }, {
        id: 'linear'
    }),
    preset(framesBase, 'wall-07', 'Frames 07', {
        cardSize: 465,
        gap: 0,
        hold: 0
    }, {
        id: 'linear'
    })
];

Object.assign(exports,{framesVariants});
},
"templates/grid":(require,exports)=>{
const { TAU, clamp, stepHold }=require("lib/motion");
const { variant }=require("templates/variant");
const { latticeCount, solveLattice, latticeAxis, latticeMediaIndex }=require("templates/lattice");
const BASE = 340;
const grid = {
    meta: {
        id: 'grid-01',
        name: 'Grid 01',
        group: 'Grid',
        isNew: true,
        defaultEasing: {
            id: 'glide'
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 60,
            max: 1000,
            step: 1,
            default: 700
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 400,
            step: 1,
            default: 60
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'cycles',
            label: 'Steps',
            type: 'slider',
            min: 0,
            max: 24,
            step: 1,
            default: 6,
            section: 'Motion',
            description: 'Requested cell steps, rounded to complete repeats of the image motif. 0 stops the wall.'
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 90,
            step: 1,
            default: 12,
            section: 'Motion',
            unit: '%',
            description: 'Share of each cell step spent stopped before it moves.'
        },
        {
            key: 'zoom',
            label: 'Zoom Pulse',
            type: 'pills',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Motion',
            description: 'Moves closer and returns once per loop.'
        },
        {
            key: 'zoomAmount',
            label: 'Zoom Amount',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 20,
            unit: '%',
            visibleWhen: {
                key: 'zoom',
                equals: 'on'
            }
        },
        {
            key: 'breath',
            label: 'Breath',
            type: 'pills',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Motion',
            description: 'A cyclic swell on top of the zoom.'
        },
        {
            key: 'pulseAmt',
            label: 'Breath Amount',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 20,
            unit: '%',
            visibleWhen: {
                key: 'breath',
                equals: 'on'
            }
        },
        {
            key: 'pulseCycles',
            label: 'Breath Cycles',
            type: 'slider',
            min: 1,
            max: 12,
            step: 1,
            default: 6,
            visibleWhen: {
                key: 'breath',
                equals: 'on'
            }
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    layerCount: (v, ctx)=>latticeCount(v, ctx, 3 / 4),
    mediaCount: (v, ctx)=>{
        const l = solveLattice(v, ctx);
        return l.motifCols * l.motifRows;
    },
    mediaIndex: latticeMediaIndex,
    transform: (frame, index, count, v, ctx)=>{
        frame = (frame % ctx.totalFrames + ctx.totalFrames) % ctx.totalFrames;
        const { cols, rows, motifCols, motifRows, pitchX, pitchY, scale } = solveLattice(v, ctx, 3 / 4, count);
        const col = index % cols;
        const row = Math.floor(index / cols);
        const motifRow = row % motifRows;
        const sizeFactor = v.cardSize * scale / BASE;
        const want = Math.max(0, Math.round(v.cycles));
        const stepsX = want === 0 ? 0 : motifCols * Math.max(1, Math.round(want / motifCols));
        const stepsY = want === 0 ? 0 : motifRows * Math.max(1, Math.round(want / motifRows));
        const dir = v.direction === 'reverse' ? -1 : 1;
        const u = frame / ctx.totalFrames;
        const hold = clamp(v.hold / 100, 0, 0.95);
        const step = (total)=>total === 0 ? 0 : hold > 0 ? stepHold(u * total, hold, ctx.ease) : ctx.easedPhase(u * total);
        const panX = -step(stepsX) * pitchX * dir;
        const panY = step(stepsY) * pitchY * dir;
        const baseX = latticeAxis(col, motifCols, cols, pitchX, panX);
        const baseY = latticeAxis(row, motifRows, rows, pitchY, panY);
        const turn = TAU * u;
        const z = v.zoom === 'on' ? 1 + v.zoomAmount / 100 * (0.5 - 0.5 * Math.cos(turn)) : 1;
        const b = v.breath === 'on' ? 1 + v.pulseAmt / 100 * 0.5 * Math.sin(turn * Math.round(v.pulseCycles)) : 1;
        const swell = z * b;
        return {
            x: baseX * swell + v.offset.x * scale,
            y: baseY * swell + v.offset.y * scale,
            scale: sizeFactor * swell,
            rotation: 0,
            alpha: 1,
            depth: motifRow + col % motifCols * 0.01
        };
    }
};
function preset(id, name, patch, easing) {
    const t = variant(grid, id, name, patch);
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing
        }
    };
}
const SMOOTH = {
    id: 'smooth'
};
const gridVariants = [
    grid,
    preset('grid-02', 'Grid 02', {
        cardSize: 537,
        gap: 59
    }, {
        id: 'glide'
    }),
    preset('grid-03', 'Grid 03', {
        gap: 89
    }, SMOOTH),
    preset('grid-04', 'Grid 04', {
        cardSize: 637,
        gap: 375,
        zoom: 'on',
        zoomAmount: 30
    }, SMOOTH),
    preset('grid-05', 'Grid 05', {
        gap: 89,
        zoom: 'on'
    }, SMOOTH)
];

Object.assign(exports,{gridVariants});
},
"templates/blank":(require,exports)=>{
const { canvasScale }=require("templates/lattice");
const BASE = 340;
const blank = {
    meta: {
        id: 'blank-01',
        name: 'Canvas 01',
        group: 'Canvas',
        catalogHidden: true,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 1,
            max: 12,
            step: 1,
            default: 4
        },
        {
            key: 'cols',
            label: 'Columns',
            type: 'slider',
            min: 1,
            max: 6,
            step: 1,
            default: 2
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 500,
            step: 1,
            default: 220
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 14
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 40
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const resolution = canvasScale(ctx);
        const sizeFactor = v.cardSize * resolution / BASE;
        const aspect = ctx.cardAspect ?? 4 / 5;
        const cols = Math.min(count, Math.max(1, Math.round(v.cols)));
        const rows = Math.ceil(count / cols);
        const col = index % cols;
        const row = Math.floor(index / cols);
        const spacingX = (v.cardSize * Math.min(1, aspect) + v.gap) * resolution;
        const spacingY = (v.cardSize * Math.min(1, 1 / aspect) + v.gap) * resolution;
        const rowCount = Math.min(cols, count - row * cols);
        const x = (col - (rowCount - 1) / 2) * spacingX + v.offset.x * resolution;
        const y = (row - (rows - 1) / 2) * spacingY + v.offset.y * resolution;
        return {
            x,
            y,
            scale: sizeFactor,
            rotation: 0,
            alpha: 1,
            depth: index
        };
    }
};
const blankVariants = [
    blank
];

Object.assign(exports,{blankVariants});
},
"templates/gallery":(require,exports)=>{
const { TAU, clamp, frac, lerp, smooth, hash2 }=require("lib/motion");
const { variant }=require("templates/variant");
const { canvasScale }=require("templates/lattice");
const BASE = 340;
const gallery = {
    meta: {
        id: 'canvas-gallery-01',
        name: 'Canvas Gallery',
        group: 'Canvas',
        defaultEasing: {
            id: 'linear'
        },
        repeatAssets: true,
        cardAspect: 1
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 30,
            step: 1,
            default: 6
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 500,
            step: 1,
            default: 260
        },
        {
            key: 'blankArea',
            label: 'Spread',
            type: 'slider',
            min: 1,
            max: 100,
            step: 1,
            default: 90,
            unit: '%'
        },
        {
            key: 'path',
            label: 'Path',
            type: 'toggle',
            options: [
                'straight',
                'spiral'
            ],
            default: 'straight',
            section: 'Motion'
        },
        {
            key: 'spin',
            label: 'Spin',
            type: 'pills',
            options: [
                'clockwise',
                'anticlockwise',
                'both'
            ],
            default: 'clockwise',
            section: 'Motion',
            visibleWhen: {
                key: 'path',
                equals: 'spiral'
            }
        },
        {
            key: 'appear',
            label: 'Appear',
            type: 'toggle',
            options: [
                'in-out',
                'out-in'
            ],
            default: 'out-in',
            section: 'Motion',
            advanced: true
        },
        {
            key: 'vanish',
            label: 'Disappear',
            type: 'toggle',
            options: [
                'in-out',
                'out-in'
            ],
            default: 'out-in',
            section: 'Motion',
            advanced: true
        },
        {
            key: 'appearT',
            label: 'Appear Time',
            type: 'slider',
            min: 0.2,
            max: 4,
            step: 0.1,
            default: 2,
            section: 'Motion',
            unit: 's'
        },
        {
            key: 'holdT',
            label: 'Hold Time',
            type: 'slider',
            min: 0,
            max: 4,
            step: 0.1,
            default: 3,
            section: 'Motion',
            unit: 's'
        },
        {
            key: 'exitT',
            label: 'Exit Time',
            type: 'slider',
            min: 0.2,
            max: 4,
            step: 0.1,
            default: 3,
            section: 'Motion',
            unit: 's'
        },
        {
            key: 'seed',
            label: 'Seed',
            type: 'slider',
            min: 1,
            max: 999,
            step: 1,
            default: 1,
            advanced: true
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 6
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, values, ctx)=>{
        const appearTime = Math.max(0.2, values.appearT);
        const holdTime = Math.max(0, values.holdT);
        const exitTime = Math.max(0.2, values.exitT);
        const lifetime = appearTime + holdTime + exitTime;
        const laps = Math.max(1, Math.round(ctx.duration / lifetime));
        const phase = ctx.easedPhase(frame / ctx.totalFrames * laps) + index / count;
        const progress = frac(phase);
        const entryEnd = appearTime / lifetime;
        const holdEnd = (appearTime + holdTime) / lifetime;
        const entry = smooth(progress / entryEnd);
        const exit = smooth((progress - holdEnd) / (1 - holdEnd));
        const hold = holdTime > 0 ? smooth((progress - entryEnd) / (holdEnd - entryEnd)) : 0;
        const outwardEntry = values.appear === 'in-out';
        const outwardExit = values.vanish === 'in-out';
        const resolution = canvasScale(ctx);
        const aspect = ctx.cardAspect ?? 1;
        const cardLong = values.cardSize * resolution;
        const cardWidth = cardLong * Math.min(1, aspect);
        const cardHeight = cardLong * Math.min(1, 1 / aspect);
        const spread = clamp(values.blankArea / 100, 0.01, 1);
        const radiusX = Math.max(ctx.width * 0.12, (ctx.width - cardWidth) / 2) * spread;
        const radiusY = Math.max(ctx.height * 0.12, (ctx.height - cardHeight) / 2) * spread;
        const seedAngle = (hash2(values.seed, 2.3) - 0.5) * TAU / count;
        const anchorAngle = index * Math.PI * (3 - Math.sqrt(5)) - Math.PI / 2 + seedAngle;
        const spin = values.spin === 'anticlockwise' ? -1 : values.spin === 'both' && index % 2 ? -1 : 1;
        const angle = values.path === 'spiral' ? seedAngle - Math.PI / 2 + spin * progress * TAU : anchorAngle;
        const restingScale = lerp(0.92, 1.04, hash2(index, values.seed));
        const holdRadius = 0.94;
        let radius;
        let size;
        if (progress < entryEnd) {
            radius = lerp(outwardEntry ? 0.25 : 1.6, 1, entry);
            size = lerp(outwardEntry ? 0.45 : 1.18, restingScale, entry);
        } else if (progress < holdEnd) {
            radius = lerp(1, holdRadius, hold);
            size = restingScale;
        } else {
            radius = lerp(holdTime > 0 ? holdRadius : 1, outwardExit ? 1.6 : 0.25, exit);
            size = lerp(restingScale, outwardExit ? 1.18 : 0.45, exit);
        }
        return {
            x: Math.cos(angle) * radiusX * radius + values.offset.x * resolution,
            y: Math.sin(angle) * radiusY * radius + values.offset.y * resolution,
            scale: cardLong / BASE * size,
            rotation: 0,
            alpha: entry * (1 - exit),
            depth: size
        };
    }
};
const galleryVariants = [
    gallery,
    variant(gallery, 'canvas-gallery-02', 'Canvas Spiral', {
        path: 'spiral',
        appear: 'in-out',
        vanish: 'in-out',
        count: 6,
        appearT: 3,
        holdT: 2,
        exitT: 3,
        blankArea: 85,
        cardSize: 240
    }),
    variant(gallery, 'canvas-gallery-03', 'Gallery 03', {
        appear: 'in-out',
        vanish: 'in-out',
        blankArea: 12,
        appearT: 0.5,
        holdT: 0.8,
        exitT: 0.9,
        count: 14,
        cardSize: 150
    }, undefined, {
        catalogHidden: true
    })
];

Object.assign(exports,{galleryVariants});
},
"templates/ticker":(require,exports)=>{
const { clamp, loopCycles, stepHold }=require("lib/motion");
const { cardPath }=require("lib/cardPath");
const { canvasScale }=require("templates/lattice");
const { repeatCopies, repeatCoordinate }=require("templates/infiniteField");
const { variant }=require("templates/variant");
const { tiltPointCanvas, multiplyQuaternion, quaternionFromEuler }=require("lib/tilt3d");
const BASE = 340;
const edgeAlong = (aspect, horiz)=>horiz ? Math.min(1, aspect) : Math.min(1, 1 / aspect);
const edgeAcross = (aspect, horiz)=>horiz ? Math.min(1, 1 / aspect) : Math.min(1, aspect);
function tickerPitch(v, ctx, declared) {
    const horiz = v.direction === 'left' || v.direction === 'right';
    const aspect = Math.max(0.05, ctx.cardAspect ?? declared);
    const shift = (now, then)=>BASE * (now - then);
    return {
        horiz,
        gap: Math.max(0, Number(v.gap) + shift(edgeAlong(aspect, horiz), edgeAlong(declared, horiz))),
        rowGap: Math.max(0, Number(v.rowGap) + shift(edgeAcross(aspect, horiz), edgeAcross(declared, horiz))),
        alongEdge: edgeAlong(aspect, horiz)
    };
}
function tickerField(v, ctx, declared) {
    const n = Math.max(1, Math.round(v.count)), rows = Math.max(1, Math.round(v.rows));
    const k = canvasScale(ctx), size = v.cardSize * k / BASE;
    const period = Math.ceil(n / rows) * tickerPitch(v, ctx, declared).gap * size;
    const view = Math.hypot(ctx.width, ctx.height);
    const offset = Math.hypot(v.offset?.x ?? 0, v.offset?.y ?? 0) * k;
    return {
        n,
        k,
        period,
        copies: period > 0 ? repeatCopies(view, period, v.cardSize * k, offset) : 1
    };
}
function tickerTemplate(declared) {
    return {
        meta: {
            id: 'ticker-01',
            name: 'Ticker 01',
            group: 'Ticker',
            isNew: true,
            defaultEasing: {
                id: 'linear'
            },
            repeatAssets: true
        },
        controls: [
            {
                key: 'direction',
                label: 'Direction',
                type: 'pills',
                options: [
                    'left',
                    'right',
                    'up',
                    'down'
                ],
                default: 'left'
            },
            {
                key: 'count',
                label: 'Count',
                type: 'slider',
                min: 2,
                max: 60,
                step: 1,
                default: 6
            },
            {
                key: 'rows',
                label: 'Rows',
                type: 'slider',
                min: 1,
                max: 6,
                step: 1,
                default: 1
            },
            {
                key: 'flow',
                label: 'Flow',
                type: 'pills',
                options: [
                    'same',
                    'opposed',
                    'staggered'
                ],
                default: 'opposed',
                section: 'Motion'
            },
            {
                key: 'laneOffset',
                label: 'Lane Offset',
                type: 'slider',
                min: -100,
                max: 100,
                step: 1,
                default: 0,
                section: 'Motion',
                unit: '%',
                description: 'Phase shift added per row, in cells. Keeps rows from starting aligned.'
            },
            {
                key: 'cardSize',
                label: 'Plane Size',
                type: 'slider',
                min: 40,
                max: 600,
                step: 1,
                default: 460
            },
            {
                key: 'cornerRadius',
                label: 'Corner Radius',
                type: 'slider',
                min: 0,
                max: 100,
                step: 1,
                default: 8
            },
            {
                key: 'gap',
                label: 'Gap',
                type: 'slider',
                min: 0,
                max: 600,
                step: 1,
                default: 300
            },
            {
                key: 'rowGap',
                label: 'Row Gap',
                type: 'slider',
                min: 0,
                max: 600,
                step: 1,
                default: 367
            },
            {
                key: 'tilt',
                label: 'Tilt',
                type: 'slider',
                min: -30,
                max: 30,
                step: 1,
                default: 0,
                section: 'Depth',
                unit: '°',
                description: 'Rotates the complete ticker plane.'
            },
            {
                key: 'hold',
                label: 'Step Hold',
                type: 'slider',
                min: 0,
                max: 90,
                step: 1,
                default: 0
            },
            {
                key: 'offset',
                label: 'Offset',
                type: 'xypad',
                default: {
                    x: 0,
                    y: 0
                }
            },
            {
                key: 'outerFade',
                label: 'Outer Fade',
                type: 'slider',
                min: 0,
                max: 100,
                step: 1,
                default: 0
            },
            {
                key: 'speed',
                label: 'Speed',
                type: 'slider',
                min: 0,
                max: 4,
                step: 0.1,
                default: 0.8
            }
        ],
        layerCount: (v, ctx)=>{
            const g = tickerField(v, ctx, declared);
            return g.n * g.copies;
        },
        mediaCount: (v)=>Math.max(1, Math.round(v.count)),
        mediaIndex: (index, _count, v)=>index % Math.max(1, Math.round(v.count)),
        transform: (frame, index, count, v, ctx)=>{
            const geo = tickerField(v, ctx, declared), repeated = count === geo.n * geo.copies;
            const copy = Math.floor(index / geo.n);
            if (repeated) {
                index %= geo.n;
                count = geo.n;
            }
            const pitch = tickerPitch(v, ctx, declared);
            const horiz = pitch.horiz;
            const baseDir = v.direction === 'left' || v.direction === 'up' ? 1 : -1;
            const rows = Math.max(1, Math.round(v.rows));
            const row = index % rows;
            const slot = Math.floor(index / rows);
            const perRow = Math.max(1, Math.ceil(count / rows));
            const dir = v.flow === 'opposed' && row % 2 === 1 ? -baseDir : baseDir;
            const cycles = loopCycles(v.speed, ctx.duration, perRow);
            const stagger = (v.flow === 'staggered' ? row * 0.5 : 0) + row * ((v.laneOffset ?? 0) / 100);
            const raw = frame / ctx.totalFrames * cycles * dir + stagger;
            const hold = v.hold / 100;
            const phase = hold > 0 ? stepHold(raw, hold, ctx.ease) : ctx.easedPhase(raw);
            const p = cardPath({
                kind: 'line',
                index: slot,
                count: perRow,
                phase,
                gap: 1,
                wrap: true
            });
            const offset = p.x;
            const sizeFactor = v.cardSize * geo.k / BASE;
            const along = repeated && geo.period > 0 ? repeatCoordinate(offset * pitch.gap * sizeFactor, geo.period, copy, geo.copies) : offset * pitch.gap * sizeFactor;
            const across = (row - (rows - 1) / 2) * pitch.rowGap * sizeFactor;
            const px = horiz ? along : across;
            const py = horiz ? across : along;
            const roll = Number(v.tilt ?? 0) * Math.PI / 180;
            const x = px * Math.cos(roll) - py * Math.sin(roll) + v.offset.x * geo.k;
            const y = px * Math.sin(roll) + py * Math.cos(roll) + v.offset.y * geo.k;
            const scale = sizeFactor;
            let alpha = 1;
            const half = (horiz ? ctx.width : ctx.height) / 2;
            const cardHalf = v.cardSize * geo.k * pitch.alongEdge / 2;
            const axisPos = horiz ? x : y;
            const leaving = Math.abs(axisPos) - (half - cardHalf);
            if (leaving > 0) {
                const t = Math.min(1, leaving / Math.max(1, cardHalf * 2));
                alpha *= 1 - v.outerFade / 100 * (t * t * (3 - 2 * t));
            }
            return {
                x,
                y,
                scale,
                rotation: roll,
                alpha,
                depth: row + p.depthNorm * 0.5
            };
        }
    };
}
const ticker = tickerTemplate(4 / 5);
const tickerRef = tickerTemplate(3 / 4);
function tiltRig(v) {
    const pitchDeg = clamp(Number(v.rake ?? -18), -45, 45);
    const yawDeg = -clamp(Number(v.tilt ?? 0), -60, 60);
    const zoom = 1 + clamp(v.zoom / 100, 0, 1) * 1.2;
    return {
        pitchDeg,
        yawDeg,
        pitch: pitchDeg * Math.PI / 180,
        yaw: yawDeg * Math.PI / 180,
        zoom
    };
}
const tickerTilt = {
    ...ticker,
    meta: {
        ...ticker.meta,
        id: 'ticker-02',
        name: 'Ticker Tilt',
        engine: 'webgl',
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: ticker.controls.flatMap((control)=>{
        if (control.key === 'tilt') return [];
        const patched = control.key === 'count' ? {
            ...control,
            default: 36
        } : control.key === 'rows' ? {
            ...control,
            max: 10,
            default: 6
        } : control.key === 'flow' ? {
            ...control,
            default: 'same'
        } : control.key === 'cardSize' ? {
            ...control,
            default: 180
        } : control.key === 'gap' ? {
            ...control,
            default: 300
        } : control.key === 'rowGap' ? {
            ...control,
            default: 367
        } : control.key === 'outerFade' ? {
            ...control,
            default: 0
        } : control.key === 'speed' ? {
            ...control,
            default: 0.6
        } : control;
        if (control.key !== 'rowGap') return [
            patched
        ];
        return [
            patched,
            {
                key: 'zoom',
                label: 'Zoom',
                type: 'slider',
                min: 0,
                max: 100,
                step: 1,
                default: 10,
                section: 'Depth',
                unit: '%',
                description: 'Overscan. The sheet is meant to run past the frame, so its clipped edges read as a continuous surface.'
            },
            {
                key: 'tilt',
                label: 'Rotation Y',
                type: 'slider',
                min: -60,
                max: 60,
                step: 1,
                default: 26,
                section: 'Depth',
                unit: '°',
                description: 'Yaw. Swings the sheet so its columns converge on an off-centre vanishing point.'
            },
            {
                key: 'rake',
                label: 'Rotation X',
                type: 'slider',
                min: -45,
                max: 45,
                step: 1,
                default: -18,
                section: 'Depth',
                unit: '°',
                description: 'Pitch. Negative tips the top of the sheet away from the camera.'
            },
            {
                key: 'perspective',
                label: 'Perspective',
                type: 'slider',
                min: 0,
                max: 200,
                step: 1,
                default: 60,
                section: 'Depth'
            }
        ];
    }),
    transform: (frame, index, count, v, ctx)=>{
        const flat = ticker.transform(frame, index, count, {
            ...v,
            tilt: 0
        }, ctx);
        const { pitch, yaw, zoom } = tiltRig(v);
        const cp = Math.cos(pitch);
        const shear = -Math.sin(pitch) * Math.sin(yaw);
        return {
            ...flat,
            x: (flat.x + flat.y * shear) * zoom,
            y: flat.y * cp * zoom,
            scale: flat.scale * zoom,
            rotation: 0,
            skewX: Math.atan(shear),
            scaleY: cp
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const flat = ticker.transform(frame, index, count, {
            ...v,
            tilt: 0
        }, ctx);
        const { pitch, yaw, zoom, pitchDeg, yawDeg } = tiltRig(v);
        const localX = flat.x * zoom;
        const localY = flat.y * zoom;
        const point = tiltPointCanvas({
            x: localX,
            y: localY,
            z: 0
        }, {
            pitch: pitchDeg,
            yaw: yawDeg
        });
        return {
            x: point.x,
            y: point.y,
            z: point.z,
            quaternion: multiplyQuaternion(quaternionFromEuler(0, yaw, 0), quaternionFromEuler(pitch, 0, 0)),
            depthBias: 8 * (1 + index % Math.max(1, Math.round(v.count))),
            scale: flat.scale * zoom,
            alpha: flat.alpha
        };
    }
};
const REF_UNIT = 2.155 * 0.75;
function refMarquee(r) {
    const cardSize = Math.round(2 * r.planeSize * REF_UNIT);
    const ratio = r.gap / (2 * r.planeSize);
    const alongUnit = r.axis === 'vertical' ? 1 : 3 / 4;
    const acrossUnit = r.axis === 'vertical' ? 3 / 4 : 1;
    const gap = Math.round(BASE * (alongUnit + ratio));
    const rowGap = Math.round(BASE * (acrossUnit + ratio));
    const alongPitch = gap * (cardSize / BASE);
    const cardAlong = cardSize * alongUnit;
    const roll = Math.abs((r.angle ?? 0) * Math.PI / 180);
    const along = r.axis === 'vertical' ? 810 * Math.sin(roll) + 1080 * Math.cos(roll) : 810 * Math.cos(roll) + 1080 * Math.sin(roll);
    const perLane = Math.max(2, Math.ceil((along + 2 * cardAlong) / alongPitch) + 1);
    return {
        direction: r.axis === 'vertical' ? r.reverse ? 'up' : 'down' : r.reverse ? 'left' : 'right',
        rows: r.lanes,
        count: r.lanes * perLane,
        cardSize,
        gap,
        rowGap,
        cornerRadius: 0,
        flow: r.weave === false ? 'same' : 'opposed',
        laneOffset: r.lane ?? 0,
        hold: r.hold ?? 0,
        tilt: r.angle ?? 0,
        outerFade: 0,
        speed: (r.cycles ?? 1) * (r.assets ?? 11) / (r.seconds ?? 20)
    };
}
function preset(id, name, ref, easing = {
    id: 'linear'
}) {
    const t = variant(tickerRef, id, name, refMarquee(ref));
    return {
        ...t,
        meta: {
            ...t.meta,
            defaultEasing: easing,
            cardAspect: 3 / 4
        }
    };
}
const LINEAR = {
    id: 'linear'
};
const FLOW = {
    id: 'flow'
};
const SMOOTH = {
    id: 'smooth'
};
const EASE = {
    id: 'ease'
};
const tickerVariants = [
    ticker,
    tickerTilt,
    variant(ticker, 'ticker-03', 'Ticker Step', {
        hold: 62,
        speed: 1.2,
        cardSize: 260,
        gap: 290,
        count: 10
    }),
    preset('ticker-04', 'Ticker 04', {
        axis: 'vertical',
        lanes: 3,
        planeSize: 160,
        gap: 25,
        lane: -15
    }, LINEAR),
    preset('ticker-05', 'Ticker 05', {
        axis: 'horizontal',
        lanes: 3,
        planeSize: 160,
        gap: 25,
        lane: -15,
        reverse: true
    }, LINEAR),
    preset('ticker-06', 'Ticker 06', {
        axis: 'vertical',
        lanes: 3,
        planeSize: 115,
        gap: 42,
        lane: 50,
        weave: false,
        reverse: true,
        seconds: 5
    }, FLOW),
    preset('ticker-07', 'Ticker 07', {
        axis: 'horizontal',
        lanes: 3,
        planeSize: 115,
        gap: 42,
        lane: 50,
        weave: false,
        reverse: true,
        seconds: 5
    }, FLOW),
    preset('ticker-08', 'Ticker 08', {
        axis: 'vertical',
        lanes: 3,
        planeSize: 160,
        gap: 40
    }, FLOW),
    preset('ticker-09', 'Ticker 09', {
        axis: 'horizontal',
        lanes: 3,
        planeSize: 160,
        gap: 40
    }, FLOW),
    preset('ticker-10', 'Ticker 10', {
        axis: 'vertical',
        lanes: 3,
        planeSize: 115,
        gap: 42,
        weave: false,
        reverse: true,
        cycles: 2,
        seconds: 6
    }, SMOOTH),
    preset('ticker-11', 'Ticker 11', {
        axis: 'horizontal',
        lanes: 3,
        planeSize: 115,
        gap: 42,
        weave: false,
        cycles: 2,
        seconds: 6
    }, SMOOTH),
    preset('ticker-12', 'Ticker 12', {
        axis: 'vertical',
        lanes: 3,
        planeSize: 160,
        gap: 25,
        lane: -15,
        angle: 20
    }, LINEAR),
    preset('ticker-13', 'Ticker 13', {
        axis: 'horizontal',
        lanes: 3,
        planeSize: 160,
        gap: 25,
        lane: -15,
        angle: -20,
        reverse: true
    }, LINEAR),
    preset('ticker-14', 'Ticker 14', {
        axis: 'vertical',
        lanes: 4,
        planeSize: 100,
        gap: 13,
        lane: -15,
        reverse: true
    }, LINEAR),
    preset('ticker-15', 'Ticker 15', {
        axis: 'horizontal',
        lanes: 4,
        planeSize: 100,
        gap: 13,
        lane: -15,
        reverse: true
    }, LINEAR),
    preset('ticker-16', 'Ticker 16', {
        axis: 'vertical',
        lanes: 6,
        planeSize: 55,
        gap: 20,
        weave: false,
        reverse: true,
        cycles: 2,
        seconds: 5
    }, SMOOTH),
    preset('ticker-17', 'Ticker 17', {
        axis: 'horizontal',
        lanes: 4,
        planeSize: 100,
        gap: 13,
        lane: -15,
        angle: -15,
        reverse: true
    }, LINEAR),
    preset('ticker-18', 'Ticker 18', {
        axis: 'horizontal',
        lanes: 5,
        planeSize: 75,
        gap: 20,
        weave: false,
        reverse: true,
        angle: 10,
        cycles: 2,
        seconds: 7
    }, EASE),
    preset('ticker-19', 'Ticker 19', {
        axis: 'vertical',
        lanes: 2,
        planeSize: 140,
        gap: 25,
        lane: -15
    }, LINEAR),
    preset('ticker-20', 'Ticker 20', {
        axis: 'horizontal',
        lanes: 2,
        planeSize: 150,
        gap: 25,
        lane: -15
    }, LINEAR),
    preset('ticker-21', 'Ticker 21', {
        axis: 'horizontal',
        lanes: 2,
        planeSize: 152,
        gap: 20,
        lane: 50,
        reverse: true,
        seconds: 15
    }, FLOW),
    preset('ticker-22', 'Ticker 22', {
        axis: 'vertical',
        lanes: 2,
        planeSize: 145,
        gap: 20,
        lane: 50,
        reverse: true,
        seconds: 15
    }, FLOW),
    preset('ticker-23', 'Ticker 23', {
        axis: 'vertical',
        lanes: 3,
        planeSize: 112,
        gap: 0,
        lane: 35,
        seconds: 30
    }, LINEAR),
    preset('ticker-24', 'Ticker 24', {
        axis: 'vertical',
        lanes: 3,
        planeSize: 112,
        gap: 5,
        lane: 35,
        weave: false,
        reverse: true,
        seconds: 30
    }, LINEAR),
    preset('ticker-25', 'Ticker 25', {
        axis: 'vertical',
        lanes: 1,
        planeSize: 180,
        gap: 40,
        weave: false,
        reverse: true,
        assets: 5,
        seconds: 10
    }, LINEAR)
];

Object.assign(exports,{tickerVariants});
},
"templates/isometric":(require,exports)=>{
const { clamp, loopCycles, wave }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const isometric = {
    meta: {
        id: 'iso-01',
        name: 'Isometric 01',
        group: 'Isometric',
        isNew: true,
        defaultEasing: {
            id: 'smooth'
        },
        repeatAssets: true
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 60,
            step: 1,
            default: 16
        },
        {
            key: 'cols',
            label: 'Columns',
            type: 'slider',
            min: 1,
            max: 10,
            step: 1,
            default: 4
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 40,
            max: 400,
            step: 1,
            default: 150
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 8
        },
        {
            key: 'tileGap',
            label: 'Tile Gap',
            type: 'slider',
            min: 40,
            max: 400,
            step: 1,
            default: 130
        },
        {
            key: 'squash',
            label: 'Iso Squash',
            type: 'slider',
            min: 0.2,
            max: 1,
            step: 0.05,
            default: 0.5
        },
        {
            key: 'lift',
            label: 'Lift',
            type: 'slider',
            min: 0,
            max: 300,
            step: 1,
            default: 90
        },
        {
            key: 'spread',
            label: 'Wave Spread',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.05,
            default: 1
        },
        {
            key: 'growth',
            label: 'Peak Growth',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 14
        },
        {
            key: 'rock',
            label: 'Rock',
            type: 'slider',
            min: 0,
            max: 20,
            step: 1,
            default: 0
        },
        {
            key: 'fade',
            label: 'Trough Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.1,
            default: 0.5
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const cols = Math.max(1, Math.round(v.cols));
        const rows = Math.max(1, Math.ceil(count / cols));
        const col = index % cols;
        const row = Math.floor(index / cols);
        const dc = col - (cols - 1) / 2;
        const dr = row - (rows - 1) / 2;
        const sizeFactor = v.cardSize / BASE;
        const stepX = v.tileGap * sizeFactor;
        const stepY = stepX * v.squash;
        const baseX = (dc - dr) * stepX;
        const baseY = (dc + dr) * stepY;
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, 1));
        const span = Math.max(1, cols - 1 + (rows - 1));
        const u = (col + row) / span;
        const peak = wave(phase - u * v.spread);
        const lift = peak * v.lift;
        const scale = sizeFactor * (1 + v.growth / 100 * peak);
        const alpha = 1 - v.fade / 100 * (1 - peak);
        return {
            x: baseX + v.offset.x,
            y: baseY - lift + v.offset.y,
            scale,
            rotation: v.rock * Math.PI / 180 * peak,
            alpha: clamp(alpha, 0, 1),
            depth: col + row + lift / Math.max(1, stepY)
        };
    }
};
const isometricVariants = [
    isometric,
    variant(isometric, 'iso-02', 'Isometric 02', {
        cols: 6,
        count: 30,
        cardSize: 110,
        tileGap: 100,
        squash: 0.42,
        lift: 140,
        spread: 1.6,
        growth: 22,
        fade: 35,
        speed: 0.4
    }),
    variant(isometric, 'iso-03', 'Isometric 03', {
        cols: 3,
        count: 9,
        cardSize: 210,
        tileGap: 190,
        squash: 0.6,
        lift: 60,
        spread: 0.5,
        growth: 8,
        rock: 6,
        speed: 0.7
    })
];

Object.assign(exports,{isometricVariants});
},
"templates/coverflow":(require,exports)=>{
const { clamp, loopCycles, smooth }=require("lib/motion");
const { cardPath }=require("lib/cardPath");
const { variant }=require("templates/variant");
const BASE = 340;
const coverflow = {
    meta: {
        id: 'coverflow-01',
        name: 'Coverflow 01',
        group: 'Coverflow',
        isNew: true,
        defaultEasing: {
            id: 'glide'
        }
    },
    controls: [
        {
            key: 'axis',
            label: 'Axis',
            type: 'pills',
            options: [
                'horizontal',
                'vertical'
            ],
            default: 'horizontal'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 20,
            step: 1,
            default: 8
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 60,
            max: 600,
            step: 1,
            default: 300
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 10
        },
        {
            key: 'centreGap',
            label: 'Centre Gap',
            type: 'slider',
            min: 60,
            max: 500,
            step: 1,
            default: 230
        },
        {
            key: 'sideStep',
            label: 'Side Step',
            type: 'slider',
            min: 10,
            max: 220,
            step: 1,
            default: 62
        },
        {
            key: 'turn',
            label: 'Turn',
            type: 'slider',
            min: 0,
            max: 85,
            step: 1,
            default: 58
        },
        {
            key: 'shear',
            label: 'Shear',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 55
        },
        {
            key: 'recede',
            label: 'Recede',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 22
        },
        {
            key: 'depthScale',
            label: 'Depth Falloff',
            type: 'slider',
            min: 0,
            max: 60,
            step: 1,
            default: 26
        },
        {
            key: 'vanish',
            label: 'Vanish Drift',
            type: 'slider',
            min: -120,
            max: 120,
            step: 1,
            default: 0
        },
        {
            key: 'curve',
            label: 'Curve',
            type: 'slider',
            min: -200,
            max: 200,
            step: 1,
            default: 0
        },
        {
            key: 'fade',
            label: 'Depth Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 45
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.1,
            default: 0.5
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const horiz = v.axis !== 'vertical';
        const dir = v.direction === 'reverse' ? -1 : 1;
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir);
        const p = cardPath({
            kind: 'line',
            index,
            count,
            phase,
            gap: 1,
            wrap: true
        });
        const offset = p.x;
        const dist = Math.abs(offset);
        const side = Math.sign(offset);
        const sizeFactor = v.cardSize / BASE;
        const t = smooth(clamp(dist, 0, 1));
        const angle = v.turn * Math.PI / 180 * t;
        const compress = Math.cos(angle);
        const shear = -side * Math.sin(angle) * (v.shear / 100);
        const packed = dist <= 1 ? dist * v.centreGap : v.centreGap + (dist - 1) * v.sideStep;
        const along = side * packed * sizeFactor;
        const far = smooth(clamp((dist - 1) / Math.max(1, count / 2 - 1), 0, 1));
        const across = v.curve * sizeFactor * (1 - Math.cos(clamp(dist, 0, 3) * 0.5)) + v.vanish * sizeFactor * far;
        const x = (horiz ? along : across) + v.offset.x;
        const y = (horiz ? across : along) + v.offset.y;
        const scale = sizeFactor * (1 - v.recede / 100 * t) * (1 - v.depthScale / 100 * far);
        const alpha = clamp(1 - v.fade / 100 * far, 0, 1);
        return {
            x,
            y,
            scale,
            rotation: 0,
            alpha,
            scaleX: horiz ? compress : 1,
            scaleY: horiz ? 1 : compress,
            skewX: horiz ? 0 : shear,
            skewY: horiz ? shear : 0,
            depth: -dist
        };
    }
};
const coverflowVariants = [
    coverflow,
    variant(coverflow, 'coverflow-02', 'Coverflow Vertical', {
        axis: 'vertical',
        centreGap: 200,
        sideStep: 48,
        turn: 52,
        cardSize: 260,
        count: 9
    }),
    variant(coverflow, 'coverflow-03', 'Coverflow Ring', {
        curve: 150,
        turn: 70,
        sideStep: 78,
        centreGap: 250,
        recede: 34,
        fade: 60,
        count: 12
    })
];

Object.assign(exports,{coverflowVariants});
},
"templates/deck":(require,exports)=>{
const { clamp, loopCycles, smooth }=require("lib/motion");
const { cardPath }=require("lib/cardPath");
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
const deck = {
    meta: {
        id: 'deck-01',
        name: 'Deck 01',
        group: 'Deck',
        isNew: true,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'up',
                'down',
                'left',
                'right'
            ],
            default: 'up'
        },
        {
            key: 'flipAxis',
            label: 'Flip Axis',
            type: 'pills',
            options: [
                'vertical',
                'horizontal'
            ],
            default: 'vertical'
        },
        {
            key: 'twoSided',
            label: 'Two Sided',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'on'
        },
        {
            key: 'solo',
            label: 'Solo',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 12,
            step: 1,
            default: 6
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 80,
            max: 700,
            step: 1,
            default: 320
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 16
        },
        {
            key: 'distance',
            label: 'Distance',
            type: 'slider',
            min: 200,
            max: 5000,
            step: 10,
            default: 1000
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 100
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0.1,
            max: 1,
            step: 0.01,
            default: 0.29
        },
        {
            key: 'maxScale',
            label: 'Max Scale',
            type: 'slider',
            min: 1,
            max: 2,
            step: 0.01,
            default: 1.15
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: -30,
            max: 30,
            step: 0.5,
            default: 4.5
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'thickness',
            label: 'Thickness',
            type: 'slider',
            min: 0,
            max: 24,
            step: 1,
            default: 9,
            section: 'Finish',
            unit: 'px',
            advanced: true
        },
        {
            key: 'shadow',
            label: 'Shadow',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'on',
            section: 'Finish'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.25
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const verticalTravel = v.direction === 'up' || v.direction === 'down';
        const dir = v.direction === 'up' || v.direction === 'left' ? 1 : -1;
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir);
        const path = cardPath({
            kind: 'line',
            index,
            count,
            phase,
            gap: 1,
            wrap: true
        });
        const offset = path.x;
        const dist = Math.abs(offset);
        const centre = smooth(clamp(1 - dist, 0, 1));
        const turn = Math.cos(offset * Math.PI);
        const wrapFade = count > 1 ? smooth(clamp((count / 2 - dist) / 0.8, 0, 1)) : 1;
        const soloFade = v.solo === 'on' ? centre : 1;
        const backVisible = v.twoSided === 'on' ? 1 : smooth(clamp(turn / 0.18, 0, 1));
        const along = offset * v.distance * v.gap;
        return {
            x: verticalTravel ? 0 : along,
            y: verticalTravel ? along : 0,
            scale: v.cardSize / BASE * (1 + (v.maxScale - 1) * centre),
            scaleX: v.flipAxis === 'horizontal' ? turn : 1,
            scaleY: v.flipAxis === 'vertical' ? turn : 1,
            rotation: v.tilt * DEG,
            alpha: clamp(wrapFade * soloFade * backVisible * (1 - v.fade / 100 * (1 - path.depthNorm)), 0, 1),
            depth: centre
        };
    }
};
const deckVariants = [
    deck,
    variant(deck, 'deck-02', 'Deck 02', {
        direction: 'down',
        flipAxis: 'horizontal',
        cardSize: 375,
        gap: 0.44,
        tilt: 0,
        perspective: 100
    }),
    variant(deck, 'deck-03', 'Deck 03', {
        direction: 'left',
        cardSize: 445,
        distance: 1500,
        gap: 0.44,
        maxScale: 1,
        tilt: -8,
        fade: 30,
        perspective: 70
    })
];

Object.assign(exports,{deckVariants});
},
"templates/deckRef":(require,exports)=>{
const { clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const { flatFallback, refCamera, refDepthDim, refFocal, refScale, mulQuat, eulerQuat }=require("templates/refScene3d");
const BASE = 340;
const DEG = Math.PI / 180;
const TURN_LUT = [
    0,
    110,
    187,
    280,
    360
];
const BAND = 3.2;
function turnDegrees(d) {
    const t = Math.min(d, TURN_LUT.length - 1);
    const i = Math.floor(t);
    const a = TURN_LUT[i];
    const b = TURN_LUT[Math.min(i + 1, TURN_LUT.length - 1)];
    return a + (b - a) * (t - i);
}
function slotCount(count) {
    const c = clamp(Math.round(count), 2, 30);
    return c >= 7 ? c : Math.min(100, c * Math.ceil(7 / c));
}
function deckPose(frame, index, v, ctx) {
    const slots = slotCount(v.count);
    const twoSided = v.twoSided !== 'off';
    const slot = twoSided ? Math.floor(index / 2) : index;
    const isBack = twoSided && index % 2 === 1;
    const gone = {
        x: 0,
        y: 0,
        z: 0,
        quat: {
            x: 0,
            y: 0,
            z: 0,
            w: 1
        },
        scale: 0,
        project: 1,
        alpha: 0,
        dim: 0,
        depth: -1
    };
    if (slot >= slots) return gone;
    const k = refScale(ctx.height);
    const horizontal = v.direction === 'left' || v.direction === 'right';
    const dir = v.direction === 'down' || v.direction === 'right' ? -1 : 1;
    const flipHorizontal = v.flipAxis === 'horizontal';
    const groups = Math.max(1, Math.min(slots, Math.round(v.count)));
    const steps = Math.max(1, Math.max(0.25, v.cycles) * groups);
    const stepTime = Math.max(0.5, ctx.duration) / steps;
    const span = stepTime + Math.max(0, v.delay);
    const t = frame / Math.max(1, ctx.totalFrames) % 1 * Math.max(0.5, ctx.duration);
    const whole = Math.floor(t / span);
    const advance = whole + ctx.ease(clamp((t - whole * span) / stepTime, 0, 1));
    const head = (advance * dir % slots + slots) % slots;
    let s = slot;
    while(s - head > slots / 2)s -= slots;
    while(s - head < -slots / 2)s += slots;
    const d = s - head;
    if (Math.abs(d) > BAND) return gone;
    if (v.solo === 'on' && slot !== (Math.round(head) % slots + slots) % slots) return gone;
    const turn = Math.sign(d) * turnDegrees(Math.abs(d)) * DEG;
    const inBand = d > -1 && d <= 1;
    const peak = d <= 0 ? 1 + d : 1 - d;
    const roll = inBand ? v.tilt * peak * DEG : 0;
    const bump = inBand ? 1 + (v.maxScale - 1) * peak : 1;
    if (twoSided && Math.cos(turn) >= 0 === isBack) return gone;
    const pitch = v.gap * (horizontal ? ctx.width : ctx.height);
    const worldZ = -Math.abs(d) * 3 * k;
    const quat = mulQuat(eulerQuat(0, 0, roll), flipHorizontal ? eulerQuat(0, turn, 0) : eulerQuat(turn, 0, 0));
    const aspect = Math.max(0.05, ctx.cardAspect ?? 3 / 4);
    const scale = v.planeSize * bump * k / (BASE * aspect);
    const camZ = Math.abs(v.distance);
    const depth = Math.max(1, camZ - worldZ / k);
    return {
        x: horizontal ? d * pitch : 0,
        y: horizontal ? 0 : -d * pitch,
        z: worldZ,
        quat,
        scale,
        project: refFocal('ring3d', v.perspective, ctx.height) / depth,
        alpha: 1,
        dim: refDepthDim(v.fade, Math.min(1, Math.abs(d) / BAND)),
        depth: -Math.abs(d)
    };
}
const deckRef = {
    meta: {
        id: 'deck-r01',
        name: 'Deck 04',
        group: 'Deck',
        engine: 'webgl',
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.86,
                0.14,
                0.14,
                0.86
            ]
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'up',
                'down',
                'left',
                'right'
            ],
            default: 'up',
            section: 'Motion'
        },
        {
            key: 'flipAxis',
            label: 'Flip Axis',
            type: 'pills',
            options: [
                'vertical',
                'horizontal'
            ],
            default: 'vertical',
            section: 'Motion'
        },
        {
            key: 'twoSided',
            label: 'Two Sided',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'on',
            section: 'Layout',
            description: 'A card’s reverse is the next image, not a mirror of its front.'
        },
        {
            key: 'solo',
            label: 'Solo',
            type: 'toggle',
            options: [
                'off',
                'on'
            ],
            default: 'off',
            section: 'Layout',
            description: 'Show only the card in the middle.'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 30,
            step: 1,
            default: 6
        },
        {
            key: 'planeSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 2000,
            step: 5,
            default: 320,
            section: 'Layout'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0.1,
            max: 0.5,
            step: 0.01,
            default: 0.29,
            precision: 2,
            section: 'Layout',
            description: 'Slot pitch as a share of the frame.'
        },
        {
            key: 'maxScale',
            label: 'Max Scale',
            type: 'slider',
            min: 1,
            max: 2,
            step: 0.01,
            default: 1.15,
            unit: '×',
            precision: 2,
            section: 'Layout',
            description: 'How much the card in the middle grows.'
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: -30,
            max: 30,
            step: 0.5,
            default: 4.5,
            unit: '°',
            precision: 1,
            section: 'Layout'
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%',
            section: 'Depth'
        },
        {
            key: 'distance',
            label: 'Distance',
            type: 'slider',
            min: 200,
            max: 5000,
            step: 10,
            default: 1000,
            section: 'Depth'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 10,
            max: 300,
            step: 5,
            default: 100,
            section: 'Depth'
        },
        {
            key: 'cycles',
            label: 'Cycles',
            type: 'slider',
            min: 0.25,
            max: 4,
            step: 0.25,
            default: 1,
            section: 'Motion'
        },
        {
            key: 'delay',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.05,
            default: 0,
            unit: 's',
            precision: 2,
            section: 'Motion'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 16
        }
    ],
    layerCount: (v)=>(v.twoSided !== 'off' ? 2 : 1) * slotCount(v.count),
    transform: (frame, index, count, v, ctx)=>flatFallback(deckPose(frame, index, v, ctx), ctx, BASE),
    transform3d: (frame, index, count, v, ctx)=>{
        const p = deckPose(frame, index, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: p.z,
            quaternion: p.quat,
            scale: p.scale,
            alpha: p.alpha,
            dim: p.dim
        };
    },
    camera: (v, ctx)=>refCamera('ring3d', v.perspective, v.distance, ctx.height, v.planeSize)
};
const E86 = {
    id: 'custom',
    bezier: [
        0.86,
        0.14,
        0.14,
        0.86
    ]
};
const E33 = {
    id: 'custom',
    bezier: [
        0.33,
        0,
        0,
        1
    ]
};
const LIN = {
    id: 'linear'
};
const deckRefVariants = [
    deckRef,
    variant(deckRef, 'deck-r02', 'Deck 05', {
        direction: 'down',
        gap: 0.44,
        tilt: 0,
        planeSize: 375
    }, E33),
    variant(deckRef, 'deck-r03', 'Deck 06', {
        gap: 0.44,
        tilt: 0,
        fade: 30,
        distance: 4130,
        maxScale: 1,
        planeSize: 445,
        perspective: 40
    }, E33),
    variant(deckRef, 'deck-r04', 'Deck 07', {
        flipAxis: 'horizontal',
        gap: 0.37,
        planeSize: 320,
        perspective: 85
    }, E86),
    variant(deckRef, 'deck-r05', 'Deck 08', {
        direction: 'down',
        flipAxis: 'horizontal',
        gap: 0.32,
        tilt: 0,
        perspective: 85
    }, LIN),
    variant(deckRef, 'deck-r06', 'Deck 09', {
        direction: 'left',
        gap: 0.43,
        tilt: 0,
        distance: 860
    }, E86),
    variant(deckRef, 'deck-r07', 'Deck 10', {
        direction: 'left',
        flipAxis: 'horizontal',
        gap: 0.38,
        tilt: 0,
        distance: 860,
        planeSize: 330
    }, E86),
    variant(deckRef, 'deck-r08', 'Deck 11', {
        direction: 'left',
        flipAxis: 'horizontal',
        gap: 0.4,
        tilt: -8,
        fade: 30,
        distance: 1450,
        maxScale: 1.21,
        planeSize: 330
    }, E33),
    variant(deckRef, 'deck-r09', 'Deck 12', {
        flipAxis: 'horizontal',
        gap: 0.5,
        tilt: 0,
        solo: 'on',
        twoSided: 'off',
        distance: 1090,
        planeSize: 500
    }, E86),
    variant(deckRef, 'deck-r10', 'Deck 13', {
        direction: 'left',
        gap: 0.5,
        tilt: 0,
        solo: 'on',
        twoSided: 'off',
        distance: 1090,
        planeSize: 500
    }, E86),
    variant(deckRef, 'deck-r11', 'Deck 14', {
        direction: 'down',
        gap: 0.5,
        tilt: 0,
        solo: 'on',
        twoSided: 'off',
        distance: 1090,
        planeSize: 500
    }, E86),
    variant(deckRef, 'deck-r12', 'Deck 15', {
        direction: 'right',
        flipAxis: 'horizontal',
        gap: 0.5,
        tilt: 0,
        solo: 'on',
        twoSided: 'off',
        distance: 1090,
        planeSize: 500
    }, E86)
];

Object.assign(exports,{deckRefVariants});
},
"templates/flipgrid":(require,exports)=>{
const { TAU, clamp, loopCycles, staggered }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const flipgrid = {
    meta: {
        id: 'ripple-01',
        name: 'Ripple 01',
        group: 'Ripple',
        isNew: true,
        defaultEasing: {
            id: 'smooth'
        },
        repeatAssets: true
    },
    controls: [
        {
            key: 'axis',
            label: 'Flip Axis',
            type: 'pills',
            options: [
                'y',
                'x'
            ],
            default: 'y'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 60,
            step: 1,
            default: 12
        },
        {
            key: 'cols',
            label: 'Columns',
            type: 'slider',
            min: 1,
            max: 10,
            step: 1,
            default: 4
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 40,
            max: 400,
            step: 1,
            default: 170
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 8
        },
        {
            key: 'gapX',
            label: 'Gap X',
            type: 'slider',
            min: 0,
            max: 400,
            step: 1,
            default: 190
        },
        {
            key: 'gapY',
            label: 'Gap Y',
            type: 'slider',
            min: 0,
            max: 400,
            step: 1,
            default: 210
        },
        {
            key: 'stagger',
            label: 'Stagger',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.05,
            default: 0.5
        },
        {
            key: 'order',
            label: 'Order',
            type: 'pills',
            options: [
                'index',
                'row',
                'col',
                'diagonal'
            ],
            default: 'diagonal'
        },
        {
            key: 'edgeFade',
            label: 'Edge Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 70
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 45
        },
        {
            key: 'lift',
            label: 'Lift',
            type: 'slider',
            min: 0,
            max: 40,
            step: 1,
            default: 10
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.1,
            default: 0.4
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const cols = Math.max(1, Math.round(v.cols));
        const rows = Math.max(1, Math.ceil(count / cols));
        const col = index % cols;
        const row = Math.floor(index / cols);
        const sizeFactor = v.cardSize / BASE;
        const x = (col - (cols - 1) / 2) * v.gapX * sizeFactor + v.offset.x;
        const y = (row - (rows - 1) / 2) * v.gapY * sizeFactor + v.offset.y;
        const t = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, 1));
        const span = v.order === 'row' ? row / Math.max(1, rows - 1) : v.order === 'col' ? col / Math.max(1, cols - 1) : v.order === 'diagonal' ? (col + row) / Math.max(1, cols - 1 + (rows - 1)) : index / Math.max(1, count - 1);
        const local = staggered(t, span * Math.max(1, count - 1), Math.max(2, count), v.stagger);
        const turn = Math.cos(local * TAU);
        const edge = 1 - Math.abs(turn);
        const alpha = clamp(1 - v.edgeFade / 100 * edge, 0, 1);
        const scale = sizeFactor * (1 + v.lift / 100 * edge);
        const flipY = v.axis === 'y';
        const shear = Math.sin(local * TAU) * (v.perspective / 100) * 0.45;
        return {
            x,
            y,
            scale,
            rotation: 0,
            alpha,
            scaleX: flipY ? turn : 1,
            scaleY: flipY ? 1 : turn,
            skewY: flipY ? shear : 0,
            skewX: flipY ? 0 : shear,
            depth: edge
        };
    }
};
const rippleVariants = [
    flipgrid,
    variant(flipgrid, 'ripple-02', 'Ripple 02', {
        axis: 'x',
        cols: 6,
        count: 24,
        cardSize: 120,
        gapX: 135,
        gapY: 150,
        order: 'row',
        stagger: 0.9,
        edgeFade: 85,
        speed: 0.3
    }),
    variant(flipgrid, 'ripple-03', 'Ripple 03', {
        cols: 2,
        count: 4,
        cardSize: 300,
        gapX: 330,
        gapY: 360,
        order: 'index',
        stagger: 0.25,
        lift: 22,
        speed: 0.6
    })
];

Object.assign(exports,{rippleVariants});
},
"templates/flip":(require,exports)=>{
const { clamp, loopCycles }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
const FOLD_CAMERA = 2.21;
const flip = {
    meta: {
        id: 'flip-01',
        name: 'Flip 01',
        group: 'Flip',
        isNew: true,
        defaultEasing: {
            id: 'ease'
        },
        repeatAssets: true,
        cardAspect: 3 / 4
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'up',
                'down',
                'left',
                'right'
            ],
            default: 'up'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 2,
            max: 20,
            step: 1,
            default: 6
        },
        {
            key: 'visible',
            label: 'Visible',
            type: 'slider',
            min: 2,
            max: 6,
            step: 1,
            default: 3,
            description: 'How many cards the window holds. One card always waits outside it.'
        },
        {
            key: 'cardSize',
            label: 'Plane Size',
            type: 'slider',
            min: 50,
            max: 900,
            step: 1,
            default: 338,
            description: 'The card measured along the direction it travels.'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 18
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'stepTime',
            label: 'Step Time',
            type: 'slider',
            min: 0.3,
            max: 6,
            step: 0.1,
            default: 2,
            unit: 's',
            precision: 1,
            description: 'Seconds the strip takes to advance one card.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const n = Math.max(2, Math.round(count));
        const vis = clamp(Math.round(v.visible), 1, n - 1);
        const vertical = v.direction === 'up' || v.direction === 'down';
        const dir = v.direction === 'up' || v.direction === 'left' ? 1 : -1;
        const aspect = Math.max(0.05, ctx.cardAspect ?? 3 / 4);
        const scale = vertical ? v.cardSize * Math.max(1, aspect) / BASE : v.cardSize / (BASE * Math.min(1, aspect));
        const pitch = v.cardSize + v.gap;
        const stepsPerSec = 1 / Math.max(0.05, v.stepTime);
        const phase = ctx.easedPhase(frame / ctx.totalFrames * loopCycles(stepsPerSec, ctx.duration, n));
        const c = ((index - phase + 1) % n + n) % n - 1;
        const leaving = c < 0;
        const arriving = c > vis - 1;
        if (leaving ? c <= -0.5 : arriving && c >= vis - 0.5) {
            return {
                x: v.offset.x,
                y: v.offset.y,
                scale: 0,
                rotation: 0,
                alpha: 0,
                depth: -1
            };
        }
        let turn = 0;
        let hinge = 0;
        if (leaving) {
            turn = -c * 2;
            hinge = 1;
        } else if (arriving) {
            turn = (c - (vis - 1)) * 2;
            hinge = -1;
        }
        const theta = clamp(turn, 0, 1) * 90 * DEG;
        const fold = Math.cos(theta) * FOLD_CAMERA / (FOLD_CAMERA + Math.sin(theta));
        const along = dir * ((c - (vis - 1) / 2) * pitch + hinge * (v.cardSize / 2) * (1 - fold));
        const hingeAtHigh = dir * hinge > 0;
        const taper = theta > 1e-4 ? {
            edge: vertical ? hingeAtHigh ? 'top' : 'bottom' : hingeAtHigh ? 'left' : 'right',
            ratio: FOLD_CAMERA / (FOLD_CAMERA + Math.sin(theta))
        } : undefined;
        return {
            x: (vertical ? 0 : along) + v.offset.x,
            y: (vertical ? along : 0) + v.offset.y,
            scale,
            rotation: 0,
            alpha: 1,
            scaleX: vertical ? 1 : fold,
            scaleY: vertical ? fold : 1,
            ...taper ? {
                taper
            } : {},
            depth: vis - c
        };
    }
};
const flipVariants = [
    flip,
    variant(flip, 'flip-02', 'Flip 02', {
        visible: 4,
        cardSize: 330,
        gap: 0
    }),
    variant(flip, 'flip-03', 'Flip 03', {
        visible: 2,
        cardSize: 503,
        gap: 15
    }),
    variant(flip, 'flip-04', 'Flip 04', {
        direction: 'right',
        cardSize: 338,
        gap: 18
    }),
    variant(flip, 'flip-05', 'Flip 05', {
        direction: 'down',
        cardSize: 390,
        gap: 0,
        cornerRadius: 29
    }),
    variant(flip, 'flip-06', 'Flip 06', {
        visible: 2,
        direction: 'right',
        cardSize: 353,
        gap: 15
    })
];

Object.assign(exports,{flipVariants});
},
"templates/magazine":(require,exports)=>{
const { clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
const REF_W = 1080;
const SHEET_Z = 0.5;
const LIGHT = [
    0.25 / 1.0,
    -0.4 / 1.0,
    0.88 / 1.0
];
function schedule(v, n, clip) {
    const cover = v.style !== 'spread';
    const full = v.style === 'full';
    const pause = cover ? clamp(v.coverPause, 0, clip * 0.9) : 0;
    const span = Math.max(0.5, clip - pause);
    const sheets = full ? n : cover ? Math.max(0, n - 1) : Math.max(0, n - 2);
    const rest = full ? Math.min(0.5, span * 0.07) : cover ? Math.min(1, span * 0.15) : 0;
    if (full) {
        const closeStagger = 0.14;
        const others = Math.max(0, sheets - 1);
        const flip = Math.max(0.1, Math.min(v.flipDuration, (span - rest - others * closeStagger) / 2));
        const openEnd = Math.max(flip, span - rest - (others * closeStagger + flip));
        return {
            flip,
            stagger: others > 0 ? (openEnd - flip) / others : 0,
            closeStagger,
            closeAt: openEnd + rest,
            sheets
        };
    }
    const usable = span - rest;
    const wanted = (Math.max(0, sheets - 1) * v.stagger + v.flipDuration) * 2;
    const squeeze = wanted > usable * 0.95 ? usable * 0.95 / wanted : 1;
    const flip = v.flipDuration * squeeze;
    const stagger = v.stagger * squeeze;
    const openEnd = Math.max(0, sheets - 1) * stagger + flip;
    const dwell = Math.max(0.05 * span, span - openEnd * 2);
    return {
        flip,
        stagger,
        closeStagger: cover ? 0.14 : stagger,
        closeAt: cover ? openEnd + rest : openEnd + dwell * 0.4,
        sheets
    };
}
function sheetTurn(i, n, t, s, v, ease) {
    const cover = v.style !== 'spread';
    const full = v.style === 'full';
    let slot;
    if (cover) {
        if (!full && i === n - 1) return 0;
        slot = i;
    } else {
        if (i === 0) return 180;
        if (i === n - 1) return 0;
        slot = i - 1;
    }
    const openAt = slot * s.stagger;
    const openEnd = openAt + s.flip;
    const shutAt = s.closeAt + (s.sheets - 1 - slot) * s.closeStagger;
    const shutEnd = shutAt + s.flip;
    if (t < openAt) return 0;
    if (t < openEnd) return ease(clamp((t - openAt) / Math.max(1e-4, s.flip), 0, 1)) * 180;
    if (t < shutAt) return 180;
    if (t < shutEnd) return 180 - ease(clamp((t - shutAt) / Math.max(1e-4, s.flip), 0, 1)) * 180;
    return 0;
}
function sheetStack(i, n, turn, cover) {
    const lift = Math.sin(turn * DEG) * (n + 2) * SHEET_Z;
    if (cover) {
        if (i === n - 1) return -(n - 1) * SHEET_Z;
        return turn >= 90 ? -(n - 1 - i) * SHEET_Z + lift : -i * SHEET_Z + lift;
    }
    if (i === 0 || i === n - 1) return -(n - 1) * SHEET_Z;
    return turn >= 90 ? -(n - 1 - i) * SHEET_Z + lift : -(i - 1) * SHEET_Z + lift;
}
const magazine = {
    meta: {
        id: 'magazine-01',
        name: 'Magazine 01',
        group: 'Magazine',
        engine: 'webgl',
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.333,
                0,
                0.571,
                1
            ]
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'style',
            label: 'Arrangement',
            type: 'pills',
            options: [
                'spread',
                'cover',
                'full'
            ],
            default: 'spread',
            section: 'Layout',
            description: 'spread opens mid-book; cover starts shut; full turns the covers too.'
        },
        {
            key: 'count',
            label: 'Sheets',
            type: 'slider',
            min: 3,
            max: 20,
            step: 1,
            default: 6,
            section: 'Layout'
        },
        {
            key: 'pageSize',
            label: 'Page Size',
            type: 'slider',
            min: 10,
            max: 200,
            step: 1,
            default: 90,
            unit: '%',
            section: 'Layout',
            description: 'Sheet height as a share of the frame.'
        },
        {
            key: 'curveAmount',
            label: 'Turn Curve',
            type: 'slider',
            min: 0,
            max: 30,
            step: 1,
            default: 15,
            unit: '%',
            section: 'Layout',
            description: 'How far a sheet bows while it is turning.'
        },
        {
            key: 'restCurve',
            label: 'Rest Curve',
            type: 'slider',
            min: 0,
            max: 15,
            step: 1,
            default: 4,
            unit: '%',
            section: 'Layout',
            description: 'The bow a sheet keeps when it is lying flat.'
        },
        {
            key: 'flipDuration',
            label: 'Turn Time',
            type: 'slider',
            min: 0.3,
            max: 8,
            step: 0.1,
            default: 2,
            unit: 's',
            precision: 1,
            section: 'Motion',
            description: 'Seconds one sheet takes to go over.'
        },
        {
            key: 'stagger',
            label: 'Stagger',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.02,
            default: 0.72,
            unit: 's',
            precision: 2,
            section: 'Motion',
            description: 'Gap between one sheet starting and the next.'
        },
        {
            key: 'coverPause',
            label: 'Cover Pause',
            type: 'slider',
            min: 0,
            max: 15,
            step: 0.1,
            default: 0.5,
            unit: 's',
            precision: 1,
            section: 'Motion',
            visibleWhen: {
                key: 'style',
                not: 'spread'
            },
            description: 'Beat the shut book holds before it opens.'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 10,
            max: 300,
            step: 5,
            default: 70,
            section: 'Depth',
            description: 'Lens: lower is wider and bends the turn harder.'
        },
        {
            key: 'distance',
            label: 'Distance',
            type: 'slider',
            min: -3000,
            max: 3000,
            step: 50,
            default: 2000,
            section: 'Depth',
            description: 'Dolly the book away from the lens.'
        },
        {
            key: 'lightIntensity',
            label: 'Light',
            type: 'slider',
            min: 0,
            max: 200,
            step: 5,
            default: 100,
            unit: '%',
            section: 'Finish'
        },
        {
            key: 'lightAmbient',
            label: 'Ambient',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 51,
            unit: '%',
            section: 'Finish',
            description: 'Floor under the shading, so a sheet edge-on never goes black.'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        }
    ],
    layerCount: (v)=>2 * clamp(Math.round(v.count ?? 6), 3, 20),
    transform: (frame, index, count, v, ctx)=>{
        const p = pose(frame, index, v, ctx);
        return {
            x: p.x * p.project,
            y: p.y * p.project,
            scale: p.scale * p.project,
            rotation: 0,
            alpha: p.alpha,
            scaleX: Math.abs(Math.cos(p.turn * DEG)),
            dim: p.dim,
            depth: p.depth
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const p = pose(frame, index, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: p.z,
            rotationY: p.rotY,
            bend: p.bend,
            dim: p.dim,
            scale: p.scale,
            alpha: p.alpha
        };
    },
    camera: (v, ctx)=>{
        const k = ctx.width / REF_W;
        const lens = Math.max(1e-3, 1e5 / Math.max(10, v.perspective) * k);
        const dolly = Math.max(lens * 0.05, lens + v.distance * k);
        return {
            fov: 2 * Math.atan(ctx.height / 2 / lens) / DEG,
            distance: dolly / lens
        };
    }
};
function pose(frame, index, v, ctx) {
    const n = clamp(Math.round(v.count), 3, 20);
    const sheet = Math.floor(index / 2);
    const isBack = index % 2 === 1;
    const cover = v.style !== 'spread';
    const full = v.style === 'full';
    const gone = (turn)=>({
            x: 0,
            y: 0,
            z: 0,
            rotY: 0,
            bend: 0,
            dim: 0,
            scale: 0,
            project: 1,
            alpha: 0,
            depth: -1,
            turn
        });
    if (sheet >= n) return gone(0);
    const clip = Math.max(0.5, ctx.duration);
    const s = schedule(v, n, clip);
    const pause = cover ? clamp(v.coverPause, 0, clip * 0.9) : 0;
    const t = Math.max(0, frame / ctx.totalFrames % 1 * clip - pause);
    const turn = sheetTurn(sheet, n, t, s, v, ctx.ease);
    const cos = Math.cos(turn * DEG);
    const facingFront = cos >= 0;
    if (facingFront === isBack) return gone(turn);
    if (Math.abs(cos) < (cover ? 0.004 : 0.02)) return gone(turn);
    const aspect = Math.max(0.05, ctx.cardAspect ?? 3 / 4);
    const pageH = ctx.height * Math.max(0.01, v.pageSize / 100);
    const pageW = pageH * aspect;
    const k = ctx.width / REF_W;
    const openness = cover ? Math.min(1, sheetTurn(0, n, t, s, v, ctx.ease) / 20) : 1;
    const sag = (v.restCurve / 100 * openness + v.curveAmount / 100 * Math.sin(turn * DEG)) * cos;
    const lens = Math.max(1e-3, 1e5 / Math.max(10, v.perspective) * k);
    const dolly = Math.max(lens * 0.05, lens + v.distance * k);
    let spine = 0;
    if (cover) {
        const shrink = dolly > 1 ? Math.min(1.2, lens / dolly) : 1;
        const first = sheetTurn(0, n, t, s, v, ctx.ease);
        const last = full ? sheetTurn(n - 1, n, t, s, v, ctx.ease) : 0;
        const openFrac = full ? Math.max(0, Math.cos(first * DEG)) + Math.min(0, Math.cos(last * DEG)) : 1 - Math.min(1, first / 90);
        spine = -(pageW * shrink / 2) * openFrac;
    }
    const sin = Math.sin(turn * DEG);
    const stackZ = sheetStack(sheet, n, turn, cover) * k;
    const cx = spine + cos * pageW / 2;
    const cz = sin * pageW / 2 + stackZ;
    const nx = -sin, nz = cos;
    const ndotl = Math.max(0, nx * LIGHT[0] + nz * LIGHT[2]);
    const ambient = clamp(v.lightAmbient / 100, 0, 1);
    const shade = Math.min(1, ambient + (1 - ambient) * ndotl * Math.max(0, v.lightIntensity / 100));
    return {
        x: cx + v.offset.x,
        y: v.offset.y,
        z: cz,
        project: lens / Math.max(1, dolly - cz),
        rotY: -turn * DEG + (isBack ? Math.PI : 0),
        bend: clamp(isBack ? -sag : sag, -0.45, 0.45),
        dim: clamp(1 - shade, 0, 1),
        scale: pageH / BASE,
        alpha: 1,
        depth: cz,
        turn
    };
}
const magazineVariants = [
    magazine,
    variant(magazine, 'magazine-02', 'Magazine 02', {
        stagger: 1,
        flipDuration: 4
    }, {
        id: 'custom',
        bezier: [
            0.33,
            0,
            0,
            1
        ]
    }),
    variant(magazine, 'magazine-03', 'Magazine 03', {
        style: 'cover',
        coverPause: 0.5
    }),
    variant(magazine, 'magazine-04', 'Magazine 04', {
        style: 'full',
        coverPause: 0.5
    })
];

Object.assign(exports,{magazineVariants});
},
"templates/magazineSolid":(require,exports)=>{
const { clamp }=require("lib/motion");
const { variant }=require("templates/variant");
const { flatFallback, refCamera, refFocal, refScale, mulQuat, eulerQuat, refSpinRadians, rotateVec }=require("templates/refScene3d");
const BASE = 340;
const DEG = Math.PI / 180;
const HALF_TURN = {
    x: 0,
    y: 1,
    z: 0,
    w: 0
};
function bookPose(frame, index, v, ctx) {
    const k = refScale(ctx.height);
    const dir = v.direction === 'reverse' ? -1 : 1;
    const spin = dir * refSpinRadians('continuous', frame, ctx.totalFrames, ctx.easedPhase, 1, v.cycles, v.cycleDeg);
    const rig = mulQuat(eulerQuat(v.rotationX * DEG, v.rotationY * DEG, v.rotationZ * DEG), eulerQuat(0, spin, 0));
    const isBack = index % 2 === 1;
    const quat = isBack ? mulQuat(rig, HALF_TURN) : rig;
    const facing = rotateVec({
        x: 0,
        y: 0,
        z: 1
    }, quat).z;
    if (facing < 0) return {
        x: 0,
        y: 0,
        z: 0,
        quat,
        scale: 0,
        project: 1,
        alpha: 0,
        dim: 0,
        depth: -1
    };
    const camZ = Math.abs(v.distance);
    const depth = Math.max(1, camZ);
    return {
        x: v.offsetX / 100 * ctx.width,
        y: v.offsetY / 100 * ctx.height,
        z: 0,
        quat,
        scale: v.planeSize * k / BASE,
        project: refFocal('ring3d', v.perspective, ctx.height) / depth,
        alpha: 1,
        dim: 0,
        depth: 0
    };
}
const magazineSolid = {
    meta: {
        id: 'magazine-05',
        name: 'Magazine 05',
        group: 'Magazine',
        engine: 'webgl',
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.86,
                0.14,
                0.14,
                0.86
            ]
        },
        cardAspect: 3 / 4,
        repeatAssets: true
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'pills',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'planeSize',
            label: 'Height',
            type: 'slider',
            min: 200,
            max: 3000,
            step: 10,
            default: 1450,
            section: 'Layout'
        },
        {
            key: 'thickness',
            label: 'Thickness',
            type: 'slider',
            min: 0.5,
            max: 30,
            step: 0.5,
            default: 5,
            unit: '%',
            precision: 1,
            section: 'Layout',
            description: 'Spine depth as a share of the height.'
        },
        {
            key: 'rotationX',
            label: 'Pitch',
            type: 'slider',
            min: -90,
            max: 90,
            step: 1,
            default: 0,
            unit: '°',
            section: 'Layout'
        },
        {
            key: 'rotationY',
            label: 'Yaw',
            type: 'slider',
            min: -90,
            max: 90,
            step: 1,
            default: 0,
            unit: '°',
            section: 'Layout'
        },
        {
            key: 'rotationZ',
            label: 'Roll',
            type: 'slider',
            min: -90,
            max: 90,
            step: 1,
            default: 0,
            unit: '°',
            section: 'Layout'
        },
        {
            key: 'cycles',
            label: 'Cycles',
            type: 'slider',
            min: 0.25,
            max: 8,
            step: 0.25,
            default: 2,
            section: 'Motion'
        },
        {
            key: 'cycleDeg',
            label: 'Cycle Turn',
            type: 'slider',
            min: 15,
            max: 360,
            step: 15,
            default: 180,
            unit: '°',
            section: 'Motion'
        },
        {
            key: 'distance',
            label: 'Distance',
            type: 'slider',
            min: 200,
            max: 6000,
            step: 10,
            default: 2200,
            section: 'Depth'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 10,
            max: 300,
            step: 5,
            default: 100,
            section: 'Depth'
        },
        {
            key: 'lightIntensity',
            label: 'Light',
            type: 'slider',
            min: 0,
            max: 200,
            step: 5,
            default: 125,
            unit: '%',
            section: 'Finish'
        },
        {
            key: 'shadow',
            label: 'Shadow',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 35,
            unit: '%',
            section: 'Finish'
        },
        {
            key: 'offsetX',
            label: 'Shift X',
            type: 'slider',
            min: -50,
            max: 50,
            step: 0.5,
            default: 0,
            unit: '%',
            precision: 1,
            section: 'Layout'
        },
        {
            key: 'offsetY',
            label: 'Shift Y',
            type: 'slider',
            min: -50,
            max: 50,
            step: 0.5,
            default: 0,
            unit: '%',
            precision: 1,
            section: 'Layout'
        }
    ],
    layerCount: ()=>2,
    transform: (frame, index, count, v, ctx)=>flatFallback(bookPose(frame, index, v, ctx), ctx, BASE),
    transform3d: (frame, index, count, v, ctx)=>{
        const p = bookPose(frame, index, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: p.z,
            quaternion: p.quat,
            thickness: BASE * clamp(v.thickness, 0.5, 30) / 100,
            materialExposure: Math.max(0, v.lightIntensity / 100),
            shadowStrength: clamp(v.shadow / 100, 0, 1),
            scale: p.scale,
            alpha: 1
        };
    },
    camera: (v, ctx)=>refCamera('ring3d', v.perspective, v.distance, ctx.height, v.planeSize)
};
const E86 = {
    id: 'custom',
    bezier: [
        0.86,
        0.14,
        0.14,
        0.86
    ]
};
const LIN = {
    id: 'linear'
};
const magazineSolidVariants = [
    magazineSolid,
    variant(magazineSolid, 'magazine-06', 'Magazine 06', {
        cycles: 1,
        cycleDeg: 360,
        direction: 'reverse'
    }, LIN),
    variant(magazineSolid, 'magazine-07', 'Magazine 07', {
        cycles: 1,
        cycleDeg: 360,
        lightIntensity: 100
    }, E86),
    variant(magazineSolid, 'magazine-08', 'Magazine 08', {
        cycles: 1,
        cycleDeg: 360,
        direction: 'reverse',
        rotationX: -17,
        rotationY: -27,
        rotationZ: -11,
        lightIntensity: 120
    }, LIN),
    variant(magazineSolid, 'magazine-09', 'Magazine 09', {
        rotationX: -18,
        rotationY: -48,
        rotationZ: 1,
        lightIntensity: 100
    }, E86)
];

Object.assign(exports,{magazineSolidVariants});
},
"templates/box":(require,exports)=>{
const { TAU, clamp, loopCycles, smooth, stepHold }=require("lib/motion");
const { variant }=require("templates/variant");
const BASE = 340;
const CORNER_BLEED = 0.997;
const BOX_ASPECT = 350 / 250;
const mod = (a, n)=>(a % n + n) % n;
function prismGeo(count, v) {
    const faces = clamp(Math.round(v.faces ?? 4), 3, 12);
    const images = Math.max(faces, Math.round(count));
    return {
        faces,
        images
    };
}
function carouselFace(index, travel, geo) {
    const step = Math.floor(travel);
    const progress = travel - step;
    let relative = mod(index - mod(step, geo.images), geo.images);
    if (relative > geo.images / 2) relative -= geo.images;
    const low = -Math.floor((geo.faces - 1) / 2);
    const high = Math.ceil((geo.faces - 1) / 2);
    return {
        theta: (relative - progress) * TAU / geo.faces,
        active: relative >= low && relative <= high
    };
}
const box = {
    meta: {
        id: 'box-01',
        name: 'Box 01',
        group: 'Box',
        isNew: true,
        cardAspect: BOX_ASPECT,
        engine: 'webgl',
        catalog3d: true,
        defaultEasing: {
            id: 'cubicOut'
        }
    },
    controls: [
        {
            key: 'axis',
            label: 'Spin Axis',
            type: 'pills',
            options: [
                'vertical',
                'horizontal'
            ],
            default: 'vertical'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'count',
            label: 'Images',
            type: 'slider',
            min: 4,
            max: 24,
            step: 1,
            default: 7
        },
        {
            key: 'faces',
            label: 'Faces',
            type: 'slider',
            min: 3,
            max: 12,
            step: 1,
            default: 4
        },
        {
            key: 'cardSize',
            label: 'Card Size',
            type: 'slider',
            min: 80,
            max: 600,
            step: 1,
            default: 350
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0
        },
        {
            key: 'girth',
            label: 'Girth',
            type: 'slider',
            min: 0.5,
            max: 2,
            step: 0.05,
            default: 1
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 200,
            max: 2400,
            step: 10,
            default: 600
        },
        {
            key: 'shade',
            label: 'Edge Shade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 12
        },
        {
            key: 'hold',
            label: 'Hold',
            type: 'slider',
            min: 0,
            max: 85,
            step: 1,
            default: 42
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: -45,
            max: 45,
            step: 1,
            default: 0
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            }
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 3,
            step: 0.1,
            default: 0.8
        }
    ],
    camera: (v, ctx)=>{
        const p = clamp(Number(v.perspective) || 600, 200, 2400);
        return {
            position: {
                x: 0,
                y: 0,
                z: p
            },
            target: {
                x: 0,
                y: 0,
                z: 0
            },
            fov: 2 * Math.atan(ctx.height / 2 / p) * 180 / Math.PI
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const vertical = v.axis === 'vertical';
        const dir = v.direction === 'reverse' ? -1 : 1;
        const geo = prismGeo(count, v);
        const rawSteps = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, geo.images);
        const travel = stepHold(rawSteps, v.hold / 100, ctx.ease) * dir;
        const face = carouselFace(index, travel, geo);
        const theta = face.theta;
        const aspect = Math.max(0.05, ctx.cardAspect ?? BOX_ASPECT);
        const cardWidth = v.cardSize * Math.min(1, aspect);
        const cardHeight = v.cardSize * Math.min(1, 1 / aspect);
        const crossSize = vertical ? cardWidth : cardHeight;
        const apothem = crossSize / (2 * Math.tan(Math.PI / geo.faces)) * v.girth * CORNER_BLEED;
        let px, py, pz;
        let rotX = 0, rotY = 0;
        if (vertical) {
            px = Math.sin(theta) * apothem;
            py = 0;
            pz = Math.cos(theta) * apothem;
            rotY = theta;
        } else {
            px = 0;
            py = Math.sin(theta) * apothem;
            pz = Math.cos(theta) * apothem;
            rotX = -theta;
        }
        const roll = v.tilt * Math.PI / 180;
        if (roll !== 0) {
            const c = Math.cos(roll), s = Math.sin(roll);
            const rx = px * c - py * s;
            const ry = px * s + py * c;
            px = rx;
            py = ry;
        }
        const facing = smooth(clamp(Math.cos(theta) / 0.12, 0, 1));
        const shaded = 1 - v.shade / 100 * (1 - Math.max(0, Math.cos(theta)));
        const mine = face.active ? 1 : 0;
        return {
            x: px + v.offset.x,
            y: -py + v.offset.y,
            z: pz - apothem,
            rotationX: rotX,
            rotationY: rotY,
            rotationZ: roll,
            scale: v.cardSize / BASE,
            alpha: clamp(facing * shaded * mine, 0, 1),
            thickness: 0,
            shadowStrength: 0,
            materialExposure: shaded
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const vertical = v.axis === 'vertical';
        const dir = v.direction === 'reverse' ? -1 : 1;
        const geo = prismGeo(count, v);
        const rawSteps = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, geo.images);
        const travel = stepHold(rawSteps, v.hold / 100, ctx.ease) * dir;
        const face = carouselFace(index, travel, geo);
        const theta = face.theta;
        const cosT = Math.cos(theta);
        const aspect = Math.max(0.05, ctx.cardAspect ?? BOX_ASPECT);
        const cardWidth = v.cardSize * Math.min(1, aspect);
        const cardHeight = v.cardSize * Math.min(1, 1 / aspect);
        const crossSize = vertical ? cardWidth : cardHeight;
        const apothem = crossSize / (2 * Math.tan(Math.PI / geo.faces)) * v.girth * CORNER_BLEED;
        const along = Math.sin(theta) * apothem;
        const facing = smooth(clamp(cosT / 0.12, 0, 1));
        const shaded = 1 - v.shade / 100 * (1 - Math.max(0, cosT));
        const squash = Math.abs(cosT);
        const mine = face.active ? 1 : 0;
        return {
            x: (vertical ? along : 0) + v.offset.x,
            y: (vertical ? 0 : along) + v.offset.y,
            scale: v.cardSize / BASE,
            rotation: v.tilt * Math.PI / 180,
            alpha: clamp(facing * shaded * mine, 0, 1),
            scaleX: vertical ? squash : 1,
            scaleY: vertical ? 1 : squash,
            depth: cosT * apothem
        };
    }
};
const boxVariants = [
    box,
    variant(box, 'box-02', 'Box Tumble', {
        axis: 'horizontal',
        count: 4,
        faces: 4,
        cardSize: 300,
        perspective: 520,
        shade: 50,
        speed: 0.3
    }),
    variant(box, 'box-03', 'Box Drum', {
        count: 8,
        faces: 8,
        cardSize: 200,
        girth: 1.1,
        perspective: 480,
        shade: 45,
        tilt: -10,
        speed: 0.45
    })
];

Object.assign(exports,{boxVariants});
},
"templates/surface":(require,exports)=>{
const { clamp, frac, loopCycles, smooth }=require("lib/motion");
const { backfaceFade, tiltNormalCanvas, tiltPointCanvas, wrapEnvelope }=require("lib/tilt3d");
const BASE = 340;
const GROUP = '3D & Perspective';
function laneCardSize(mode, lanes, padding, ctx) {
    const stage = Math.min(ctx.width, ctx.height);
    const usable = stage * (1 - clamp(padding, 0, 20) / 50);
    if (mode === 'wall') return usable * (1.08 / Math.max(2, lanes));
    const density = 1.08 - Math.max(0, 5 - lanes) * 0.15;
    return usable * (density / Math.max(2, lanes));
}
function surfaceTemplate(id, name, mode, lanesDefault, countDefault) {
    const horizontal = mode === 'wall';
    const controls = [
        {
            key: 'mode',
            label: 'Mode',
            type: 'pills',
            options: [
                'wall',
                'cascade',
                'totem'
            ],
            default: mode,
            section: 'Layout',
            advanced: true
        },
        {
            key: 'count',
            label: 'Card Count',
            type: 'slider',
            min: 8,
            max: 80,
            step: 1,
            default: countDefault,
            section: 'Layout',
            advanced: true
        },
        {
            key: 'lanes',
            label: horizontal ? 'Rows' : 'Columns',
            type: 'slider',
            min: 2,
            max: 5,
            step: 1,
            default: lanesDefault,
            section: 'Layout'
        },
        {
            key: 'tilt',
            label: 'Tilt',
            type: 'slider',
            min: -45,
            max: 45,
            step: 1,
            default: 0,
            section: 'Depth',
            unit: '°'
        },
        {
            key: 'padding',
            label: 'Padding',
            type: 'slider',
            min: 0,
            max: 20,
            step: 0.5,
            default: 13,
            section: 'Layout',
            unit: '%',
            precision: 1
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 12,
            step: 0.5,
            default: 0.5,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        {
            key: 'curvature',
            label: 'Curvature',
            type: 'slider',
            min: -150,
            max: 150,
            step: 5,
            default: -100,
            section: 'Depth',
            unit: '%',
            description: 'Concave at negative values, convex at positive values.'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0.5,
            max: 20,
            step: 0.25,
            default: mode === 'totem' ? 4.5 : 5,
            section: 'Layout',
            unit: '%',
            precision: 2
        },
        {
            key: 'edgeFade',
            label: 'Edge Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 5,
            default: 0,
            section: 'Finish',
            unit: '%'
        }
    ];
    if (mode !== 'totem') {
        controls.push({
            key: 'motion',
            label: 'Motion',
            type: 'pills',
            options: [
                'continuous',
                'waypoints',
                'waypoints-no-zoom'
            ],
            default: 'continuous',
            section: 'Motion'
        });
    }
    controls.push({
        key: 'direction',
        label: 'Direction',
        type: 'pills',
        options: horizontal ? [
            'left',
            'right',
            'alternate'
        ] : [
            'up',
            'down',
            'alternate'
        ],
        default: horizontal ? 'left' : 'up',
        section: 'Motion'
    }, {
        key: 'perspective',
        label: 'Perspective',
        type: 'slider',
        min: 0,
        max: 100,
        step: 1,
        default: 48,
        section: 'Depth',
        unit: '%',
        advanced: true
    }, {
        key: 'camDistance',
        label: 'Camera Distance',
        type: 'slider',
        min: 0.5,
        max: 2.5,
        step: 0.05,
        default: 1,
        section: 'Depth',
        unit: '×',
        precision: 2,
        advanced: true,
        description: 'Moves the camera itself closer or further, at the same Perspective.'
    }, {
        key: 'backFade',
        label: 'Back Fade',
        type: 'slider',
        min: 0,
        max: 100,
        step: 5,
        default: 55,
        section: 'Finish',
        unit: '%',
        advanced: true
    }, {
        key: 'speed',
        label: 'Speed',
        type: 'slider',
        min: 0,
        max: 2,
        step: 0.1,
        default: 0.35,
        section: 'Motion',
        unit: '×',
        precision: 1,
        advanced: true
    }, {
        key: 'offset',
        label: 'Offset',
        type: 'xypad',
        default: {
            x: 0,
            y: 0
        },
        section: 'Layout',
        advanced: true
    });
    const geometry = (frame, index, count, v, ctx)=>{
        const lanes = Math.max(2, Math.round(v.lanes));
        const cardAspect = Math.max(0.2, ctx.cardAspect ?? 16 / 9);
        const cardPx = laneCardSize(mode, lanes, v.padding, ctx);
        const cardW = cardPx * Math.min(1, cardAspect);
        const cardH = cardPx * Math.min(1, 1 / cardAspect);
        const gap = 1 + v.gap / 100;
        const stepX = cardW * gap;
        const stepY = cardH * gap;
        const phaseRaw = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, Math.max(1, Math.ceil(count / lanes)));
        const phase = v.motion === 'continuous' || mode === 'totem' ? phaseRaw : ctx.easedPhase(phaseRaw);
        const offset = v.offset ?? {
            x: 0,
            y: 0
        };
        let x = 0;
        let y = 0;
        let centred = 0;
        let seam = 1;
        if (horizontal) {
            const row = index % lanes;
            const columns = Math.max(1, Math.ceil(count / lanes));
            const col = Math.floor(index / lanes);
            const rowDir = v.direction === 'alternate' && row % 2 ? -1 : 1;
            const dir = v.direction === 'right' ? -1 : 1;
            const u = frac(col / columns - phase / columns * dir * rowDir);
            centred = u * 2 - 1;
            y = (row - (lanes - 1) / 2) * stepY;
            seam = wrapEnvelope(u, 0.055);
        } else {
            const col = index % lanes;
            const rows = Math.max(1, Math.ceil(count / lanes));
            const row = Math.floor(index / lanes);
            centred = lanes <= 1 ? 0 : col / (lanes - 1) * 2 - 1;
            const colDir = v.direction === 'alternate' && col % 2 ? -1 : 1;
            const dir = v.direction === 'down' ? -1 : 1;
            const u = frac(row / rows - phase / rows * dir * colDir + (mode === 'cascade' ? col * 0.035 : 0));
            y = (u - 0.5) * Math.max(ctx.height * 1.18, rows * stepY);
            seam = wrapEnvelope(u, 0.07);
        }
        const wallWidth = horizontal ? Math.max(ctx.width * 1.42, Math.ceil(count / lanes) * stepX) : Math.max(ctx.width * 1.15, (lanes - 1) * stepX);
        const bend = clamp(v.curvature / 150, -1, 1) * 1.35;
        const angle = centred * Math.abs(bend);
        const flat = Math.abs(bend) < 0.001;
        const radius = flat ? 1e8 : wallWidth / (2 * Math.abs(bend));
        const sign = Math.sign(bend) || 1;
        x = flat ? centred * wallWidth / 2 : Math.sin(angle) * radius;
        const z = flat ? 0 : (1 - Math.cos(angle)) * radius * sign;
        const normal = tiltNormalCanvas({
            x: -Math.sin(angle) * sign,
            y: 0,
            z: Math.cos(angle)
        }, {
            pitch: v.tilt
        });
        const point = tiltPointCanvas({
            x,
            y,
            z
        }, {
            pitch: v.tilt
        });
        const edge = 1 - v.edgeFade / 100 * smooth(clamp((Math.abs(centred) - 0.55) / 0.45, 0, 1));
        return {
            point: {
                x: point.x + offset.x,
                y: point.y + offset.y,
                z: point.z
            },
            normal,
            angle: angle * sign,
            cardPx,
            alpha: seam * edge * backfaceFade(normal.z, v.backFade)
        };
    };
    return {
        meta: {
            id,
            name,
            group: GROUP,
            isNew: true,
            engine: 'webgl',
            catalog3d: true,
            repeatAssets: true,
            cardAspect: 16 / 9,
            defaultEasing: {
                id: 'linear'
            }
        },
        controls,
        camera: (v)=>({
                fov: 24 + clamp(v.perspective / 100, 0, 1) * 38,
                distance: v.camDistance
            }),
        transform3d: (frame, index, count, v, ctx)=>{
            const g = geometry(frame, index, count, v, ctx);
            return {
                x: g.point.x,
                y: g.point.y,
                z: g.point.z,
                rotationX: -v.tilt * Math.PI / 180,
                rotationY: g.angle,
                rotationZ: 0,
                scale: g.cardPx / BASE,
                alpha: g.alpha
            };
        },
        transform: (frame, index, count, v, ctx)=>{
            const g = geometry(frame, index, count, v, ctx);
            const depthScale = 1 + clamp(g.point.z / 1500, -0.35, 0.35);
            return {
                x: g.point.x,
                y: g.point.y,
                scale: g.cardPx / BASE * depthScale,
                rotation: 0,
                alpha: g.alpha,
                depth: g.point.z
            };
        }
    };
}
const sphereWall = surfaceTemplate('surface-wall-01', 'Sphere Wall', 'wall', 5, 40);
const sphereCascade = surfaceTemplate('surface-cascade-01', 'Sphere Cascade', 'cascade', 5, 40);
const totemWall = surfaceTemplate('surface-totem-01', 'Totem Wall', 'totem', 3, 24);
const surfaceVariants = [
    sphereWall,
    sphereCascade,
    totemWall
];

Object.assign(exports,{sphereWall,sphereCascade,totemWall,surfaceVariants});
},
"templates/premium3d":(require,exports)=>{
const { TAU, clamp, frac, hash2, lerp, loopCycles, smooth }=require("lib/motion");
const { quaternionFromEuler, wrapEnvelope }=require("lib/tilt3d");
const BASE = 340;
const sharedFinish = [
    {
        key: 'thickness',
        label: 'Thickness',
        type: 'slider',
        min: 0,
        max: 24,
        step: 1,
        default: 10,
        section: 'Finish',
        unit: 'px',
        advanced: true
    },
    {
        key: 'shadow',
        label: 'Shadow',
        type: 'toggle',
        options: [
            'on',
            'off'
        ],
        default: 'off',
        section: 'Finish',
        advanced: true
    }
];
const cardTunnel = {
    meta: {
        id: 'tunnel-01',
        name: 'Card Tunnel',
        group: '3D & Perspective',
        isNew: true,
        engine: 'webgl',
        catalog3d: true,
        repeatAssets: true,
        cardAspect: 16 / 9,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'backward'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Card Count',
            type: 'slider',
            min: 8,
            max: 48,
            step: 4,
            default: 24,
            section: 'Layout',
            advanced: true
        },
        {
            key: 'tunnelSize',
            label: 'Tunnel Size',
            type: 'slider',
            min: 60,
            max: 120,
            step: 2,
            default: 90,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'cardLength',
            label: 'Card Length',
            type: 'slider',
            min: 30,
            max: 90,
            step: 5,
            default: 55,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 2,
            max: 20,
            step: 1,
            default: 10,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'depth',
            label: 'Tunnel Depth',
            type: 'slider',
            min: 500,
            max: 2400,
            step: 25,
            default: 1500,
            section: 'Depth',
            unit: 'px',
            advanced: true
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 58,
            section: 'Depth',
            unit: '%',
            advanced: true
        },
        {
            key: 'camDistance',
            label: 'Camera Distance',
            type: 'slider',
            min: 0.5,
            max: 2.5,
            step: 0.05,
            default: 1,
            section: 'Depth',
            unit: '×',
            precision: 2,
            advanced: true,
            description: 'Moves the camera itself closer or further, at the same Perspective.'
        },
        {
            key: 'depthFade',
            label: 'Depth Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 5,
            default: 45,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.35,
            section: 'Motion',
            unit: '×',
            precision: 1,
            advanced: true
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 12,
            step: 0.5,
            default: 1.5,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        ...sharedFinish
    ],
    camera: (v)=>({
            fov: 34 + clamp(v.perspective / 100, 0, 1) * 38,
            near: 1,
            far: 6000,
            distance: v.camDistance
        }),
    transform3d: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'backward' ? -1 : 1;
        const laneCount = Math.max(1, Math.ceil(count / 4));
        const lane = Math.floor(index / 4);
        const phase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, laneCount) * dir;
        const u = frac(lane / laneCount - phase / laneCount);
        const side = index % 4;
        const half = Math.min(ctx.width, ctx.height) * (v.tunnelSize / 100) * 0.42;
        const z = lerp(-v.depth * 0.62, v.depth * 0.42, u);
        const edge = wrapEnvelope(u, 0.08);
        const farFade = 1 - v.depthFade / 100 * smooth(clamp((0.28 - u) / 0.28, 0, 1));
        const cardPx = Math.min(ctx.width, ctx.height) * (v.cardLength / 100) * (1 - v.gap / 120);
        let x = 0, y = 0, rx = 0, ry = 0;
        if (side === 0) {
            x = -half;
            ry = Math.PI / 2;
        }
        if (side === 1) {
            x = half;
            ry = -Math.PI / 2;
        }
        if (side === 2) {
            y = -half;
            rx = Math.PI / 2;
        }
        if (side === 3) {
            y = half;
            rx = -Math.PI / 2;
        }
        const speedZ = -(loopCycles(v.speed, ctx.duration, laneCount) / laneCount) * v.depth / Math.max(0.001, ctx.duration) * dir;
        return {
            x,
            y,
            z,
            quaternion: quaternionFromEuler(rx, ry, 0),
            scale: cardPx / BASE,
            alpha: edge * farFade,
            thickness: v.thickness,
            shadowStrength: v.shadow === 'on' ? 1 : 0,
            materialExposure: 0.62 + u * 0.48,
            velocity: {
                x: 0,
                y: 0,
                z: speedZ
            }
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'backward' ? -1 : 1;
        const laneCount = Math.max(1, Math.ceil(count / 4));
        const lane = Math.floor(index / 4);
        const phase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, laneCount) * dir;
        const u = frac(lane / laneCount - phase / laneCount);
        const side = index % 4;
        const half = Math.min(ctx.width, ctx.height) * (v.tunnelSize / 100) * 0.32;
        const zN = smooth(u);
        return {
            x: side === 0 ? -half : side === 1 ? half : 0,
            y: side === 2 ? -half : side === 3 ? half : 0,
            scale: Math.min(ctx.width, ctx.height) * v.cardLength / 100 / BASE * lerp(0.2, 1, zN),
            rotation: side < 2 ? Math.PI / 2 : 0,
            alpha: wrapEnvelope(u, 0.08),
            depth: u
        };
    }
};
const depthStackScroll = {
    meta: {
        id: 'depth-stack-01',
        name: 'Depth Stack Scroll',
        group: '3D & Perspective',
        isNew: true,
        engine: 'webgl',
        catalog3d: true,
        repeatAssets: true,
        cardAspect: 16 / 9,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'layout',
            label: 'Layout',
            type: 'pills',
            options: [
                'fan',
                'scatter'
            ],
            default: 'fan',
            section: 'Layout'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'backward'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Card Count',
            type: 'slider',
            min: 4,
            max: 50,
            step: 1,
            default: 7,
            section: 'Layout'
        },
        {
            key: 'cardSizePct',
            label: 'Card Size',
            type: 'slider',
            min: 20,
            max: 70,
            step: 1,
            default: 40,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'depthGap',
            label: 'Depth Gap',
            type: 'slider',
            min: 18,
            max: 80,
            step: 2,
            default: 32,
            section: 'Depth',
            unit: '%'
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 0,
            max: 120,
            step: 2,
            default: 26,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'spreadAngle',
            label: 'Spread Angle',
            type: 'slider',
            min: -180,
            max: 180,
            step: 2,
            default: -58,
            section: 'Layout',
            unit: '°'
        },
        {
            key: 'wobble',
            label: 'Wobble',
            type: 'slider',
            min: 0,
            max: 100,
            step: 5,
            default: 30,
            section: 'Motion',
            unit: '%',
            description: 'Adds a gentle per-card oscillation on top of the resting spread, out of phase card to card.'
        },
        {
            key: 'tilt',
            label: 'Resting Tilt',
            type: 'slider',
            min: -20,
            max: 20,
            step: 0.5,
            default: 0,
            section: 'Depth',
            unit: '°',
            precision: 1,
            advanced: true
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 42,
            section: 'Depth',
            unit: '%',
            advanced: true
        },
        {
            key: 'camDistance',
            label: 'Camera Distance',
            type: 'slider',
            min: 0.5,
            max: 2.5,
            step: 0.05,
            default: 1,
            section: 'Depth',
            unit: '×',
            precision: 2,
            advanced: true,
            description: 'Moves the camera itself closer or further, at the same Perspective.'
        },
        {
            key: 'fade',
            label: 'Depth Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 5,
            default: 45,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'depthBlur',
            label: 'Depth Blur',
            type: 'slider',
            min: 0,
            max: 8,
            step: 0.5,
            default: 2.5,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.3,
            section: 'Motion',
            unit: '×',
            precision: 1,
            advanced: true
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 12,
            step: 0.5,
            default: 3,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        ...sharedFinish
    ],
    camera: (v)=>({
            fov: 20 + clamp(v.perspective / 100, 0, 1) * 42,
            distance: v.camDistance
        }),
    transform3d: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'backward' ? -1 : 1;
        const phase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir;
        const u = frac(index / count - phase / count);
        const edge = wrapEnvelope(u, 0.075);
        const spreadPx = Math.min(ctx.width, ctx.height) * v.spread / 100;
        const cardPx = Math.min(ctx.width, ctx.height) * v.cardSizePct / 100 * 1.42;
        const depthPx = Math.min(ctx.width, ctx.height) * (v.depthGap / 100) * 2.2;
        const z = lerp(-depthPx * 0.62, depthPx * 0.38, u);
        const backness = 1 - smooth(u);
        const spreadAngle = v.spreadAngle * Math.PI / 180;
        let x = Math.cos(spreadAngle) * spreadPx * backness;
        let y = Math.sin(spreadAngle) * spreadPx * backness;
        let rotationZ = (backness - 0.5) * -0.12;
        if (v.layout === 'scatter') {
            x += (hash2(index, 4.1) - 0.5) * spreadPx * 1.4;
            y += (hash2(index, 6.7) - 0.5) * spreadPx * 1.4;
            rotationZ += (hash2(index, 2.9) - 0.5) * 0.22;
        }
        const wobbleAmt = clamp(v.wobble, 0, 100) / 100;
        const wobblePhase = hash2(index, 9.3) * TAU;
        const wobbleOsc = Math.sin(u * TAU * 3 + wobblePhase);
        x += wobbleOsc * wobbleAmt * spreadPx * 0.08;
        y += Math.cos(u * TAU * 2 + wobblePhase) * wobbleAmt * spreadPx * 0.05;
        rotationZ += wobbleOsc * wobbleAmt * 4 * Math.PI / 180;
        const lean = (v.tilt + backness * 5) * Math.PI / 180;
        const blurFade = clamp(v.depthBlur / 8, 0, 1) * backness * 0.18;
        return {
            x,
            y,
            z,
            quaternion: quaternionFromEuler(lean, -lean * 0.35, rotationZ),
            scale: cardPx / BASE,
            alpha: edge * (1 - v.fade / 100 * backness) * (1 - blurFade),
            thickness: v.thickness,
            shadowStrength: v.shadow === 'on' ? 1 : 0,
            materialExposure: 0.68 + smooth(u) * 0.4,
            velocity: {
                x: 0,
                y: 0,
                z: -depthPx * v.speed * dir
            }
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'backward' ? -1 : 1;
        const u = frac(index / count - frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir / count);
        const cardPx = Math.min(ctx.width, ctx.height) * v.cardSizePct / 100;
        const spreadPx = Math.min(ctx.width, ctx.height) * v.spread / 100;
        const backness = 1 - smooth(u);
        const spreadAngle = v.spreadAngle * Math.PI / 180;
        return {
            x: Math.cos(spreadAngle) * spreadPx * backness,
            y: Math.sin(spreadAngle) * spreadPx * backness,
            scale: cardPx / BASE * lerp(0.78, 1, u),
            rotation: (backness - 0.5) * -0.12,
            alpha: wrapEnvelope(u, 0.075) * (1 - v.fade / 100 * backness),
            depth: u
        };
    }
};
const parallaxTotem = {
    meta: {
        id: 'parallax-totem-01',
        name: 'Parallax Totem',
        group: '3D & Perspective',
        isNew: true,
        engine: 'webgl',
        catalog3d: true,
        repeatAssets: true,
        cardAspect: 16 / 9,
        defaultEasing: {
            id: 'flow'
        }
    },
    controls: [
        {
            key: 'columns',
            label: 'Columns',
            type: 'slider',
            min: 2,
            max: 5,
            step: 1,
            default: 2,
            section: 'Layout'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 6,
            max: 30,
            step: 1,
            default: 12,
            section: 'Layout',
            advanced: true
        },
        {
            key: 'cardSizePct',
            label: 'Card Size',
            type: 'slider',
            min: 12,
            max: 42,
            step: 1,
            default: 26,
            section: 'Layout',
            unit: '%',
            advanced: true
        },
        {
            key: 'padding',
            label: 'Padding',
            type: 'slider',
            min: 0,
            max: 20,
            step: 0.5,
            default: 13,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'gap',
            label: 'Gap',
            type: 'slider',
            min: 0.5,
            max: 20,
            step: 0.25,
            default: 6.75,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'curvature',
            label: 'Curvature',
            type: 'slider',
            min: -150,
            max: 150,
            step: 5,
            default: -100,
            section: 'Depth',
            unit: '%',
            description: 'Bends the shared totem while every card remains attached to it.'
        },
        {
            key: 'scatter',
            label: 'Scatter',
            type: 'slider',
            min: 0,
            max: 100,
            step: 5,
            default: 70,
            section: 'Motion',
            unit: '%',
            description: 'Randomizes each card off its resting slot on the curve.'
        },
        {
            key: 'sizeVariation',
            label: 'Size Variation',
            type: 'slider',
            min: 0,
            max: 50,
            step: 5,
            default: 30,
            section: 'Motion',
            unit: '%',
            description: "Randomizes each card's size around Card Size."
        },
        {
            key: 'parallaxDepth',
            label: 'Parallax Depth',
            type: 'slider',
            min: 0,
            max: 100,
            step: 5,
            default: 50,
            section: 'Motion',
            unit: '%',
            description: 'Columns nearer the camera scroll at a different rate than columns further back.'
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'up',
                'down'
            ],
            default: 'up',
            section: 'Motion'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 50,
            section: 'Depth',
            unit: '%',
            advanced: true
        },
        {
            key: 'camDistance',
            label: 'Camera Distance',
            type: 'slider',
            min: 0.5,
            max: 2.5,
            step: 0.05,
            default: 1,
            section: 'Depth',
            unit: '×',
            precision: 2,
            advanced: true,
            description: 'Moves the camera itself closer or further, at the same Perspective.'
        },
        {
            key: 'edgeFade',
            label: 'Edge Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 5,
            default: 0,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 12,
            step: 0.5,
            default: 0.5,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.35,
            section: 'Motion',
            unit: '×',
            precision: 1,
            advanced: true
        },
        ...sharedFinish
    ],
    camera: (v)=>({
            fov: 24 + clamp(v.perspective / 100, 0, 1) * 38,
            distance: v.camDistance
        }),
    transform3d: (frame, index, count, v, ctx)=>{
        const columns = Math.max(2, Math.round(v.columns));
        const col = index % columns;
        const row = Math.floor(index / columns);
        const rows = Math.max(1, Math.ceil(count / columns));
        const stage = Math.min(ctx.width, ctx.height);
        const cardPx0 = stage * (v.cardSizePct / 100) * 1.08;
        const gapMul = 1 + v.gap / 100;
        const stepX = cardPx0 * gapMul;
        const stepY = cardPx0 * gapMul * 0.85;
        const width = Math.max(stepX, (columns - 1) * stepX);
        const centred = columns <= 1 ? 0 : col / (columns - 1) * 2 - 1;
        const bend = clamp(v.curvature / 150, -1, 1) * 1.35;
        const angle = centred * Math.abs(bend);
        const flat = Math.abs(bend) < 0.001;
        const radius = flat ? 1e8 : width / (2 * Math.abs(bend));
        const sign = Math.sign(bend) || 1;
        const bx = flat ? centred * width / 2 : Math.sin(angle) * radius;
        const bz = flat ? 0 : (1 - Math.cos(angle)) * radius * sign;
        const maxBz = flat ? 0 : (1 - Math.cos(Math.abs(bend))) * radius * sign;
        const depthN = Math.abs(maxBz) > 1e-6 ? clamp((bz / maxBz + 1) / 2, 0, 1) : 0.5;
        const colSpeedMul = 1 + v.parallaxDepth / 100 * (depthN - 0.5) * 1.6;
        const dirSign = v.direction === 'down' ? -1 : 1;
        const phase = frame / ctx.totalFrames * loopCycles(v.speed * colSpeedMul, ctx.duration, rows) * dirSign;
        const row01 = rows <= 1 ? 0.5 : frac(row / rows - phase / rows);
        const by = (row01 - 0.5) * rows * stepY;
        const scatterAmt = v.scatter / 100;
        const scatterX = (hash2(index, 2.3) - 0.5) * stage * 1.55 * scatterAmt;
        const scatterY = (hash2(index, 5.7) - 0.5) * stage * 1.35 * scatterAmt;
        const scatterZ = (hash2(index, 8.1) - 0.5) * 2 * scatterAmt * stepX * 0.3;
        const sizeMul = 1 + (hash2(index, 7.1) - 0.5) * 2 * (v.sizeVariation / 100);
        const edge = 1 - v.edgeFade / 100 * smooth(clamp((Math.abs(centred) - 0.55) / 0.45, 0, 1));
        const cardPx = cardPx0 * sizeMul;
        const zBias = index * 0.6;
        return {
            x: bx + scatterX,
            y: by + scatterY,
            z: bz + scatterZ + zBias,
            rotationY: flat ? 0 : angle * sign * 0.28,
            scale: cardPx / BASE,
            alpha: edge,
            thickness: v.thickness,
            shadowStrength: v.shadow === 'on' ? 1 : 0,
            materialExposure: lerp(0.75, 1.05, depthN),
            velocity: {
                x: 0,
                y: -stepY * v.speed * colSpeedMul * dirSign,
                z: 0
            }
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const columns = Math.max(2, Math.round(v.columns));
        const col = index % columns;
        const row = Math.floor(index / columns);
        const rows = Math.max(1, Math.ceil(count / columns));
        const stage = Math.min(ctx.width, ctx.height);
        const cardPx0 = stage * (v.cardSizePct / 100) * 1.08;
        const gapMul = 1 + v.gap / 100;
        const stepX = cardPx0 * gapMul;
        const stepY = cardPx0 * gapMul * 0.85;
        const width = Math.max(stepX, (columns - 1) * stepX);
        const centred = columns <= 1 ? 0 : col / (columns - 1) * 2 - 1;
        const bend = clamp(v.curvature / 150, -1, 1) * 1.35;
        const angle = centred * Math.abs(bend);
        const flat = Math.abs(bend) < 0.001;
        const radius = flat ? 1e8 : width / (2 * Math.abs(bend));
        const sign = Math.sign(bend) || 1;
        const bx = flat ? centred * width / 2 : Math.sin(angle) * radius;
        const bz = flat ? 0 : (1 - Math.cos(angle)) * radius * sign;
        const maxBz = flat ? 0 : (1 - Math.cos(Math.abs(bend))) * radius * sign;
        const depthN = Math.abs(maxBz) > 1e-6 ? clamp((bz / maxBz + 1) / 2, 0, 1) : 0.5;
        const colSpeedMul = 1 + v.parallaxDepth / 100 * (depthN - 0.5) * 1.6;
        const dirSign = v.direction === 'down' ? -1 : 1;
        const phase = frame / ctx.totalFrames * loopCycles(v.speed * colSpeedMul, ctx.duration, rows) * dirSign;
        const row01 = rows <= 1 ? 0.5 : frac(row / rows - phase / rows);
        const by = (row01 - 0.5) * rows * stepY;
        const scatterAmt = v.scatter / 100;
        const scatterX = (hash2(index, 2.3) - 0.5) * 2 * scatterAmt * stepX * 0.9;
        const scatterY = (hash2(index, 5.7) - 0.5) * 2 * scatterAmt * stepY * 0.4;
        const sizeMul = 1 + (hash2(index, 7.1) - 0.5) * 2 * (v.sizeVariation / 100);
        const edge = 1 - v.edgeFade / 100 * smooth(clamp((Math.abs(centred) - 0.55) / 0.45, 0, 1));
        const depthScale = 1 + clamp(bz / 1500, -0.35, 0.35);
        return {
            x: bx + scatterX,
            y: by + scatterY,
            scale: cardPx0 * sizeMul / BASE * depthScale,
            rotation: 0,
            alpha: edge,
            depth: bz
        };
    }
};
const premium3dTemplates = [
    cardTunnel,
    depthStackScroll,
    parallaxTotem
];

Object.assign(exports,{cardTunnel,depthStackScroll,parallaxTotem,premium3dTemplates});
},
"templates/showcase":(require,exports)=>{
const { TAU, clamp, lerp, loopCycles }=require("lib/motion");
const { DEG, backfaceFade, multiplyQuaternion, quaternionFromEuler }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
const openingFactor = (opening)=>lerp(0.18, 1, clamp(opening, 0, 100) / 100);
const showcaseFov = (perspective)=>lerp(17, 46, clamp(perspective, 0, 40) / 40);
function drumRadius(stage, ringSize, opening) {
    const outer = stage * clamp(ringSize, 50, 95) / 100;
    const inner = outer * clamp(opening, 15, 85) / 100;
    return (outer + inner) / 4;
}
function drumPose(phi, radius, tiltDeg, surface) {
    const tilt = tiltDeg * DEG;
    const sp = Math.sin(phi), cp = Math.cos(phi);
    const st = Math.sin(tilt), ct = Math.cos(tilt);
    const x = radius * sp;
    const wy = -radius * cp * st;
    const z = radius * cp * ct;
    const nz = surface ? cp * ct : 1;
    const quaternion = surface ? multiplyQuaternion(quaternionFromEuler(tilt, 0, 0), quaternionFromEuler(0, phi, 0)) : quaternionFromEuler(0, 0, 0);
    return {
        x,
        wy,
        z,
        nz,
        quaternion
    };
}
const showcase = {
    meta: {
        catalogHidden: true,
        id: 'showcase-01',
        name: 'Showcase Stream',
        group: '3D & Perspective',
        isNew: true,
        engine: 'webgl',
        catalog3d: true,
        repeatAssets: true,
        cardAspect: 1,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 6,
            max: 32,
            step: 1,
            default: 12,
            section: 'Layout',
            advanced: true
        },
        {
            key: 'padding',
            label: 'Padding',
            type: 'slider',
            min: 0,
            max: 20,
            step: 0.5,
            default: 6,
            section: 'Layout',
            unit: '%',
            precision: 1
        },
        {
            key: 'ringSize',
            label: 'Ring Size',
            type: 'slider',
            min: 50,
            max: 95,
            step: 1,
            default: 80,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'cardSizePct',
            label: 'Card Size',
            type: 'slider',
            min: 12,
            max: 32,
            step: 1,
            default: 21,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'ringTilt',
            label: 'Ring Tilt',
            type: 'slider',
            min: -60,
            max: 60,
            step: 1,
            default: -28,
            section: 'Depth',
            unit: '°',
            description: 'Tips the whole ring plane into depth. Every card turns with the surface it sits on.'
        },
        {
            key: 'ringOpening',
            label: 'Ring Opening',
            type: 'slider',
            min: 15,
            max: 85,
            step: 1,
            default: 55,
            section: 'Depth',
            unit: '%',
            description: 'Squashes the ellipse further than the tilt alone does. Low collapses the ring toward a line.'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 40,
            step: 2,
            default: 18,
            section: 'Depth',
            unit: '%',
            description: 'Camera field of view. Kept deliberately long — past this the ring reads as a funnel.'
        },
        {
            key: 'camDistance',
            label: 'Camera Distance',
            type: 'slider',
            min: 0.5,
            max: 2.5,
            step: 0.05,
            default: 1,
            section: 'Depth',
            unit: '×',
            precision: 2,
            description: 'Moves the camera itself closer or further, at the same Perspective.'
        },
        {
            key: 'facing',
            label: 'Card Facing',
            type: 'pills',
            options: [
                'surface',
                'camera'
            ],
            default: 'surface',
            section: 'Depth',
            advanced: true
        },
        {
            key: 'backFade',
            label: 'Back Fade',
            type: 'slider',
            min: 10,
            max: 95,
            step: 5,
            default: 70,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 12,
            step: 0.5,
            default: 3,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        {
            key: 'thickness',
            label: 'Thickness',
            type: 'slider',
            min: 0,
            max: 24,
            step: 1,
            default: 8,
            section: 'Finish',
            unit: 'px',
            advanced: true,
            description: 'Gives the cards a physical edge. Also what lets depth shading register at all.'
        },
        {
            key: 'shadow',
            label: 'Shadow',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'off',
            section: 'Finish'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.35,
            section: 'Motion',
            unit: '×',
            precision: 1,
            advanced: true
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            },
            section: 'Layout',
            advanced: true
        }
    ],
    camera: (v)=>({
            fov: showcaseFov(v.perspective),
            distance: v.camDistance
        }),
    transform3d: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'reverse' ? -1 : 1;
        const phase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir;
        const phi = ((index - phase) % count + count) % count / count * TAU;
        const stage = Math.min(ctx.width, ctx.height) * (1 - clamp(v.padding, 0, 20) / 50);
        const radius = drumRadius(stage, v.ringSize, v.ringOpening);
        const g = drumPose(phi, radius, v.ringTilt, v.facing === 'surface');
        const cardPx = stage * (v.cardSizePct / 100);
        const nearness = clamp((g.z / Math.max(1, radius) + 1) / 2, 0, 1);
        return {
            x: g.x + v.offset.x,
            y: -g.wy + v.offset.y,
            z: g.z,
            quaternion: g.quaternion,
            scale: cardPx / BASE,
            alpha: backfaceFade(g.nz, v.backFade),
            thickness: v.thickness,
            shadowStrength: v.shadow === 'on' ? 1 : 0,
            materialExposure: lerp(0.62, 1.06, nearness)
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'reverse' ? -1 : 1;
        const phase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir;
        const phi = ((index - phase) % count + count) % count / count * TAU;
        const stage = Math.min(ctx.width, ctx.height) * (1 - clamp(v.padding, 0, 20) / 50);
        const radius = drumRadius(stage, v.ringSize, v.ringOpening);
        const g = drumPose(phi, radius, v.ringTilt, v.facing === 'surface');
        const nearness = clamp((g.z / Math.max(1, radius) + 1) / 2, 0, 1);
        const cardPx = stage * (v.cardSizePct / 100);
        return {
            x: g.x + v.offset.x,
            y: -g.wy + v.offset.y,
            scale: cardPx / BASE * lerp(0.72, 1.12, nearness),
            rotation: 0,
            alpha: lerp(1 - clamp(v.backFade, 0, 95) / 100, 1, nearness),
            depth: nearness
        };
    }
};
const showcaseVariants = [
    showcase,
    variant(showcase, 'showcase-02', 'Showcase Deep', {
        ringTilt: -46,
        ringOpening: 34,
        ringSize: 88,
        cardSizePct: 24,
        perspective: 26,
        backFade: 80,
        speed: 0.28
    }),
    variant(showcase, 'showcase-03', 'Showcase Flat', {
        ringTilt: -12,
        ringOpening: 78,
        ringSize: 72,
        cardSizePct: 18,
        perspective: 8,
        facing: 'camera',
        backFade: 45,
        thickness: 4,
        speed: 0.45,
        count: 16
    })
].map((template, index)=>index === 0 ? template : {
        ...template,
        meta: {
            ...template.meta,
            catalogHidden: true
        }
    });

Object.assign(exports,{showcaseVariants});
},
"templates/helix3d":(require,exports)=>{
const { TAU, clamp, lerp, loopCycles }=require("lib/motion");
const { DEG, backfaceFade, quaternionFromEuler, tiltNormalCanvas, tiltPointCanvas, wrapEnvelope }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
const taperFactor = (taper, u)=>{
    const t = clamp(taper, -90, 90) / 200;
    return lerp(1 - t, 1 + t, clamp(u, 0, 1));
};
const helixFov = (perspective)=>lerp(19, 48, clamp(perspective, 0, 40) / 40);
function helixMetrics(v, count, ctx) {
    const stage = Math.min(ctx.width, ctx.height) * (1 - clamp(v.padding ?? 6, 0, 20) / 50);
    const radius = stage * (v.spiralSize / 100) / 2;
    const risePerTurn = stage * (v.cardGap / 100) * 0.9;
    const totalRise = v.turns * risePerTurn;
    const requested = stage * (v.cardSizePct / 100);
    const radiusSafe = radius * (1 - Math.min(1, Math.abs(clamp(v.taper, -90, 90)) / 200));
    const angleStep1 = v.turns * TAU / count;
    const yStep1 = totalRise / count;
    const spacing1 = Math.hypot(radiusSafe * angleStep1, yStep1);
    let spacing2 = Infinity;
    if (totalRise > 1) {
        const k = Math.round(count / Math.max(0.001, v.turns));
        if (k >= 1 && k < count) {
            const raw = v.turns * TAU * k / count % TAU;
            const angleStep2 = Math.min(raw, TAU - raw);
            const yStep2 = totalRise * k / count;
            spacing2 = Math.hypot(radiusSafe * angleStep2, yStep2);
        }
    }
    const bound = Math.min(spacing1, spacing2);
    const cardPx = Number.isFinite(bound) ? Math.min(requested, bound * 1.3) : requested;
    return {
        radius,
        risePerTurn,
        totalRise,
        cardPx
    };
}
const helix3d = {
    meta: {
        id: 'helix3d-01',
        name: 'Spiral Stream',
        group: '3D & Perspective',
        catalog3d: true,
        isNew: true,
        engine: 'webgl',
        repeatAssets: true,
        cardAspect: 1,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'padding',
            label: 'Padding',
            type: 'slider',
            min: 0,
            max: 20,
            step: 0.5,
            default: 6,
            section: 'Layout',
            unit: '%',
            precision: 1
        },
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'downward',
                'upward'
            ],
            default: 'downward',
            section: 'Motion'
        },
        {
            key: 'motion',
            label: 'Motion',
            type: 'pills',
            options: [
                'continuous',
                'fast-slow-fast',
                'step-per-card'
            ],
            default: 'continuous',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Card Count',
            type: 'slider',
            min: 8,
            max: 48,
            step: 1,
            default: 24,
            section: 'Layout'
        },
        {
            key: 'turns',
            label: 'Spiral Turns',
            type: 'slider',
            min: 1,
            max: 6,
            step: 0.25,
            default: 3.75,
            section: 'Layout',
            precision: 2
        },
        {
            key: 'spiralSize',
            label: 'Spiral Size',
            type: 'slider',
            min: 35,
            max: 90,
            step: 1,
            default: 62,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'cardSizePct',
            label: 'Card Size',
            type: 'slider',
            min: 12,
            max: 36,
            step: 1,
            default: 33,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'cardGap',
            label: 'Card Gap',
            type: 'slider',
            min: 0,
            max: 50,
            step: 2,
            default: 28,
            section: 'Layout',
            unit: '%',
            description: 'Rise per turn — the helix pitch. 0 collapses the spiral into a flat ring.'
        },
        {
            key: 'taper',
            label: 'Taper',
            type: 'slider',
            min: -90,
            max: 90,
            step: 5,
            default: 0,
            section: 'Depth',
            unit: '%',
            description: 'Varies the radius along the spiral. Negative closes it toward the far end, positive opens it out.'
        },
        {
            key: 'ringTilt',
            label: 'Ring Tilt',
            type: 'slider',
            min: -45,
            max: 45,
            step: 1,
            default: 0,
            section: 'Depth',
            unit: '°',
            description: 'Tips the whole helix axis. The cards stay attached to the curve.'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 40,
            step: 2,
            default: 20,
            section: 'Depth',
            unit: '%'
        },
        {
            key: 'camDistance',
            label: 'Camera Distance',
            type: 'slider',
            min: 0.5,
            max: 2.5,
            step: 0.05,
            default: 1,
            section: 'Depth',
            unit: '×',
            precision: 2,
            description: 'Moves the camera itself closer or further, at the same Perspective.'
        },
        {
            key: 'facing',
            label: 'Card Style',
            type: 'pills',
            options: [
                'curved',
                'upright'
            ],
            default: 'curved',
            section: 'Depth'
        },
        {
            key: 'scalePulse',
            label: 'Scale Pulse',
            type: 'slider',
            min: 0,
            max: 60,
            step: 5,
            default: 0,
            section: 'Motion',
            unit: '%',
            description: 'Breathes the card size once per lap. Period is exactly one lap, so the loop stays seamless.'
        },
        {
            key: 'backFade',
            label: 'Back Fade',
            type: 'slider',
            min: 10,
            max: 95,
            step: 5,
            default: 55,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 12,
            step: 0.5,
            default: 3,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        {
            key: 'thickness',
            label: 'Thickness',
            type: 'slider',
            min: 0,
            max: 24,
            step: 1,
            default: 8,
            section: 'Finish',
            unit: 'px',
            advanced: true,
            description: 'Gives the cards a physical edge. Also what lets depth shading register at all.'
        },
        {
            key: 'shadow',
            label: 'Shadow',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'off',
            section: 'Finish'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.35,
            section: 'Motion',
            unit: '×',
            precision: 1,
            advanced: true
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            },
            section: 'Layout',
            advanced: true
        }
    ],
    camera: (v)=>({
            fov: helixFov(v.perspective),
            distance: v.camDistance
        }),
    transform3d: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'upward' ? -1 : 1;
        const rawPhase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir;
        const phase = v.motion === 'continuous' ? rawPhase : ctx.easedPhase(rawPhase);
        const u = ((index - phase) % count + count) % count / count;
        const m = helixMetrics(v, count, ctx);
        const radius = m.radius * taperFactor(v.taper, u);
        const a = v.turns * TAU * u;
        const rig = {
            pitch: v.ringTilt
        };
        const p = tiltPointCanvas({
            x: Math.sin(a) * radius,
            y: (0.5 - u) * m.totalRise,
            z: Math.cos(a) * radius
        }, rig);
        const n = tiltNormalCanvas({
            x: Math.sin(a),
            y: 0,
            z: Math.cos(a)
        }, rig);
        const surface = v.facing === 'curved';
        const quaternion = surface ? quaternionFromEuler(-Math.asin(clamp(n.y, -1, 1)), Math.atan2(n.x, n.z), 0) : quaternionFromEuler(0, 0, 0);
        const pulse = 1 + v.scalePulse / 100 * 0.5 * Math.sin(TAU * u);
        const cardPx = m.cardPx * pulse;
        const nearness = clamp((p.z / Math.max(1, radius) + 1) / 2, 0, 1);
        return {
            x: p.x + v.offset.x,
            y: p.y + v.offset.y,
            z: p.z,
            quaternion,
            scale: cardPx / BASE,
            alpha: backfaceFade(n.z, v.backFade) * wrapEnvelope(u, 0.06),
            thickness: v.thickness,
            shadowStrength: v.shadow === 'on' ? 1 : 0,
            materialExposure: lerp(0.6, 1.08, nearness)
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const dir = v.direction === 'upward' ? -1 : 1;
        const rawPhase = frame / ctx.totalFrames * loopCycles(v.speed, ctx.duration, count) * dir;
        const phase = v.motion === 'continuous' ? rawPhase : ctx.easedPhase(rawPhase);
        const u = ((index - phase) % count + count) % count / count;
        const m = helixMetrics(v, count, ctx);
        const radius = m.radius * taperFactor(v.taper, u);
        const a = v.turns * TAU * u;
        const p = tiltPointCanvas({
            x: Math.sin(a) * radius,
            y: (0.5 - u) * m.totalRise,
            z: Math.cos(a) * radius
        }, {
            pitch: v.ringTilt
        });
        const nearness = clamp((p.z / Math.max(1, radius) + 1) / 2, 0, 1);
        const pulse = 1 + v.scalePulse / 100 * 0.5 * Math.sin(TAU * u);
        const cardPx = m.cardPx * pulse;
        return {
            x: p.x + v.offset.x,
            y: p.y + v.offset.y,
            scale: cardPx / BASE * lerp(0.62, 1.14, nearness),
            rotation: 0,
            alpha: lerp(1 - clamp(v.backFade, 0, 95) / 100, 1, nearness) * wrapEnvelope(u, 0.06),
            depth: nearness
        };
    }
};
const helix3dVariants = [
    helix3d,
    variant(helix3d, 'helix3d-02', 'Spiral Column', {
        turns: 5.5,
        count: 40,
        spiralSize: 44,
        cardSizePct: 17,
        cardGap: 34,
        perspective: 26,
        backFade: 65,
        thickness: 5,
        speed: 0.5
    }),
    variant(helix3d, 'helix3d-03', 'Spiral Funnel', {
        turns: 2.5,
        count: 18,
        spiralSize: 86,
        cardSizePct: 28,
        cardGap: 16,
        taper: -70,
        ringTilt: 24,
        perspective: 30,
        backFade: 70,
        speed: 0.3
    })
].map((template, index)=>index === 0 ? template : {
        ...template,
        meta: {
            ...template.meta,
            catalogHidden: true
        }
    });

Object.assign(exports,{helix3dVariants});
},
"templates/interactiveCards":(require,exports)=>{
const { TAU, clamp, frac, lerp, loopCycles }=require("lib/motion");
const { DEG, backfaceFade, quaternionFromEuler, wrapEnvelope }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
function ringPose(frame, index, count, v, ctx) {
    const cardsPerRing = Math.max(4, Math.min(count, Math.round(v.cardsPerRing ?? 13)));
    const ringCount = Math.max(1, Math.ceil(count / cardsPerRing));
    const ring = Math.floor(index / cardsPerRing);
    const card = index % cardsPerRing;
    const cardsHere = Math.min(cardsPerRing, count - ring * cardsPerRing);
    const direction = v.direction === 'reverse' ? -1 : 1;
    const stage = Math.min(ctx.width, ctx.height);
    const cardPx = stage * clamp(v.cardSize / 100, 0.08, 0.55);
    const aspect = Math.max(0.05, ctx.cardAspect ?? 1);
    const cardWidth = cardPx * Math.min(1, aspect);
    const cardHeight = cardPx * Math.min(1, 1 / aspect);
    const coverage = clamp(v.arcCoverage / 100, 0.15, 0.95);
    const requestedRadius = stage * clamp(v.radius / 100, 0.28, 1.4);
    const collisionSafeRadius = cardWidth * Math.max(4, cardsHere) / (TAU * coverage);
    const radius = Math.max(requestedRadius, collisionSafeRadius);
    const rowPitch = cardHeight * (1 + clamp((v.ringGap ?? 12) / 100, 0, 2));
    const travelUnits = loopCycles(v.travelSpeed, ctx.duration, ringCount) * direction;
    const travel = frame / ctx.totalFrames * travelUnits;
    const ring01 = ringCount > 1 ? frac(ring / ringCount - travel / ringCount) : 0.5;
    const verticalSpan = Math.max(1, ringCount * rowPitch);
    const y = (ring01 - 0.5) * verticalSpan;
    const verticalAlpha = ringCount > 1 ? wrapEnvelope(ring01, Math.min(0.12, 0.7 / ringCount)) : 1;
    const oddSign = v.alternate === 'on' && ring % 2 === 1 ? -1 : 1;
    const ringOffset = ring * Number(v.angleOffset) * DEG;
    const dragRotation = travel * Number(v.dragRotation) * DEG * oddSign;
    const lookUnits = loopCycles(v.lookSpeed, ctx.duration, cardsPerRing) * direction;
    const look = frame / ctx.totalFrames * lookUnits * TAU / cardsPerRing;
    const angle = TAU * card / Math.max(1, cardsHere) + ringOffset + dragRotation - look;
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;
    const halfChord = Math.min(cardWidth / 2, radius * 0.999);
    const sagitta = radius - Math.sqrt(Math.max(0, radius * radius - halfChord * halfChord));
    const bend = clamp(sagitta / Math.max(1, cardWidth) * (v.cardBend / 100), 0, 0.45);
    const inwardAngle = angle + Math.PI;
    const inwardNormalZ = -Math.cos(angle);
    const nearness = clamp((-z / Math.max(1, radius) + 1) / 2, 0, 1);
    return {
        x,
        y,
        z,
        angle,
        quaternion: quaternionFromEuler(0, inwardAngle, 0),
        cardPx,
        bend,
        alpha: verticalAlpha * backfaceFade(inwardNormalZ, v.backFade),
        nearness
    };
}
const interactiveCards = {
    meta: {
        id: 'interactive-cards-01',
        name: 'Interactive Cards',
        group: 'Interactive Cards',
        engine: 'webgl',
        repeatAssets: true,
        isNew: true,
        cardAspect: 1,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward',
            section: 'Motion'
        },
        {
            key: 'alternate',
            label: 'Alternate Rings',
            type: 'toggle',
            options: [
                'on',
                'off'
            ],
            default: 'on',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Card Count',
            type: 'slider',
            min: 26,
            max: 260,
            step: 13,
            default: 130,
            section: 'Layout',
            description: 'The reference uses 13 cards per ring. 130 cards create 10 stacked rings.'
        },
        {
            key: 'cardsPerRing',
            label: 'Cards / Ring',
            type: 'slider',
            min: 4,
            max: 20,
            step: 1,
            default: 13,
            section: 'Layout',
            advanced: true
        },
        {
            key: 'radius',
            label: 'Cylinder Radius',
            type: 'slider',
            min: 28,
            max: 140,
            step: 1,
            default: 68,
            section: 'Layout',
            unit: '%'
        },
        {
            key: 'cardSize',
            label: 'Card Size',
            type: 'slider',
            min: 8,
            max: 55,
            step: 1,
            default: 27,
            section: 'Layout',
            unit: '%',
            description: 'Sets the real long edge. The cylinder and row spacing adapt automatically to prevent collisions.'
        },
        {
            key: 'arcCoverage',
            label: 'Arc Coverage',
            type: 'slider',
            min: 15,
            max: 95,
            step: 1,
            default: 70,
            section: 'Layout',
            unit: '%',
            description: 'How much of each angular slot a card may fill. Larger cards expand the cylinder when needed.'
        },
        {
            key: 'ringGap',
            label: 'Ring Gap',
            type: 'slider',
            min: 0,
            max: 200,
            step: 2,
            default: 12,
            section: 'Layout',
            unit: '%',
            description: 'Edge gap relative to the resolved card height, so it stays proportional at every Card Size.'
        },
        {
            key: 'angleOffset',
            label: 'Ring Angle Offset',
            type: 'slider',
            min: -45,
            max: 45,
            step: 1,
            default: 20,
            section: 'Depth',
            unit: '°',
            description: 'The original repository offsets every ring by 20 degrees.'
        },
        {
            key: 'dragRotation',
            label: 'Drag Rotation',
            type: 'slider',
            min: 0,
            max: 30,
            step: 1,
            default: 10,
            section: 'Motion',
            unit: '°'
        },
        {
            key: 'travelSpeed',
            label: 'Vertical Travel',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.28,
            section: 'Motion',
            unit: '×',
            precision: 1
        },
        {
            key: 'lookSpeed',
            label: 'Horizontal Look',
            type: 'slider',
            min: 0,
            max: 2,
            step: 0.1,
            default: 0.18,
            section: 'Motion',
            unit: '×',
            precision: 1
        },
        {
            key: 'perspective',
            label: 'Camera FOV',
            type: 'slider',
            min: 35,
            max: 110,
            step: 1,
            default: 75,
            section: 'Depth',
            unit: '°'
        },
        {
            key: 'cardBend',
            label: 'Curve Match',
            type: 'slider',
            min: 0,
            max: 200,
            step: 5,
            default: 100,
            section: 'Depth',
            unit: '%',
            description: '100% matches the card surface to the current cylinder radius.'
        },
        {
            key: 'backFade',
            label: 'Rear Fade',
            type: 'slider',
            min: 0,
            max: 95,
            step: 5,
            default: 25,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'cornerRadius',
            label: 'Corner Radius',
            type: 'slider',
            min: 0,
            max: 18,
            step: 0.5,
            default: 0,
            section: 'Finish',
            unit: '%',
            precision: 1
        },
        {
            key: 'brightness',
            label: 'Brightness',
            type: 'slider',
            min: 60,
            max: 140,
            step: 1,
            default: 100,
            section: 'Finish',
            unit: '%'
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            default: {
                x: 0,
                y: 0
            },
            section: 'Layout',
            advanced: true
        }
    ],
    camera: (v)=>({
            position: {
                x: 0,
                y: 0,
                z: 0
            },
            target: {
                x: 0,
                y: 0,
                z: -1
            },
            fov: clamp(v.perspective, 35, 110),
            near: 1,
            far: 6000
        }),
    transform3d: (frame, index, count, v, ctx)=>{
        const g = ringPose(frame, index, count, v, ctx);
        return {
            x: g.x + v.offset.x,
            y: g.y + v.offset.y,
            z: g.z,
            quaternion: g.quaternion,
            scale: g.cardPx / BASE,
            alpha: g.alpha,
            bend: g.bend,
            thickness: 0,
            shadowStrength: 0,
            materialExposure: v.brightness / 100 * lerp(0.86, 1.08, g.nearness)
        };
    },
    transform: (frame, index, count, v, ctx)=>{
        const g = ringPose(frame, index, count, v, ctx);
        const projection = lerp(0.45, 1.15, g.nearness);
        return {
            x: g.x + v.offset.x,
            y: g.y + v.offset.y,
            scale: g.cardPx / BASE * projection,
            rotation: 0,
            alpha: g.alpha,
            depth: -g.z
        };
    }
};
const interactiveCardsVariants = [
    interactiveCards,
    variant(interactiveCards, 'interactive-cards-02', 'Interactive Cards Dense', {
        count: 182,
        radius: 76,
        cardSize: 24,
        arcCoverage: 82,
        ringGap: 4,
        travelSpeed: 0.42,
        lookSpeed: 0.22,
        dragRotation: 12
    }),
    variant(interactiveCards, 'interactive-cards-03', 'Interactive Cards Sync', {
        count: 104,
        alternate: 'off',
        radius: 62,
        cardSize: 30,
        arcCoverage: 58,
        ringGap: 32,
        angleOffset: 20,
        travelSpeed: 0.2,
        lookSpeed: 0.3,
        dragRotation: 8
    })
];

Object.assign(exports,{interactiveCardsVariants});
},
"templates/spinner":(require,exports)=>{
const { TAU, clamp, smooth }=require("lib/motion");
const { DEG, multiplyQuaternion, quaternionFromEuler }=require("lib/tilt3d");
const { variant }=require("templates/variant");
const BASE = 340;
const PLANE = 600;
const HALF_PLANE = PLANE / 2;
const TAN_MIN = Math.tan(5 * DEG);
const TAN_MAX = Math.tan(60 * DEG);
const REF_DISTANCE = 585;
const num = (value, fallback = 0)=>typeof value === 'number' && Number.isFinite(value) ? value : fallback;
const pick = (value, fallback)=>typeof value === 'string' ? value : fallback;
function cardAspectOf(ctx) {
    return Math.max(0.05, num(ctx.cardAspect, 1));
}
function fovFor(v) {
    const t = TAN_MIN + clamp(num(v.perspective, 125), 0, 2000) / 1000 * (TAN_MAX - TAN_MIN);
    return 2 * Math.atan(t) / DEG;
}
function refDistance(v) {
    return REF_DISTANCE * 100 / clamp(num(v.zoom, 85), 5, 800);
}
const FRAME_PER_DISTANCE = PLANE / 200;
function unitScale(v, ctx) {
    return ctx.height / 2 / (FRAME_PER_DISTANCE * refDistance(v));
}
function cyclesFor(v) {
    return pick(v.motionRotation, 'static') === 'rotation' ? 2 : 1;
}
function rollTurns(v) {
    return pick(v.motionRotation, 'static') === 'rotation' ? 1 : 0;
}
function spinAngle(frame, count, v, ctx) {
    const dir = pick(v.direction, 'forward') === 'forward' ? 1 : -1;
    const slots = Math.max(1, count);
    const phase01 = frame / Math.max(1, ctx.totalFrames);
    const steps = phase01 * cyclesFor(v) * slots * Math.max(0.01, num(v.speed, 1));
    return dir * ctx.easedPhase(steps) * (TAU / slots);
}
function rollAngle(frame, v, ctx) {
    return rollTurns(v) * TAU * (frame / Math.max(1, ctx.totalFrames));
}
function cameraRef(v) {
    const fov = fovFor(v);
    const half = FRAME_PER_DISTANCE * refDistance(v);
    return {
        fov,
        half,
        dist: half / Math.tan(fov * DEG / 2),
        panX: -(num(v.offset?.x) / 100) * half,
        panY: num(v.offset?.y) / 100 * half
    };
}
const rotateX = (p, a)=>{
    const c = Math.cos(a), s = Math.sin(a);
    return {
        x: p.x,
        y: p.y * c - p.z * s,
        z: p.y * s + p.z * c
    };
};
const rotateY = (p, a)=>{
    const c = Math.cos(a), s = Math.sin(a);
    return {
        x: p.x * c + p.z * s,
        y: p.y,
        z: -p.x * s + p.z * c
    };
};
const rotateZ = (p, a)=>{
    const c = Math.cos(a), s = Math.sin(a);
    return {
        x: p.x * c - p.y * s,
        y: p.x * s + p.y * c,
        z: p.z
    };
};
function rigPoint(p, v) {
    return rotateX(rotateY(rotateZ(p, num(v.rotateZ) * DEG), num(v.rotateY) * DEG), num(v.rotateX) * DEG);
}
function rigQuaternion(v) {
    return quaternionFromEuler(num(v.rotateX) * DEG, num(v.rotateY) * DEG, num(v.rotateZ) * DEG);
}
function rotateVectorByQuaternion(q, p) {
    const { x, y, z, w } = q;
    const tx = 2 * (y * p.z - z * p.y);
    const ty = 2 * (z * p.x - x * p.z);
    const tz = 2 * (x * p.y - y * p.x);
    return {
        x: p.x + w * tx + (y * tz - z * ty),
        y: p.y + w * ty + (z * tx - x * tz),
        z: p.z + w * tz + (x * ty - y * tx)
    };
}
function beltMetrics(v, ctx) {
    const aspect = cardAspectOf(ctx);
    const horizontal = pick(v.axis, 'horizontal') === 'horizontal';
    const across = horizontal ? HALF_PLANE : HALF_PLANE * aspect;
    const hinge = num(v.hinge);
    const radius = Math.max(0, num(v.diameter, 70)) / 2;
    const pivot = Math.hypot(across, hinge);
    const push = radius !== 0 && pivot > 0.001 ? (pivot + radius) / pivot : 1;
    return {
        horizontal,
        across: across * push,
        hinge: hinge * push,
        orbit: pivot * push,
        spanZ: pivot * push + Math.hypot(HALF_PLANE * aspect, HALF_PLANE)
    };
}
function slotPoint(index, count, spin, roll, belt, v) {
    const theta = index / Math.max(1, count) * TAU + spin;
    const cos = Math.cos(theta), sin = Math.sin(theta);
    const a = belt.across, b = belt.hinge;
    const local = belt.horizontal ? {
        x: 0,
        y: a * cos - b * sin,
        z: a * sin + b * cos
    } : {
        x: a * cos + b * sin,
        y: 0,
        z: -a * sin + b * cos
    };
    return {
        theta,
        point: rotateZ(rigPoint(local, v), roll)
    };
}
function slotAt(index, count, spin, roll, belt, v) {
    const { theta, point } = slotPoint(index, count, spin, roll, belt, v);
    const card = belt.horizontal ? quaternionFromEuler(theta, 0, num(v.fanRotation) * DEG) : quaternionFromEuler(0, theta, num(v.fanRotation) * DEG);
    const quaternion = multiplyQuaternion(quaternionFromEuler(0, 0, roll), multiplyQuaternion(rigQuaternion(v), card));
    const normal = rotateVectorByQuaternion(quaternion, {
        x: 0,
        y: 0,
        z: 1
    });
    return {
        point,
        quaternion,
        normal,
        spanZ: belt.spanZ
    };
}
function viewFade(z, frame, count, spin, roll, belt, v) {
    const n = clamp(num(v.fade) / 100, 0, 1);
    if (n === 0) return 1;
    let lo = Infinity, hi = -Infinity;
    for(let i = 0; i < count; i++){
        const depth = slotPoint(i, count, spin, roll, belt, v).point.z;
        if (depth < lo) lo = depth;
        if (depth > hi) hi = depth;
    }
    const span = hi - lo;
    if (span < 1e-6) return 1;
    const u = clamp((hi - z) / span, 0, 1);
    const shaped = Math.acos(1 - 2 * u) / Math.PI;
    return clamp(1 - shaped * (1 + n * n * 20) * n, 0, 1);
}
function facingAlpha(slot, cam, v) {
    const front = pick(v.frontface, 'show') !== 'hide';
    const back = pick(v.backface, 'show') !== 'hide';
    if (front && back) return 1;
    if (!front && !back) return 0;
    const view = {
        x: cam.panX - slot.point.x,
        y: cam.panY - slot.point.y,
        z: cam.dist - slot.point.z
    };
    const len = Math.hypot(view.x, view.y, view.z) || 1;
    const towards = (slot.normal.x * view.x + slot.normal.y * view.y + slot.normal.z * view.z) / len;
    return smooth(clamp((front ? towards : -towards) / 0.06, 0, 1));
}
function shading(fade, v) {
    const useAlpha = pick(v.fadeMode, 'solid') === 'alpha';
    return {
        alpha: useAlpha ? fade : 1,
        dim: useAlpha ? 0 : 1 - fade
    };
}
function cameraFor(v, ctx) {
    const cam = cameraRef(v);
    const k = unitScale(v, ctx);
    const aspect = cardAspectOf(ctx);
    const spread = Math.max(PLANE * aspect, PLANE) + Math.abs(num(v.hinge)) + Math.max(0, num(v.diameter, 70)) / 2;
    return {
        fov: cam.fov,
        position: {
            x: cam.panX * k,
            y: -cam.panY * k,
            z: cam.dist * k
        },
        target: {
            x: cam.panX * k,
            y: -cam.panY * k,
            z: 0
        },
        near: Math.max(0.1, 0.01 * cam.dist * k),
        far: (cam.dist + spread * 4 + 10) * k
    };
}
const spinner = {
    meta: {
        id: 'spinner-01',
        name: 'Spinner 01',
        group: 'Spinner',
        repeatAssets: true,
        engine: 'webgl',
        cardAspect: 1,
        isNew: true,
        defaultEasing: {
            id: 'linear'
        }
    },
    controls: [
        {
            key: 'direction',
            label: 'Direction',
            type: 'toggle',
            options: [
                'forward',
                'reverse'
            ],
            default: 'forward'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.1,
            max: 3,
            step: 0.05,
            default: 1,
            unit: '×',
            section: 'Motion'
        },
        {
            key: 'motionRotation',
            label: 'Motion Rotation',
            type: 'toggle',
            options: [
                'static',
                'rotation'
            ],
            default: 'static',
            section: 'Motion'
        },
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 3,
            max: 40,
            step: 1,
            default: 6
        },
        {
            key: 'cornerRadius',
            label: 'Corner',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 10,
            unit: '%'
        },
        {
            key: 'shape',
            label: 'Shape',
            type: 'toggle',
            options: [
                'normal',
                'squircle'
            ],
            default: 'squircle'
        },
        {
            key: 'axis',
            label: 'Axis',
            type: 'toggle',
            options: [
                'vertical',
                'horizontal'
            ],
            default: 'horizontal'
        },
        {
            key: 'fanRotation',
            label: 'Rotation',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0,
            unit: '°'
        },
        {
            key: 'diameter',
            label: 'Diameter',
            type: 'slider',
            min: 0,
            max: 1000,
            step: 1,
            default: 70
        },
        {
            key: 'hinge',
            label: 'Hinge',
            type: 'slider',
            min: -1000,
            max: 1000,
            step: 1,
            default: 0
        },
        {
            key: 'fade',
            label: 'Fade',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%'
        },
        {
            key: 'fadeMode',
            label: 'Fade Mode',
            type: 'toggle',
            options: [
                'alpha',
                'solid'
            ],
            default: 'solid',
            visibleWhen: {
                key: 'fade',
                not: 0
            }
        },
        {
            key: 'frontface',
            label: 'Frontface',
            type: 'toggle',
            options: [
                'show',
                'hide'
            ],
            default: 'show'
        },
        {
            key: 'backface',
            label: 'Backface',
            type: 'toggle',
            options: [
                'show',
                'hide'
            ],
            default: 'show'
        },
        {
            key: 'rotateX',
            label: 'X',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0,
            unit: '°'
        },
        {
            key: 'rotateY',
            label: 'Y',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0,
            unit: '°'
        },
        {
            key: 'rotateZ',
            label: 'Z',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0,
            unit: '°'
        },
        {
            key: 'zoom',
            label: 'Zoom',
            type: 'slider',
            min: 25,
            max: 200,
            step: 1,
            default: 85,
            unit: '%'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 2000,
            step: 1,
            default: 125
        },
        {
            key: 'offset',
            label: 'Offset',
            type: 'xypad',
            max: 100,
            default: {
                x: 0,
                y: 0
            },
            description: 'Pans the camera as a share of the half-frame, so the belt sits off centre without its own axis moving.'
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const k = unitScale(v, ctx);
        const spin = spinAngle(frame, count, v, ctx);
        const roll = rollAngle(frame, v, ctx);
        const belt = beltMetrics(v, ctx);
        const slot = slotAt(index, count, spin, roll, belt, v);
        const aspect = cardAspectOf(ctx);
        const cam = cameraRef(v);
        const f = cam.dist / Math.max(cam.dist * 0.08, cam.dist - slot.point.z);
        const x = (slot.point.x - cam.panX) * f * k;
        const y = -(slot.point.y - cam.panY) * f * k;
        const u = rotateVectorByQuaternion(slot.quaternion, {
            x: 1,
            y: 0,
            z: 0
        });
        const w = rotateVectorByQuaternion(slot.quaternion, {
            x: 0,
            y: 1,
            z: 0
        });
        const ax = u.x, ay = -u.y;
        const bx = w.x, by = -w.y;
        const rotation = Math.atan2(ay, ax);
        const skewX = rotation - Math.atan2(-bx, by);
        const fade = viewFade(slot.point.z, frame, count, spin, roll, belt, v);
        const shade = shading(fade, v);
        return {
            x,
            y,
            scale: PLANE * k * Math.max(1, aspect) * f / BASE,
            scaleX: Math.hypot(ax, ay),
            scaleY: Math.hypot(bx, by),
            rotation,
            skewX,
            alpha: shade.alpha * facingAlpha(slot, cam, v),
            dim: shade.dim,
            depth: clamp(0.5 + slot.point.z / (2 * Math.max(1, slot.spanZ)), 0, 1)
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const k = unitScale(v, ctx);
        const spin = spinAngle(frame, count, v, ctx);
        const roll = rollAngle(frame, v, ctx);
        const belt = beltMetrics(v, ctx);
        const slot = slotAt(index, count, spin, roll, belt, v);
        const aspect = cardAspectOf(ctx);
        const cam = cameraRef(v);
        const fade = viewFade(slot.point.z, frame, count, spin, roll, belt, v);
        const shade = shading(fade, v);
        return {
            x: slot.point.x * k,
            y: -slot.point.y * k,
            z: slot.point.z * k,
            quaternion: slot.quaternion,
            scale: PLANE * k * Math.max(1, aspect) / BASE,
            alpha: shade.alpha * facingAlpha(slot, cam, v),
            dim: shade.dim
        };
    },
    camera: cameraFor
};
const spinnerVariants = [
    spinner,
    variant(spinner, 'spinner-02', 'Spinner 02', {
        motionRotation: 'rotation'
    }),
    variant(spinner, 'spinner-03', 'Spinner 03', {
        count: 32,
        axis: 'vertical',
        diameter: 500,
        rotateX: -60,
        rotateY: 60,
        rotateZ: 90,
        zoom: 50,
        perspective: 1500
    }),
    variant(spinner, 'spinner-04', 'Spinner 04', {
        count: 18,
        axis: 'vertical',
        rotateX: -18,
        rotateY: -4,
        offset: {
            x: 0,
            y: 7
        },
        perspective: 840
    }),
    variant(spinner, 'spinner-05', 'Spinner 05', {
        count: 32,
        perspective: 1000
    }),
    variant(spinner, 'spinner-06', 'Spinner 06', {
        count: 40,
        axis: 'vertical',
        diameter: 1000,
        rotateX: 20,
        zoom: 39
    }, undefined, {
        cardAspect: 4 / 3
    }),
    variant(spinner, 'hinge-01', 'Hinge 01', {
        count: 9,
        hinge: 282,
        rotateX: -45,
        rotateY: -45,
        zoom: 75
    }),
    variant(spinner, 'hinge-02', 'Hinge 02', {
        count: 9,
        hinge: 282,
        rotateX: -45,
        zoom: 75
    }),
    variant(spinner, 'hinge-03', 'Hinge 03', {
        count: 9,
        hinge: 282,
        rotateY: -30,
        zoom: 75
    }),
    variant(spinner, 'hinge-04', 'Hinge 04', {
        count: 12,
        hinge: 282,
        rotateY: -15,
        zoom: 75,
        perspective: 1345,
        offset: {
            x: 5,
            y: 0
        }
    }),
    variant(spinner, 'hinge-05', 'Hinge 05', {
        count: 12,
        hinge: 280,
        rotateX: -115,
        rotateY: -35,
        rotateZ: -15,
        zoom: 75,
        perspective: 1000
    }, {
        id: 'flow'
    }),
    variant(spinner, 'fan-01', 'Fan 01', {
        count: 12,
        direction: 'reverse',
        axis: 'vertical',
        fanRotation: 180,
        hinge: 75,
        rotateY: -60,
        rotateZ: -180,
        zoom: 125,
        perspective: 250,
        offset: {
            x: 16,
            y: 0
        },
        backface: 'hide'
    }, {
        id: 'smooth'
    }, {
        cardAspect: 4 / 5
    }),
    variant(spinner, 'fan-02', 'Fan 02', {
        count: 6,
        diameter: 50,
        zoom: 180,
        perspective: 150,
        offset: {
            x: 0,
            y: 34
        }
    }, undefined, {
        cardAspect: 4 / 5
    }),
    variant(spinner, 'fan-03', 'Fan 03', {
        count: 9,
        axis: 'vertical',
        diameter: 440,
        fade: 13,
        rotateX: -26,
        rotateY: 120,
        zoom: 127,
        perspective: 1000,
        offset: {
            x: -34,
            y: 5
        },
        backface: 'hide'
    }, undefined, {
        cardAspect: 4 / 5
    })
];

Object.assign(exports,{spinnerVariants});
},
"templates/stickers":(require,exports)=>{
const { variant }=require("templates/variant");
const { exactStickerVariants }=require("templates/stickersExact");
const BASE = 340;
const clamp01 = (n)=>Math.max(0, Math.min(1, n));
const smooth = (n)=>{
    const t = clamp01(n);
    return t * t * (3 - 2 * t);
};
const PEEL_FROM_OPTIONS = [
    'right',
    'top right',
    'top',
    'top left',
    'left',
    'bottom left',
    'bottom',
    'bottom right',
    'random'
];
const PEEL_FROM_DEGREES = {
    right: 0,
    'top right': 50,
    top: 90,
    'top left': 130,
    left: 180,
    'bottom left': 230,
    bottom: 270,
    'bottom right': 310
};
function randomDirectionTurn(from) {
    const token = from.startsWith('random:') ? from.slice('random:'.length) : '';
    let turn = 0;
    for(let i = 0; i < token.length; i++)turn = (turn * 33 + token.charCodeAt(i)) % 8;
    return turn;
}
function peelDirection(v, seed = 0, fallback = 45, legacyPeelWasDirection = false) {
    const from = String(v.peelFrom ?? '');
    if (from === 'random' || from.startsWith('random:')) {
        const directions = Object.values(PEEL_FROM_DEGREES);
        const seedStep = Math.round(seed * 97);
        return directions[(seedStep * 5 + 3 + randomDirectionTurn(from)) % directions.length];
    }
    if (PEEL_FROM_DEGREES[from] !== undefined) return PEEL_FROM_DEGREES[from];
    const legacy = Number(v.peel);
    if (legacyPeelWasDirection && Number.isFinite(legacy)) {
        return v.angle === 'random' ? (legacy + seed * 360) % 360 : legacy;
    }
    return fallback;
}
function localPeelDirection(v, rotation, seed = 0, fallback = 45, legacyPeelWasDirection = false) {
    const screenDirection = peelDirection(v, seed, fallback, legacyPeelWasDirection);
    return ((screenDirection - rotation * 180 / Math.PI) % 360 + 360) % 360;
}
function stickerBackColor(v) {
    const mode = String(v.backSide ?? v.backface ?? 'image');
    if (mode !== 'color' && mode !== 'sticker') return undefined;
    return String(v.backColor ?? v.stickerColor ?? '#000000');
}
const poster = {
    meta: {
        id: 'poster-01',
        name: 'Poster 01',
        group: 'Stickers',
        repeatAssets: true,
        engine: 'webgl',
        cardAspect: 4 / 5,
        isNew: true,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 1,
            max: 12,
            step: 1,
            default: 9
        },
        {
            key: 'cardSize',
            label: 'Size',
            type: 'slider',
            min: 50,
            max: 300,
            step: 1,
            default: 150
        },
        {
            key: 'cornerRadius',
            label: 'Corner',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%'
        },
        {
            key: 'roll',
            label: 'Roll',
            type: 'slider',
            min: -180,
            max: 180,
            step: 1,
            default: 0
        },
        {
            key: 'peelFrom',
            label: 'Peel From',
            type: 'direction',
            options: [
                ...PEEL_FROM_OPTIONS
            ],
            default: 'top right',
            description: 'Edge or corner where the sticker starts peeling.'
        },
        {
            key: 'curl',
            label: 'Curl',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 30,
            unit: '%'
        },
        {
            key: 'amount',
            label: 'Amount',
            type: 'toggle',
            options: [
                'normal',
                'random'
            ],
            default: 'normal'
        },
        {
            key: 'backSide',
            label: 'Back Side',
            type: 'toggle',
            options: [
                'image',
                'color'
            ],
            default: 'color',
            description: 'Repeat the image or use a solid color on the reverse.'
        },
        {
            key: 'backColor',
            label: 'Back Color',
            type: 'color',
            default: '#000000',
            visibleWhen: {
                key: 'backSide',
                equals: 'color'
            }
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%'
        },
        {
            key: 'speed',
            label: 'Speed',
            type: 'slider',
            min: 0.1,
            max: 3,
            step: 0.05,
            default: 1,
            unit: '×',
            section: 'Motion'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 125,
            advanced: true
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const seconds = frame / Math.max(1, ctx.totalFrames) * ctx.duration * Number(v.speed ?? 1);
        const interval = ctx.duration * 0.82 / Math.max(1, count);
        const start = (count - 1 - index) * interval;
        const peelDuration = Math.max(0.2, interval * 0.48);
        const progress = smooth((seconds - start) / peelDuration);
        const seed = (index * 73 + 19) % 97 / 97;
        const scatter = v.spread / 100 * ctx.width * 0.62;
        const rotation = (seed - 0.5) * 2 * Number(v.roll ?? 0) * Math.PI / 180;
        return {
            x: Math.cos(seed * Math.PI * 11) * scatter,
            y: Math.sin(seed * Math.PI * 11) * scatter,
            scale: v.cardSize / 150 * 650 / BASE,
            scaleY: 1,
            rotation,
            alpha: seconds < start + peelDuration ? 1 : 0,
            depth: index + progress
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const seconds = frame / Math.max(1, ctx.totalFrames) * ctx.duration * Number(v.speed ?? 1);
        const interval = ctx.duration * 0.82 / Math.max(1, count);
        const start = (count - 1 - index) * interval;
        const peelDuration = Math.max(0.2, interval * 0.48);
        const progress = smooth((seconds - start) / peelDuration);
        const active = seconds >= start && seconds < start + peelDuration;
        const seed = (index * 73 + 19) % 97 / 97;
        const scatter = v.spread / 100 * ctx.width * 0.62;
        const rotation = (seed - 0.5) * 2 * Number(v.roll ?? 0) * Math.PI / 180;
        const direction = localPeelDirection(v, rotation, seed, 45, true);
        const amount = v.amount === 'random' ? 0.72 + seed * 0.56 : 1;
        return {
            x: Math.cos(seed * Math.PI * 11) * scatter,
            y: Math.sin(seed * Math.PI * 11) * scatter,
            z: index * 0.9 + (active ? Math.sin(progress * Math.PI) * 45 : 0),
            rotationX: 0,
            rotationY: 0,
            rotationZ: rotation,
            cornerPeel: active ? progress : 0,
            peelAngle: Math.PI * 1.03 * progress * amount,
            peelDirection: direction,
            curl: active ? v.curl / 100 * 1.45 * Math.sin(progress * Math.PI) : 0,
            scale: v.cardSize / 150 * 650 / BASE,
            alpha: seconds < start + peelDuration ? 1 : 0,
            backfaceColor: stickerBackColor(v)
        };
    }
};
const STICKER_LAYOUT = [
    [
        -0.46,
        -0.30,
        -28
    ],
    [
        -0.58,
        0.77,
        0
    ],
    [
        0.88,
        0.34,
        -18
    ],
    [
        0.26,
        0.77,
        45
    ],
    [
        0.26,
        -0.16,
        -8
    ],
    [
        -0.68,
        -0.77,
        -32
    ],
    [
        -0.36,
        -0.46,
        12
    ],
    [
        -0.28,
        -0.84,
        -35
    ],
    [
        0.50,
        -0.76,
        0
    ],
    [
        0.82,
        -0.38,
        26
    ],
    [
        0.86,
        0.64,
        -24
    ],
    [
        -0.88,
        -0.12,
        10
    ],
    [
        -0.57,
        -0.08,
        -16
    ],
    [
        0.90,
        0.18,
        24
    ],
    [
        -0.16,
        0.12,
        8
    ],
    [
        0.04,
        -0.68,
        -42
    ],
    [
        0.52,
        0.28,
        14
    ]
];
function stickerPose(frame, index, count, v, ctx) {
    const seconds = frame / Math.max(1, ctx.totalFrames) * ctx.duration;
    const durationScale = ctx.duration / 36;
    const denominator = Math.max(1, count - 1);
    const enterStart = ctx.duration * 0.006 + index * (ctx.duration * 0.59 / denominator);
    const enterDuration = Math.max(0.18, 0.9 * durationScale);
    const exitStart = ctx.duration * 0.57 + (count - 1 - index) * (ctx.duration * 0.40 / denominator);
    const exitDuration = Math.max(0.18, 0.9 * durationScale);
    const entering = smooth((seconds - enterStart) / enterDuration);
    const exiting = smooth((seconds - exitStart) / exitDuration);
    const visible = seconds >= enterStart && seconds < exitStart + exitDuration;
    const travel = entering * (1 - exiting);
    const layout = STICKER_LAYOUT[index % STICKER_LAYOUT.length];
    const ring = Math.floor(index / STICKER_LAYOUT.length);
    const spread = Number(v.spread ?? 42) / 42 * (1 + ring * 0.08);
    const targetX = layout[0] * (ctx.width / 2) * spread;
    const targetY = layout[1] * (ctx.height / 2) * spread;
    const seed = (index * 73 + 19) % 97 / 97;
    const randomAmount = v.amount === 'random' ? 0.65 + seed * 0.7 : 1;
    const randomAngle = v.angle === 'random' ? (seed - 0.5) * ctx.width * 0.8 : 0;
    const offscreenY = -ctx.height * 0.72 - Number(v.cardSize ?? 50) * 3.2;
    const x = targetX * travel + randomAngle * (1 - travel);
    const y = offscreenY * (1 - travel) + targetY * travel;
    const roll = Number(v.roll ?? 90) * Math.PI / 180 * randomAmount * (1 - travel);
    const peel = Number(v.peel ?? 0) * Math.PI / 180 * randomAmount * (1 - travel);
    return {
        x,
        y,
        roll,
        peel,
        travel,
        seed,
        rotation: layout[2] * Math.PI / 180,
        curl: Number(v.curl ?? 15) / 100 * 0.38 * (index % 2 === 0 ? 1 : -1),
        scale: Number(v.cardSize ?? 50) / 50 * (225 / BASE),
        alpha: visible ? 1 : 0,
        depth: index + travel * 0.25
    };
}
const stickerScatter = {
    meta: {
        id: 'stickers-01',
        name: 'Stickers 01',
        group: 'Stickers',
        repeatAssets: true,
        engine: 'webgl',
        cardAspect: 1,
        isNew: true,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 1,
            max: 30,
            step: 1,
            default: 17
        },
        {
            key: 'cardSize',
            label: 'Size',
            type: 'slider',
            min: 20,
            max: 120,
            step: 1,
            default: 50
        },
        {
            key: 'cornerRadius',
            label: 'Corner',
            type: 'slider',
            min: 0,
            max: 50,
            step: 1,
            default: 20,
            unit: '%'
        },
        {
            key: 'roll',
            label: 'Roll',
            type: 'slider',
            min: 0,
            max: 180,
            step: 1,
            default: 90
        },
        {
            key: 'peel',
            label: 'Peel',
            type: 'slider',
            min: 0,
            max: 90,
            step: 1,
            default: 0,
            unit: '°'
        },
        {
            key: 'peelFrom',
            label: 'Peel From',
            type: 'direction',
            options: [
                ...PEEL_FROM_OPTIONS
            ],
            default: 'top',
            description: 'Side where each sticker rolls into place.'
        },
        {
            key: 'angle',
            label: 'Angle',
            type: 'toggle',
            options: [
                'normal',
                'random'
            ],
            default: 'normal'
        },
        {
            key: 'curl',
            label: 'Curl',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 15,
            unit: '%'
        },
        {
            key: 'amount',
            label: 'Amount',
            type: 'toggle',
            options: [
                'normal',
                'random'
            ],
            default: 'normal'
        },
        {
            key: 'backSide',
            label: 'Back Side',
            type: 'toggle',
            options: [
                'image',
                'color'
            ],
            default: 'image',
            description: 'Repeat the image or use a solid color on the reverse.'
        },
        {
            key: 'backColor',
            label: 'Back Color',
            type: 'color',
            default: '#000000',
            visibleWhen: {
                key: 'backSide',
                equals: 'color'
            }
        },
        {
            key: 'stroke',
            label: 'Stroke',
            type: 'slider',
            min: 0,
            max: 30,
            step: 1,
            default: 0
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 42,
            unit: '%'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 125,
            advanced: true
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const p = stickerPose(frame, index, count, v, ctx);
        return {
            x: p.x,
            y: p.y,
            scale: p.scale,
            scaleY: Math.max(0.03, Math.abs(Math.cos(p.roll))),
            rotation: p.rotation,
            alpha: p.alpha,
            depth: p.depth
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const p = stickerPose(frame, index, count, v, ctx);
        const direction = peelDirection(v, p.seed, 90);
        const radians = direction * Math.PI / 180;
        return {
            x: p.x,
            y: p.y,
            z: p.depth * 1.5,
            rotationX: Math.sin(radians) * p.roll,
            rotationY: -Math.cos(radians) * p.roll + p.peel,
            rotationZ: p.rotation,
            curl: p.curl,
            scale: p.scale,
            alpha: p.alpha,
            backfaceColor: stickerBackColor(v)
        };
    }
};
const STICKER_PEEL_LAYOUT = [
    [
        -1.08,
        -0.48,
        18
    ],
    [
        -0.60,
        0.78,
        0
    ],
    [
        1.05,
        -0.38,
        2
    ],
    [
        -1.08,
        0.24,
        -11
    ],
    [
        0.74,
        0.96,
        14
    ],
    [
        0.45,
        1.10,
        -8
    ],
    [
        -0.28,
        -0.82,
        -12
    ],
    [
        0.92,
        -0.82,
        4
    ],
    [
        0.23,
        -0.45,
        14
    ]
];
const STICKER_PEEL_DIRECTIONS = [
    120,
    310,
    140,
    40,
    230,
    130,
    310,
    230,
    230
];
function stickerPeelPose(frame, index, count, v, ctx) {
    const seconds = frame / Math.max(1, ctx.totalFrames) * ctx.duration;
    const phase = clamp01(seconds / Math.max(0.001, ctx.duration));
    const rise = smooth((phase - 0.25) / 0.25);
    const fall = 1 - smooth((phase - 0.5) / 0.25);
    const progress = Math.min(rise, fall);
    const active = progress > 0.001;
    const layout = STICKER_PEEL_LAYOUT[index % STICKER_PEEL_LAYOUT.length];
    const spread = Number(v.spread ?? 0) / 37;
    const seed = (index * 73 + 19) % 97 / 97;
    const amount = v.amount === 'random' ? 0.72 + seed * 0.56 : 1;
    const roll = Number(v.roll ?? 0);
    const rotation = layout[2] / 21 * roll * Math.PI / 180;
    const baseDirection = peelDirection(v, 0, 45);
    const direction = v.angle === 'random' ? (STICKER_PEEL_DIRECTIONS[index % STICKER_PEEL_DIRECTIONS.length] + baseDirection - 45 + 360) % 360 : baseDirection;
    return {
        x: layout[0] * (ctx.width / 2) * spread,
        y: layout[1] * (ctx.height / 2) * spread,
        rotation,
        progress,
        active,
        amount,
        peelDirection: direction,
        scale: Number(v.cardSize ?? 100) / 100 * (405 / BASE),
        depth: index + progress * 0.35
    };
}
const stickerPeel = {
    meta: {
        id: 'stickers-02',
        name: 'Stickers 02',
        group: 'Stickers',
        repeatAssets: true,
        engine: 'webgl',
        cardAspect: 1,
        isNew: true,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: [
        {
            key: 'count',
            label: 'Count',
            type: 'slider',
            min: 1,
            max: 30,
            step: 1,
            default: 9
        },
        {
            key: 'cardSize',
            label: 'Size',
            type: 'slider',
            min: 20,
            max: 120,
            step: 1,
            default: 100
        },
        {
            key: 'cornerRadius',
            label: 'Corner',
            type: 'slider',
            min: 0,
            max: 50,
            step: 1,
            default: 20,
            unit: '%'
        },
        {
            key: 'roll',
            label: 'Roll',
            type: 'slider',
            min: 0,
            max: 180,
            step: 1,
            default: 0
        },
        {
            key: 'peel',
            label: 'Peel',
            type: 'slider',
            min: 0,
            max: 180,
            step: 1,
            default: 50,
            unit: '°'
        },
        {
            key: 'peelFrom',
            label: 'Peel From',
            type: 'direction',
            options: [
                ...PEEL_FROM_OPTIONS
            ],
            default: 'top right',
            description: 'Edge or corner where the sticker starts peeling.'
        },
        {
            key: 'angle',
            label: 'Angle',
            type: 'toggle',
            options: [
                'normal',
                'random'
            ],
            default: 'normal',
            description: 'Use the selected edge on every sticker or vary the edge per sticker.'
        },
        {
            key: 'curl',
            label: 'Curl',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 15,
            unit: '%'
        },
        {
            key: 'amount',
            label: 'Amount',
            type: 'toggle',
            options: [
                'normal',
                'random'
            ],
            default: 'normal'
        },
        {
            key: 'backSide',
            label: 'Back Side',
            type: 'toggle',
            options: [
                'image',
                'color'
            ],
            default: 'image',
            description: 'Repeat the image or use a solid color on the reverse.'
        },
        {
            key: 'backColor',
            label: 'Back Color',
            type: 'color',
            default: '#000000',
            visibleWhen: {
                key: 'backSide',
                equals: 'color'
            }
        },
        {
            key: 'stroke',
            label: 'Stroke',
            type: 'slider',
            min: 0,
            max: 30,
            step: 1,
            default: 0
        },
        {
            key: 'spread',
            label: 'Spread',
            type: 'slider',
            min: 0,
            max: 100,
            step: 1,
            default: 0,
            unit: '%'
        },
        {
            key: 'perspective',
            label: 'Perspective',
            type: 'slider',
            min: 0,
            max: 200,
            step: 1,
            default: 125,
            advanced: true
        }
    ],
    transform: (frame, index, count, v, ctx)=>{
        const p = stickerPeelPose(frame, index, count, v, ctx);
        return {
            x: p.x,
            y: p.y,
            scale: p.scale,
            scaleY: 1,
            rotation: p.rotation,
            alpha: 1,
            depth: p.depth
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const p = stickerPeelPose(frame, index, count, v, ctx);
        return {
            x: p.x,
            y: p.y,
            z: index * 0.9 + p.progress * 2,
            rotationX: Math.sin(p.peelDirection * Math.PI / 180) * Number(v.roll ?? 0) * Math.PI / 180 * p.progress * 0.35,
            rotationY: -Math.cos(p.peelDirection * Math.PI / 180) * Number(v.roll ?? 0) * Math.PI / 180 * p.progress * 0.35,
            rotationZ: p.rotation,
            cornerPeel: p.active ? p.progress * 0.32 * p.amount : 0,
            peelAngle: (90 + Number(v.peel ?? 50)) * Math.PI / 180,
            peelDirection: p.peelDirection,
            peelSoftness: 0.94,
            curl: p.active ? Number(v.curl ?? 15) / 100 * 1.9 : 0,
            shadowStrength: p.active ? p.progress * 0.28 : 0,
            scale: p.scale,
            alpha: 1,
            backfaceColor: stickerBackColor(v)
        };
    }
};
const stickerVariants = [
    poster,
    variant(poster, 'poster-02', 'Poster 02', {
        peelFrom: 'bottom right',
        curl: 30
    }),
    variant(poster, 'poster-03', 'Poster 03', {
        peelFrom: 'random',
        curl: 15
    }),
    variant(poster, 'poster-04', 'Poster 04', {
        peelFrom: 'bottom',
        curl: 15
    }),
    variant(poster, 'poster-05', 'Poster 05', {
        peelFrom: 'right',
        curl: 15
    }),
    variant(poster, 'poster-06', 'Poster 06', {
        roll: 20,
        peelFrom: 'random',
        curl: 15,
        spread: 31
    }),
    ...exactStickerVariants
];

Object.assign(exports,{stickerVariants});
},
"templates/stickersExact":(require,exports)=>{
const { variant }=require("templates/variant");
const BASE = 340;
const DEG = Math.PI / 180;
const CAMERA_HALF_Y = Math.tan(45 * DEG / 2) * 4;
const clamp01 = (value)=>Math.max(0, Math.min(1, value));
const DIRECTIONS = [
    'right',
    'top right',
    'top',
    'top left',
    'left',
    'bottom left',
    'bottom',
    'bottom right',
    'random'
];
const DIRECTION_DEGREES = {
    right: 0,
    'top right': 50,
    top: 90,
    'top left': 130,
    left: 180,
    'bottom left': 230,
    bottom: 270,
    'bottom right': 310
};
const STICKER_01_POSITIONS = [
    [
        -0.2413,
        0.1746
    ],
    [
        -0.308,
        -0.5092
    ],
    [
        0.495,
        -0.345
    ],
    [
        0.1262,
        -0.5419
    ],
    [
        0.3905,
        -0.3543
    ],
    [
        0.4049,
        0.2363
    ],
    [
        0.2818,
        0.4595
    ],
    [
        -0.1692,
        0.5318
    ],
    [
        -0.2816,
        0.0702
    ],
    [
        -0.2619,
        0.3877
    ],
    [
        -0.3444,
        0.4613
    ],
    [
        -0.2188,
        -0.2364
    ],
    [
        0.1403,
        0.1105
    ],
    [
        0.5533,
        -0.1593
    ],
    [
        -0.5183,
        0.0609
    ],
    [
        0.4869,
        -0.1958
    ],
    [
        -0.2404,
        0.3034
    ]
];
const STICKER_03_POSITIONS = [
    [
        -0.719,
        0.4198
    ],
    [
        -0.3705,
        -0.427
    ],
    [
        0.6705,
        -0.0365
    ],
    [
        -0.6865,
        -0.164
    ],
    [
        0.4191,
        -0.6696
    ],
    [
        0.2718,
        -0.7959
    ],
    [
        0.5502,
        0.6491
    ],
    [
        -0.1556,
        0.4717
    ],
    [
        0.121,
        0.2959
    ]
];
function randomToken(value) {
    const text = String(value ?? '');
    const token = text.startsWith('random:') ? text.slice(7) : text === 'random' ? 'random' : '';
    const counter = Number.parseInt(token, 36);
    if (token && Number.isFinite(counter)) return counter >>> 0;
    let hash = 0;
    for(let i = 0; i < token.length; i++)hash = hash * 33 + token.charCodeAt(i) >>> 0;
    return hash;
}
function rng(seed, index) {
    let state = (Math.imul(seed >>> 0, 2654435761) ^ Math.imul(index + 1, 40503)) >>> 0;
    const next = ()=>{
        state |= 0;
        let value = Math.imul((state = state + 1831565813 | 0) ^ state >>> 15, 1 | state);
        value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
        return ((value ^ value >>> 14) >>> 0) / 4294967296;
    };
    return {
        roll: next(),
        angle: next(),
        pace: next(),
        action: next(),
        x: next(),
        y: next(),
        amount: next(),
        phase: next(),
        curl: next()
    };
}
function ease(name, value) {
    const t = clamp01(value);
    const normalized = name.toLowerCase();
    if (normalized === 'linear') return t;
    if (normalized === 'smooth') {
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }
    return 1 - Math.pow(1 - t, 3);
}
function triangle(phase, easing) {
    const p = phase - Math.floor(phase);
    return ease(easing, p < 0.5 ? 2 * p : 2 - 2 * p);
}
function direction(v, index, seed, fallback) {
    const from = String(v.peelFrom ?? '');
    const token = randomToken(from);
    const shiftedSeed = (seed ^ Math.imul(token, 2246822519)) >>> 0;
    const random = rng(shiftedSeed, index).angle;
    if (v.angle === 'random') return (random * 360 + token % 360) % 360;
    if (from === 'random' || from.startsWith('random:')) {
        const values = Object.values(DIRECTION_DEGREES);
        return values[(index + token) % values.length];
    }
    return DIRECTION_DEGREES[from] ?? fallback;
}
function reverseColor(v) {
    return String(v.backSide ?? 'color') === 'color' ? String(v.backColor ?? '#FFFFFF') : undefined;
}
function screenPosition(authored, spread, authoredSpread, ctx) {
    if (!authored || spread <= 0) return {
        x: 0,
        y: 0
    };
    const unit = ctx.height / (2 * CAMERA_HALF_Y);
    const scale = spread / Math.max(0.001, authoredSpread);
    return {
        x: authored[0] * unit * scale,
        y: -authored[1] * unit * scale
    };
}
function cardScale(cardSize, ctx) {
    const worldSize = Math.max(0.01, cardSize / 100);
    return worldSize * ctx.height / (2 * CAMERA_HALF_Y) / BASE;
}
function schedule(count, travel, seed, loopDuration) {
    const cards = Array.from({
        length: Math.max(1, count)
    }, (_, index)=>index).filter((index)=>index !== 0);
    cards.sort((a, b)=>travel === 'out' ? b - a : a - b);
    const order = {};
    cards.forEach((card, index)=>{
        order[card] = index;
    });
    const baseAction = Math.max(0.01, loopDuration / 2 - (Math.max(1, count) - 1));
    const starts = [];
    const actions = [];
    let duration = 0.001;
    for(let slot = 0; slot < cards.length; slot++){
        const random = rng(seed, cards[slot]);
        actions[slot] = Math.max(0.001, baseAction * (0.5 + random.action));
        starts[slot] = slot === 0 ? 0 : starts[slot - 1] + (0.35 + 1.3 * random.pace);
        duration = Math.max(duration, starts[slot] + actions[slot]);
    }
    return {
        order,
        starts,
        actions,
        duration
    };
}
function transitionPose(frame, index, count, v, ctx) {
    const firstSeed = 1;
    const secondSeed = (firstSeed ^ 2654435769) >>> 0;
    const incoming = schedule(count, 'in', firstSeed, ctx.duration);
    const outgoing = schedule(count, 'out', secondSeed, ctx.duration);
    const sceneDuration = incoming.duration + outgoing.duration;
    const clock = frame / Math.max(1, ctx.totalFrames) * sceneDuration;
    const second = clock >= incoming.duration;
    const current = second ? outgoing : incoming;
    const localClock = second ? clock - incoming.duration : clock;
    const travel = second ? 'out' : 'in';
    const activeSeed = second ? secondSeed : firstSeed;
    const authored = STICKER_01_POSITIONS[index % STICKER_01_POSITIONS.length];
    const pos = screenPosition(authored, Number(v.spread ?? 42), 42, ctx);
    const random = rng(firstSeed, index);
    const worldSize = Math.max(0.01, Number(v.cardSize ?? 50) / 100);
    const peelDirection = direction(v, index, activeSeed, 0);
    const radians = peelDirection * DEG;
    const dx = Math.cos(radians);
    const dy = Math.sin(radians);
    const maxProjection = worldSize * (Math.abs(dx) + Math.abs(dy)) / 2;
    const curlWorld = Math.max(0.0001, Number(v.curl ?? 15) / 100);
    let motion = 0;
    if (index !== 0) {
        const slot = current.order[index];
        const progress = clamp01((localClock - current.starts[slot]) / current.actions[slot]);
        motion = travel === 'out' ? ease('Natural', progress) : ease('Natural', 1 - progress);
    }
    const aspect = Math.max(0.0001, ctx.width / ctx.height);
    const halfX = CAMERA_HALF_Y * aspect;
    const offscreen = -(Math.abs(halfX * dx) + Math.abs(CAMERA_HALF_Y * dy) + 2 * curlWorld + 0.15) - (authored[0] * dx + authored[1] * dy);
    const frontWorld = maxProjection + (offscreen - maxProjection) * motion;
    return {
        x: pos.x,
        y: pos.y,
        z: index * 0.0025,
        rotation: (2 * random.roll - 1) * Number(v.roll ?? 90) * DEG,
        direction: peelDirection,
        front: frontWorld / worldSize,
        radius: curlWorld / worldSize,
        scale: cardScale(Number(v.cardSize ?? 50), ctx)
    };
}
function idlePose(frame, index, v, ctx) {
    const random = rng(1, index);
    const phase = frame / Math.max(1, ctx.totalFrames);
    const pulse = triangle(phase, 'smooth');
    const cardSize = Number(v.cardSize ?? 100);
    const worldSize = Math.max(0.01, cardSize / 100);
    const peelDirection = direction(v, index, 1, 50);
    const radians = peelDirection * DEG;
    const maxProjection = worldSize * (Math.abs(Math.cos(radians)) + Math.abs(Math.sin(radians))) / 2;
    const curlWorld = Math.max(0.0001, Number(v.curl ?? 15) / 100);
    const fixedAmount = Math.max(0, Number(v.peelAmount ?? 30) / 100);
    const amount = v.amount === 'random' ? 0.15 + (Math.max(0.15, fixedAmount) - 0.15) * Math.pow(random.amount, 0.35) : fixedAmount;
    const frontWorld = maxProjection + (-maxProjection - Math.PI * curlWorld - maxProjection) * amount * pulse;
    const spread = Number(v.spread ?? 0);
    const authored = STICKER_03_POSITIONS[index % STICKER_03_POSITIONS.length];
    const pos = screenPosition(authored, spread, 37, ctx);
    return {
        x: pos.x,
        y: pos.y,
        z: index * 0.0025,
        rotation: (2 * random.roll - 1) * Number(v.roll ?? 0) * DEG,
        direction: peelDirection,
        front: frontWorld / worldSize,
        radius: curlWorld / worldSize,
        scale: cardScale(cardSize, ctx)
    };
}
const sharedControls = [
    {
        key: 'count',
        label: 'Count',
        type: 'slider',
        min: 1,
        max: 30,
        step: 1,
        default: 1
    },
    {
        key: 'cardSize',
        label: 'Size',
        type: 'slider',
        min: 20,
        max: 120,
        step: 1,
        default: 100
    },
    {
        key: 'cornerRadius',
        label: 'Corner',
        type: 'slider',
        min: 0,
        max: 50,
        step: 1,
        default: 20,
        unit: '%'
    },
    {
        key: 'roll',
        label: 'Roll',
        type: 'slider',
        min: 0,
        max: 180,
        step: 1,
        default: 0,
        unit: '°'
    },
    {
        key: 'peelFrom',
        label: 'Peel From',
        type: 'direction',
        options: [
            ...DIRECTIONS
        ],
        default: 'top right',
        description: 'Choose the edge or corner where the sticker starts to detach.'
    },
    {
        key: 'angle',
        label: 'Angle',
        type: 'toggle',
        options: [
            'normal',
            'random'
        ],
        default: 'normal',
        description: 'Normal uses the selected side; Random gives each sticker its own direction.'
    },
    {
        key: 'peelAmount',
        label: 'Peel',
        type: 'slider',
        min: 0,
        max: 100,
        step: 1,
        default: 30,
        unit: '%'
    },
    {
        key: 'curl',
        label: 'Curl',
        type: 'slider',
        min: 1,
        max: 100,
        step: 1,
        default: 15,
        unit: '%'
    },
    {
        key: 'amount',
        label: 'Amount',
        type: 'toggle',
        options: [
            'normal',
            'random'
        ],
        default: 'normal'
    },
    {
        key: 'backSide',
        label: 'Back Side',
        type: 'toggle',
        options: [
            'image',
            'color'
        ],
        default: 'color',
        description: 'The color is rendered on the reverse, behind the image.'
    },
    {
        key: 'backColor',
        label: 'Back Color',
        type: 'color',
        default: '#FFFFFF',
        visibleWhen: {
            key: 'backSide',
            equals: 'color'
        }
    },
    {
        key: 'stroke',
        label: 'Stroke',
        type: 'slider',
        min: 0,
        max: 30,
        step: 1,
        default: 0
    },
    {
        key: 'spread',
        label: 'Spread',
        type: 'slider',
        min: 0,
        max: 100,
        step: 1,
        default: 0,
        unit: '%'
    },
    {
        key: 'perspective',
        label: 'Perspective',
        type: 'slider',
        min: 0,
        max: 200,
        step: 1,
        default: 125,
        advanced: true
    }
];
const sticker01 = {
    meta: {
        id: 'stickers-01',
        name: 'Stickers 01',
        group: 'Stickers',
        repeatAssets: true,
        engine: 'webgl',
        cardAspect: 1,
        isNew: true,
        defaultEasing: {
            id: 'custom',
            bezier: [
                0.8,
                0,
                0.2,
                1
            ]
        }
    },
    controls: sharedControls.map((control)=>{
        const defaults = {
            count: 17,
            cardSize: 50,
            roll: 90,
            peelFrom: 'right',
            angle: 'normal',
            curl: 15,
            backSide: 'color',
            backColor: '#FFFFFF',
            spread: 42
        };
        return defaults[control.key] !== undefined ? {
            ...control,
            default: defaults[control.key]
        } : control;
    }),
    transform: (frame, index, count, v, ctx)=>{
        const pose = transitionPose(frame, index, count, v, ctx);
        return {
            x: pose.x,
            y: pose.y,
            rotation: pose.rotation,
            scale: pose.scale,
            alpha: 1,
            depth: pose.z
        };
    },
    transform3d: (frame, index, count, v, ctx)=>{
        const pose = transitionPose(frame, index, count, v, ctx);
        return {
            x: pose.x,
            y: pose.y,
            z: pose.z,
            rotationX: 0,
            rotationY: 0,
            rotationZ: pose.rotation,
            stickerPeelFront: pose.front,
            stickerCurlRadius: pose.radius,
            peelDirection: pose.direction,
            scale: pose.scale,
            alpha: 1,
            backfaceColor: reverseColor(v)
        };
    }
};
const sticker02 = {
    meta: {
        id: 'stickers-02',
        name: 'Stickers 02',
        group: 'Stickers',
        repeatAssets: true,
        engine: 'webgl',
        cardAspect: 1,
        isNew: true,
        defaultEasing: {
            id: 'smooth'
        }
    },
    controls: sharedControls,
    transform: (frame, index, _count, v, ctx)=>{
        const pose = idlePose(frame, index, v, ctx);
        return {
            x: pose.x,
            y: pose.y,
            rotation: pose.rotation,
            scale: pose.scale,
            alpha: 1,
            depth: pose.z
        };
    },
    transform3d: (frame, index, _count, v, ctx)=>{
        const pose = idlePose(frame, index, v, ctx);
        return {
            x: pose.x,
            y: pose.y,
            z: pose.z,
            rotationX: 0,
            rotationY: 0,
            rotationZ: pose.rotation,
            stickerPeelFront: pose.front,
            stickerCurlRadius: pose.radius,
            peelDirection: pose.direction,
            scale: pose.scale,
            alpha: 1,
            backfaceColor: reverseColor(v)
        };
    }
};
const exactStickerVariants = [
    sticker01,
    sticker02,
    variant(sticker02, 'stickers-03', 'Stickers 03', {
        count: 9,
        roll: 21,
        peelFrom: 'top right',
        angle: 'random',
        spread: 37
    })
];

Object.assign(exports,{exactStickerVariants});
}};const ready={};function load(id){if(!ready[id]){ready[id]={};modules[id](load,ready[id]);}return ready[id]}root.MotionUpstream={...load("templates/index"),resolveEasing:load("lib/easing").resolveEasing};})(globalThis);