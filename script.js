
// ========================================
// KOKINA PROJESI
// Animasyonlu yeni yil cicegi
// ========================================

const svg = document.getElementById("kokina");
const stems = document.getElementById("stems");
const leaves = document.getElementById("leaves");
const berries = document.getElementById("berries");
const ribbon = document.getElementById("ribbon");
const stars = document.getElementById("stars");

const NS = "http://www.w3.org/2000/svg";

// 1. SVG ELEMANI OLUSTURMA

function createSVG(tag, attributes, parent) {
    const element = document.createElementNS(NS, tag);

    for (const key in attributes) {
        element.setAttribute(key, attributes[key]);
    }

    parent.appendChild(element);
    return element;
}

// 2. YILDIZLI ARKA PLAN

for (let i = 0; i < 250; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";

    const size = 1 + Math.random() * 4;

    star.style.width = size + "px";
    star.style.height = size + "px";

    stars.appendChild(star);
}

// 3. RENK GECISLERI

const defs = createSVG("defs", {}, svg);

function createGradient(id, colors) {
    const gradient = createSVG("radialGradient", {
        id: id,
        cx: "30%",
        cy: "25%",
        r: "80%"
    }, defs);

    colors.forEach((color, index) => {
        createSVG("stop", {
            offset: index / (colors.length - 1) * 100 + "%",
            "stop-color": color
        }, gradient);
    });
}

createGradient("leafGradient", [
    "#78a65b",
    "#326b3e",
    "#12391e"
]);

createGradient("berryGradient", [
    "#ff9385",
    "#d51c35",
    "#700917"
]);

createGradient("goldGradient", [
    "#fff0b3",
    "#d4a94e",
    "#916019"
]);

// 4. ANIMASYON FONKSIYONU

function animate(element, delay) {
    element.classList.add("grow");
    element.style.animationDelay = delay + "s";
}

// 5. KOKINA YAPRAKLARI

function createLeaf(x, y, angle, size, delay) {

    const group = createSVG("g", {
        transform: `translate(${x} ${y}) rotate(${angle}) scale(${size})`
    }, leaves);

    const inner = createSVG("g", {}, group);

    createSVG("path", {
        d: "M0 0 Q-38 -20 0 -88 Q38 -20 0 0 Z",
        fill: "url(#leafGradient)",
        stroke: "#56894a",
        "stroke-width": "0.8"
    }, inner);

    // Yaprak damari

    createSVG("path", {
        d: "M0 0 Q-3 -40 0 -80",
        fill: "none",
        stroke: "#a3bf76",
        "stroke-width": "1.2",
        opacity: "0.65"
    }, inner);

    for (let i = 1; i <= 4; i++) {
        const yy = -i * 15;

        createSVG("path", {
            d: `M0 ${yy} L-15 ${yy - 12}
                M0 ${yy} L15 ${yy - 12}`,
            stroke: "#8eb36b",
            "stroke-width": "0.6",
            opacity: "0.5",
            fill: "none"
        }, inner);
    }

    animate(inner, delay);
}

// 6. KOKINA DALLARI

const branches = [
    { x: 60, y: 220 },
    { x: 85, y: 165 },
    { x: 110, y: 110 },
    { x: 145, y: 80 },
    { x: 185, y: 55 },
    { x: 220, y: 40 },
    { x: 250, y: 32 },
    { x: 280, y: 40 },
    { x: 315, y: 55 },
    { x: 355, y: 80 },
    { x: 390, y: 110 },
    { x: 415, y: 165 },
    { x: 440, y: 220 }
];

branches.forEach((branch, index) => {

    const baseX = 250;
    const baseY = 465;

    const stem = createSVG("path", {
        d: `M${baseX} ${baseY} L${branch.x} ${branch.y}`,
        stroke: "#62884a",
        "stroke-width": "4",
        "stroke-linecap": "round",
        fill: "none"
    }, stems);

    animate(stem, index * 0.08);

    // Her dalin sag ve sol yapraklari

    for (let j = 1; j <= 7; j++) {

        const t = j / 8;

        const x = baseX + (branch.x - baseX) * t;
        const y = baseY + (branch.y - baseY) * t;

        const angle = Math.atan2(
            branch.x - baseX,
            baseY - branch.y
        ) * 180 / Math.PI;

        const size = 1 - j * 0.045;
        const delay = 0.6 + j * 0.35 + index * 0.08;

        createLeaf(x, y, angle - 50, size, delay);
        createLeaf(x, y, angle + 50, size, delay + 0.1);
    }

    createLeaf(
        branch.x,
        branch.y + 20,
        0,
        0.70,
        2.7 + index * 0.06
    );

    createLeaf(
        branch.x - 8,
        branch.y + 28,
        -20,
        0.52,
        2.8 + index * 0.06
    );

    createLeaf(
        branch.x + 8,
        branch.y + 28,
        20,
        0.52,
        2.9 + index * 0.06
    );
});

// 7. KIRMIZI KOKINA MEYVELERI

function createBerryCluster(x, y, delay) {

    const clusterGroup = createSVG("g", {
        class: "berry-shine"
    }, berries);

    const positions = [
        [-18, -14],
        [-5, -22],
        [10, -22],
        [22, -10],
        [-24, 4],
        [-10, -2],
        [6, -2],
        [22, 6],
        [-16, 18],
        [0, 16],
        [16, 18],
        [0, 0]
    ];

    positions.forEach((position, index) => {

        const berry = createSVG("circle", {
            cx: x + position[0],
            cy: y + position[1],
            r: 12 + Math.random() * 4,
            fill: "url(#berryGradient)",
            stroke: "#a31324",
            "stroke-width": "0.9"
        }, berries);

        animate(berry, delay + index * 0.08);
    });
}

const clusters = [
    [95, 185],
    [125, 140],
    [165, 105],
    [205, 82],
    [250, 72],
    [295, 82],
    [335, 105],
    [375, 140],
    [405, 185],
    [130, 255],
    [180, 225],
    [250, 205],
    [320, 225],
    [370, 255],
    [175, 315],
    [225, 295],
    [285, 295],
    [335, 315]
];

clusters.forEach((cluster, index) => {
    createBerryCluster(
        cluster[0],
        cluster[1],
        3 + index * 0.12
    );
});

// 8. ALTIN RENKLI KURDELE

const ribbonWrapper = createSVG("g", { class: "ribbon-shine" }, ribbon);
const bow = createSVG("g", {}, ribbonWrapper);

// Sol kurdele

createSVG("path", {
    d: "M250 465 C100 365 100 510 250 475 Z",
    fill: "url(#goldGradient)",
    stroke: "#f5d58a",
    "stroke-width": "2.4"
}, bow);

// Sag kurdele

createSVG("path", {
    d: "M250 465 C400 365 400 510 250 475 Z",
    fill: "url(#goldGradient)",
    stroke: "#f5d58a",
    "stroke-width": "2.4"
}, bow);

// Kurdele uclari

createSVG("path", {
    d: "M245 470 Q210 520 180 565 L220 550 L235 575 L260 470 Z",
    fill: "url(#goldGradient)",
    stroke: "#f5d58a"
}, bow);

createSVG("path", {
    d: "M255 470 Q290 520 320 565 L280 550 L265 575 L240 470 Z",
    fill: "url(#goldGradient)",
    stroke: "#f5d58a"
}, bow);

// Kurdele dugumu

createSVG("ellipse", {
    cx: 250,
    cy: 470,
    rx: 20,
    ry: 15,
    fill: "url(#goldGradient)",
    stroke: "#ffe5a0",
    "stroke-width": "2.4"
}, bow);

animate(bow, 4.8);

console.log("KOKINA basariyla olusturuldu!");
