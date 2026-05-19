import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Points,
  PointsMaterial,
  RingGeometry,
  Scene,
  Sprite,
  SpriteMaterial,
  WebGLRenderer
} from "three";

const PAGE_PRESETS = {
  landing: {
    mode: "intro",
    particleCount: 68,
    particleColor: 0xe9f5ff,
    rainCount: 8,
    rainOpacity: 0.08,
    glows: [
      { x: 0.18, y: 0.18, scale: 0.28, color: 0xd9e9ff, opacity: 0.16, pulse: 0.12 },
      { x: 0.82, y: 0.26, scale: 0.24, color: 0x9fe9ff, opacity: 0.14, pulse: 0.18 },
      { x: 0.52, y: 0.84, scale: 0.42, color: 0xc8ddff, opacity: 0.1, pulse: 0.08 }
    ],
    ribbons: [
      { y: 0.18, amplitude: 0.018, color: 0xf4fbff, opacity: 0.12, speed: 0.6 },
      { y: 0.78, amplitude: 0.015, color: 0xcde4ff, opacity: 0.12, speed: 0.44 }
    ]
  },
  "auth-login": {
    mode: "intro",
    particleCount: 60,
    particleColor: 0xe9f5ff,
    rainCount: 8,
    rainOpacity: 0.08,
    glows: [
      { x: 0.16, y: 0.18, scale: 0.24, color: 0xddeaff, opacity: 0.16, pulse: 0.1 },
      { x: 0.86, y: 0.32, scale: 0.22, color: 0xa7e9ff, opacity: 0.14, pulse: 0.14 }
    ],
    ribbons: [{ y: 0.8, amplitude: 0.016, color: 0xd9e9ff, opacity: 0.12, speed: 0.4 }]
  },
  "auth-signup": {
    mode: "intro",
    particleCount: 60,
    particleColor: 0xe9f5ff,
    rainCount: 8,
    rainOpacity: 0.08,
    glows: [
      { x: 0.18, y: 0.2, scale: 0.24, color: 0xddeaff, opacity: 0.16, pulse: 0.1 },
      { x: 0.84, y: 0.32, scale: 0.22, color: 0xa7e9ff, opacity: 0.14, pulse: 0.14 }
    ],
    ribbons: [{ y: 0.8, amplitude: 0.016, color: 0xd9e9ff, opacity: 0.12, speed: 0.4 }]
  },
  dashboard: {
    mode: "home",
    particleCount: 92,
    particleColor: 0xeef8ff,
    rainCount: 14,
    rainOpacity: 0.1,
    glows: [
      { x: 0.2, y: 0.18, scale: 0.26, color: 0xdceaff, opacity: 0.15, pulse: 0.14 },
      { x: 0.84, y: 0.28, scale: 0.22, color: 0x88e6ff, opacity: 0.16, pulse: 0.22 },
      { x: 0.5, y: 0.8, scale: 0.48, color: 0xa8cfff, opacity: 0.08, pulse: 0.08 }
    ],
    ribbons: [
      { y: 0.18, amplitude: 0.014, color: 0xf3fbff, opacity: 0.1, speed: 0.5 },
      { y: 0.42, amplitude: 0.018, color: 0xd2e8ff, opacity: 0.08, speed: 0.42 },
      { y: 0.86, amplitude: 0.015, color: 0xc2dcff, opacity: 0.12, speed: 0.34 }
    ]
  },
  calm: {
    mode: "focus",
    particleCount: 82,
    particleColor: 0xf3fbff,
    rainCount: 12,
    rainOpacity: 0.1,
    glows: [
      { x: 0.16, y: 0.22, scale: 0.22, color: 0xe2eeff, opacity: 0.12, pulse: 0.1 },
      { x: 0.84, y: 0.24, scale: 0.22, color: 0xb8efff, opacity: 0.12, pulse: 0.18 },
      { x: 0.5, y: 0.48, scale: 0.32, color: 0xc5dbff, opacity: 0.1, pulse: 0.08 }
    ],
    ribbons: [
      { y: 0.14, amplitude: 0.014, color: 0xf4fbff, opacity: 0.1, speed: 0.46 },
      { y: 0.88, amplitude: 0.016, color: 0xcadfff, opacity: 0.12, speed: 0.36 }
    ]
  },
  breathing: {
    mode: "breathing",
    particleCount: 44,
    particleColor: 0xf6fdff,
    particleStyle: "snow",
    particleSize: 4.2,
    particleOpacity: 0.34,
    rainCount: 0,
    glows: [
      { x: 0.16, y: 0.18, scale: 0.24, color: 0xdce8ff, opacity: 0.12, pulse: 0.12 },
      { x: 0.84, y: 0.18, scale: 0.24, color: 0x8ae8ff, opacity: 0.12, pulse: 0.2 },
      { x: 0.5, y: 0.42, scale: 0.56, color: 0x9fe5ff, opacity: 0.16, pulse: 0.24 }
    ],
    ribbons: [
      { y: 0.28, amplitude: 0.014, color: 0xf8fdff, opacity: 0.14, speed: 0.44 },
      { y: 0.88, amplitude: 0.014, color: 0xcfe3ff, opacity: 0.12, speed: 0.28 }
    ],
    focusOrb: {
      x: 0.5,
      y: 0.42,
      baseScale: 0.32
    }
  },
  progress: {
    mode: "journal",
    particleCount: 72,
    particleColor: 0xeff8ff,
    rainCount: 10,
    rainOpacity: 0.08,
    glows: [
      { x: 0.16, y: 0.18, scale: 0.22, color: 0xd6e6ff, opacity: 0.12, pulse: 0.1 },
      { x: 0.84, y: 0.3, scale: 0.22, color: 0xaceaff, opacity: 0.12, pulse: 0.18 }
    ],
    ribbons: [
      { y: 0.16, amplitude: 0.014, color: 0xf6fbff, opacity: 0.1, speed: 0.42 },
      { y: 0.88, amplitude: 0.014, color: 0xc7deff, opacity: 0.12, speed: 0.34 }
    ]
  },
  contacts: {
    mode: "support",
    particleCount: 66,
    particleColor: 0xf2fbff,
    rainCount: 9,
    rainOpacity: 0.08,
    glows: [
      { x: 0.18, y: 0.2, scale: 0.22, color: 0xd9e8ff, opacity: 0.12, pulse: 0.1 },
      { x: 0.84, y: 0.28, scale: 0.2, color: 0x9ce8ff, opacity: 0.12, pulse: 0.14 }
    ],
    ribbons: [{ y: 0.86, amplitude: 0.014, color: 0xc7ddff, opacity: 0.12, speed: 0.34 }]
  },
  "support-circle": {
    mode: "support",
    particleCount: 58,
    particleColor: 0xf3fbff,
    rainCount: 5,
    rainOpacity: 0.05,
    glows: [
      { x: 0.18, y: 0.18, scale: 0.2, color: 0xd9e8ff, opacity: 0.1, pulse: 0.1 },
      { x: 0.82, y: 0.24, scale: 0.18, color: 0xaeeeff, opacity: 0.1, pulse: 0.14 }
    ],
    ribbons: [{ y: 0.86, amplitude: 0.013, color: 0xcce0ff, opacity: 0.1, speed: 0.3 }]
  },
  settings: {
    mode: "journal",
    particleCount: 64,
    particleColor: 0xf2fbff,
    rainCount: 8,
    rainOpacity: 0.07,
    glows: [
      { x: 0.16, y: 0.2, scale: 0.2, color: 0xd8e8ff, opacity: 0.12, pulse: 0.1 },
      { x: 0.82, y: 0.3, scale: 0.2, color: 0xa8e8ff, opacity: 0.1, pulse: 0.16 }
    ],
    ribbons: [{ y: 0.84, amplitude: 0.014, color: 0xc7ddff, opacity: 0.12, speed: 0.3 }]
  },
  grounding: {
    mode: "focus",
    particleCount: 58,
    particleColor: 0xf6fdff,
    rainCount: 8,
    rainOpacity: 0.08,
    glows: [
      { x: 0.18, y: 0.18, scale: 0.2, color: 0xdbe7ff, opacity: 0.12, pulse: 0.08 },
      { x: 0.82, y: 0.32, scale: 0.2, color: 0xb7ebff, opacity: 0.1, pulse: 0.14 }
    ],
    ribbons: [{ y: 0.86, amplitude: 0.013, color: 0xd0e2ff, opacity: 0.12, speed: 0.28 }]
  },
  "thought-dump": {
    mode: "focus",
    particleCount: 58,
    particleColor: 0xf6fdff,
    rainCount: 8,
    rainOpacity: 0.08,
    glows: [
      { x: 0.18, y: 0.18, scale: 0.2, color: 0xdbe7ff, opacity: 0.12, pulse: 0.08 },
      { x: 0.82, y: 0.32, scale: 0.2, color: 0xb7ebff, opacity: 0.1, pulse: 0.14 }
    ],
    ribbons: [{ y: 0.86, amplitude: 0.013, color: 0xd0e2ff, opacity: 0.12, speed: 0.28 }]
  },
  "sand-therapy": {
    mode: "reflection",
    particleCount: 42,
    particleColor: 0xf8fbff,
    rainCount: 0,
    glows: [
      { x: 0.2, y: 0.18, scale: 0.18, color: 0xe6ecff, opacity: 0.08, pulse: 0.08 },
      { x: 0.8, y: 0.2, scale: 0.16, color: 0xcff3ff, opacity: 0.08, pulse: 0.12 },
      { x: 0.5, y: 0.82, scale: 0.28, color: 0xffefda, opacity: 0.06, pulse: 0.08 }
    ],
    ribbons: [{ y: 0.9, amplitude: 0.011, color: 0xe6ddcf, opacity: 0.07, speed: 0.22 }]
  },
  feedback: {
    mode: "reflection",
    particleCount: 66,
    particleColor: 0xf2fbff,
    rainCount: 10,
    rainOpacity: 0.08,
    glows: [
      { x: 0.18, y: 0.18, scale: 0.2, color: 0xdbe7ff, opacity: 0.12, pulse: 0.08 },
      { x: 0.82, y: 0.3, scale: 0.2, color: 0xb8ebff, opacity: 0.1, pulse: 0.14 }
    ],
    ribbons: [{ y: 0.86, amplitude: 0.013, color: 0xd0e2ff, opacity: 0.12, speed: 0.28 }]
  },
  crisis: {
    mode: "support",
    particleCount: 56,
    particleColor: 0xf2fbff,
    rainCount: 6,
    rainOpacity: 0.06,
    glows: [
      { x: 0.16, y: 0.2, scale: 0.18, color: 0xd6e4ff, opacity: 0.1, pulse: 0.06 },
      { x: 0.82, y: 0.28, scale: 0.18, color: 0xa0dfff, opacity: 0.08, pulse: 0.1 }
    ],
    ribbons: [{ y: 0.86, amplitude: 0.012, color: 0xc7dbff, opacity: 0.1, speed: 0.24 }]
  }
};

const CONSTELLATION_PRESETS = {
  intro: [
    {
      points: [
        { x: 0.12, y: 0.16 },
        { x: 0.17, y: 0.12 },
        { x: 0.23, y: 0.16 },
        { x: 0.28, y: 0.1 }
      ],
      links: [[0, 1], [1, 2], [2, 3]],
      opacity: 0.08,
      scale: 0.0115
    },
    {
      points: [
        { x: 0.72, y: 0.14 },
        { x: 0.78, y: 0.11 },
        { x: 0.84, y: 0.14 },
        { x: 0.9, y: 0.1 }
      ],
      links: [[0, 1], [1, 2], [2, 3]],
      opacity: 0.08,
      scale: 0.0115
    }
  ],
  home: [
    {
      points: [
        { x: 0.11, y: 0.22 },
        { x: 0.16, y: 0.18 },
        { x: 0.22, y: 0.2 },
        { x: 0.26, y: 0.14 }
      ],
      links: [[0, 1], [1, 2], [2, 3]],
      opacity: 0.08,
      scale: 0.011
    },
    {
      points: [
        { x: 0.76, y: 0.22 },
        { x: 0.81, y: 0.18 },
        { x: 0.87, y: 0.22 },
        { x: 0.92, y: 0.17 }
      ],
      links: [[0, 1], [1, 2], [2, 3]],
      opacity: 0.08,
      scale: 0.011
    }
  ],
  focus: [
    {
      points: [
        { x: 0.12, y: 0.14 },
        { x: 0.17, y: 0.1 },
        { x: 0.23, y: 0.14 }
      ],
      links: [[0, 1], [1, 2]],
      opacity: 0.08,
      scale: 0.011
    },
    {
      points: [
        { x: 0.78, y: 0.14 },
        { x: 0.83, y: 0.1 },
        { x: 0.89, y: 0.14 }
      ],
      links: [[0, 1], [1, 2]],
      opacity: 0.08,
      scale: 0.011
    }
  ],
  breathing: [
    {
      points: [
        { x: 0.16, y: 0.12 },
        { x: 0.22, y: 0.09 },
        { x: 0.28, y: 0.12 },
        { x: 0.34, y: 0.08 }
      ],
      links: [[0, 1], [1, 2], [2, 3]],
      opacity: 0.08,
      scale: 0.012
    },
    {
      points: [
        { x: 0.66, y: 0.1 },
        { x: 0.72, y: 0.13 },
        { x: 0.78, y: 0.09 },
        { x: 0.84, y: 0.12 }
      ],
      links: [[0, 1], [1, 2], [2, 3]],
      opacity: 0.08,
      scale: 0.012
    }
  ],
  journal: [
    {
      points: [
        { x: 0.12, y: 0.16 },
        { x: 0.18, y: 0.13 },
        { x: 0.24, y: 0.16 },
        { x: 0.3, y: 0.12 }
      ],
      links: [[0, 1], [1, 2], [2, 3]],
      opacity: 0.075,
      scale: 0.0105
    }
  ],
  support: [
    {
      points: [
        { x: 0.76, y: 0.17 },
        { x: 0.82, y: 0.14 },
        { x: 0.88, y: 0.18 }
      ],
      links: [[0, 1], [1, 2]],
      opacity: 0.075,
      scale: 0.0105
    }
  ],
  reflection: [
    {
      points: [
        { x: 0.2, y: 0.16 },
        { x: 0.26, y: 0.12 },
        { x: 0.32, y: 0.16 }
      ],
      links: [[0, 1], [1, 2]],
      opacity: 0.075,
      scale: 0.0105
    },
    {
      points: [
        { x: 0.74, y: 0.16 },
        { x: 0.8, y: 0.12 },
        { x: 0.86, y: 0.16 }
      ],
      links: [[0, 1], [1, 2]],
      opacity: 0.075,
      scale: 0.0105
    }
  ]
};

const textureCache = new Map();

const getUserReducedMotion = () => {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }

  try {
    const raw = window.localStorage.getItem("safeminute_user");

    if (!raw) {
      return false;
    }

    const user = JSON.parse(raw);
    return Boolean(user?.settings?.reducedMotion);
  } catch (error) {
    return false;
  }
};

const createGlowTexture = (color = "rgba(255,255,255,1)") => {
  if (textureCache.has(color)) {
    return textureCache.get(color);
  }

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.2, color.replace("1)", "0.56)"));
  gradient.addColorStop(0.56, color.replace("1)", "0.16)"));
  gradient.addColorStop(1, color.replace("1)", "0)"));
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);

  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  textureCache.set(color, texture);
  return texture;
};

class AmbientVisualScene {
  constructor(root, preset, options) {
    this.root = root;
    this.preset = preset;
    this.reducedMotion = options.reducedMotion;
    this.isMobile = options.isMobile;
    this.particleCount = this.isMobile ? Math.max(28, Math.floor(preset.particleCount * 0.72)) : preset.particleCount;
    this.animationFrame = null;
    this.startTime = performance.now();
    this.viewport = { width: window.innerWidth, height: window.innerHeight, size: Math.min(window.innerWidth, window.innerHeight) };
    this.particles = [];
    this.ribbons = [];
    this.glows = [];
    this.rings = [];
    this.constellations = [];
    this.rainDrops = [];
    this.resize = this.resize.bind(this);
    this.animate = this.animate.bind(this);
    this.handleVisibilityChange = this.handleVisibilityChange.bind(this);
  }

  init() {
    this.scene = new Scene();
    this.camera = new OrthographicCamera(0, 0, 0, 0, -1000, 1000);
    this.camera.position.z = 20;
    this.renderer = new WebGLRenderer({
      alpha: true,
      antialias: !this.isMobile,
      powerPreference: "low-power"
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.1 : 1.35));
    this.renderer.domElement.className = "three-scene-canvas";
    this.root.appendChild(this.renderer.domElement);

    this.buildParticles();
    this.buildRibbons();
    this.buildGlows();
    this.buildConstellations();
    this.buildRain();

    if (this.preset.focusOrb) {
      this.buildFocusOrb();
    }

    this.resize();
    window.addEventListener("resize", this.resize);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    this.animate();
  }

  buildParticles() {
    const geometry = new BufferGeometry();
    const positions = new Float32Array(this.particleCount * 3);
    geometry.setAttribute("position", new BufferAttribute(positions, 3));

    for (let index = 0; index < this.particleCount; index += 1) {
      const isSnow = this.preset.particleStyle === "snow";
      this.particles.push({
        x: Math.random(),
        y: Math.random(),
        offset: Math.random(),
        speed: isSnow ? 0.035 + Math.random() * 0.05 : 0.18 + Math.random() * 0.36,
        sway: isSnow ? 0.04 + Math.random() * 0.08 : 0.1 + Math.random() * 0.24,
        amplitude: isSnow ? 0.008 + Math.random() * 0.014 : 0.004 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2
      });
    }

    const material = new PointsMaterial({
      color: this.preset.particleColor,
      size: this.preset.particleSize ?? (this.isMobile ? 2.6 : 3.2),
      transparent: true,
      opacity: this.preset.particleOpacity ?? (this.preset.mode === "breathing" ? 0.78 : 0.6),
      depthWrite: false,
      blending: AdditiveBlending,
      sizeAttenuation: false
    });

    this.particleGeometry = geometry;
    this.particlePoints = new Points(geometry, material);
    this.scene.add(this.particlePoints);
  }

  buildRibbons() {
    this.ribbons = this.preset.ribbons.map((definition, ribbonIndex) => {
      const segments = this.isMobile ? 34 : 56;
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new BufferAttribute(new Float32Array(segments * 3), 3));

      const material = new LineBasicMaterial({
        color: definition.color,
        transparent: true,
        opacity: definition.opacity,
        blending: AdditiveBlending,
        depthWrite: false
      });

      const line = new Line(geometry, material);
      this.scene.add(line);

      return {
        ...definition,
        index: ribbonIndex,
        segments,
        geometry,
        line
      };
    });
  }

  buildGlows() {
    this.glows = this.preset.glows.map((definition, glowIndex) => {
      const texture = createGlowTexture("rgba(255,255,255,1)");
      const material = new SpriteMaterial({
        map: texture,
        color: definition.color,
        transparent: true,
        opacity: definition.opacity,
        depthWrite: false,
        blending: AdditiveBlending
      });

      const sprite = new Sprite(material);
      sprite.renderOrder = glowIndex + 1;
      this.scene.add(sprite);

      return {
        ...definition,
        sprite,
        seed: Math.random() * Math.PI * 2
      };
    });
  }

  buildConstellations() {
    const source = this.preset.constellations || CONSTELLATION_PRESETS[this.preset.mode] || [];

    this.constellations = source.map((definition, constellationIndex) => {
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new BufferAttribute(new Float32Array(definition.links.length * 6), 3));

      const material = new LineBasicMaterial({
        color: definition.color || 0xe3f1ff,
        transparent: true,
        opacity: definition.opacity ?? 0.08,
        blending: AdditiveBlending,
        depthWrite: false
      });

      const line = new LineSegments(geometry, material);
      line.renderOrder = 3;
      this.scene.add(line);

      const nodes = definition.points.map((point, pointIndex) => {
        const texture = createGlowTexture("rgba(255,255,255,1)");
        const nodeMaterial = new SpriteMaterial({
          map: texture,
          color: definition.nodeColor || 0xf3fbff,
          transparent: true,
          opacity: definition.nodeOpacity ?? 0.52,
          depthWrite: false,
          blending: AdditiveBlending
        });
        const sprite = new Sprite(nodeMaterial);
        sprite.renderOrder = 4;
        this.scene.add(sprite);

        return {
          point,
          sprite,
          seed: Math.random() * Math.PI * 2,
          size: 0.72 + Math.random() * 0.36,
          index: pointIndex
        };
      });

      return {
        ...definition,
        index: constellationIndex,
        geometry,
        line,
        nodes,
        seed: Math.random() * Math.PI * 2
      };
    });
  }

  buildRain() {
    if (!this.preset.rainCount) {
      return;
    }

    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(this.preset.rainCount * 6), 3));

    const material = new LineBasicMaterial({
      color: 0xe1f1ff,
      transparent: true,
      opacity: this.preset.rainOpacity ?? 0.08,
      blending: AdditiveBlending,
      depthWrite: false
    });

    this.rainDrops = Array.from({ length: this.preset.rainCount }, () => ({
      x: Math.random(),
      offset: Math.random() * 1.3,
      length: 0.04 + Math.random() * 0.05,
      speed: 0.55 + Math.random() * 0.55,
      sway: 0.002 + Math.random() * 0.005,
      tilt: 0.01 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2
    }));

    this.rainGeometry = geometry;
    this.rainMesh = new LineSegments(geometry, material);
    this.rainMesh.renderOrder = 2;
    this.scene.add(this.rainMesh);
  }

  buildFocusOrb() {
    const { x, y, baseScale } = this.preset.focusOrb;
    const glowTexture = createGlowTexture("rgba(223,248,255,1)");
    const glowMaterial = new SpriteMaterial({
      map: glowTexture,
      color: 0xb4f0ff,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: AdditiveBlending
    });

    this.focusGlow = new Sprite(glowMaterial);
    this.focusGlow.userData = { x, y, baseScale };
    this.scene.add(this.focusGlow);

    const ringMaterials = [
      { color: 0xe8fbff, opacity: 0.18 },
      { color: 0xc5edff, opacity: 0.12 },
      { color: 0xa9def8, opacity: 0.08 }
    ];

    this.rings = ringMaterials.map((ringDefinition, index) => {
      const geometry = new RingGeometry(1, 1.03, 100);
      const material = new MeshBasicMaterial({
        color: ringDefinition.color,
        transparent: true,
        opacity: ringDefinition.opacity,
        side: DoubleSide,
        depthWrite: false
      });
      const ring = new Mesh(geometry, material);
      ring.userData = {
        x,
        y,
        scale: baseScale + index * 0.075,
        speed: 0.18 + index * 0.06
      };
      this.scene.add(ring);
      return ring;
    });
  }

  normalizedToWorld(x, y) {
    return {
      x: (x - 0.5) * this.viewport.width,
      y: (0.5 - y) * this.viewport.height
    };
  }

  resize() {
    this.viewport.width = window.innerWidth;
    this.viewport.height = window.innerHeight;
    this.viewport.size = Math.min(this.viewport.width, this.viewport.height);

    this.camera.left = -this.viewport.width / 2;
    this.camera.right = this.viewport.width / 2;
    this.camera.top = this.viewport.height / 2;
    this.camera.bottom = -this.viewport.height / 2;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(this.viewport.width, this.viewport.height);

    this.glows.forEach((glow) => {
      const position = this.normalizedToWorld(glow.x, glow.y);
      glow.sprite.position.set(position.x, position.y, 0);
      const size = this.viewport.size * glow.scale;
      glow.sprite.scale.set(size, size, 1);
    });

    if (this.focusGlow) {
      const position = this.normalizedToWorld(this.focusGlow.userData.x, this.focusGlow.userData.y);
      const size = this.viewport.size * (this.focusGlow.userData.baseScale + 0.18);
      this.focusGlow.position.set(position.x, position.y, 0);
      this.focusGlow.scale.set(size, size, 1);
    }

    this.rings.forEach((ring) => {
      const position = this.normalizedToWorld(ring.userData.x, ring.userData.y);
      const size = this.viewport.size * ring.userData.scale;
      ring.position.set(position.x, position.y, 0);
      ring.scale.set(size, size, 1);
    });

    this.positionConstellations();
  }

  positionConstellations() {
    this.constellations.forEach((constellation) => {
      const positions = constellation.geometry.attributes.position.array;

      constellation.links.forEach((link, linkIndex) => {
        const from = this.normalizedToWorld(constellation.points[link[0]].x, constellation.points[link[0]].y);
        const to = this.normalizedToWorld(constellation.points[link[1]].x, constellation.points[link[1]].y);
        const offset = linkIndex * 6;

        positions[offset] = from.x;
        positions[offset + 1] = from.y;
        positions[offset + 2] = 0;
        positions[offset + 3] = to.x;
        positions[offset + 4] = to.y;
        positions[offset + 5] = 0;
      });

      constellation.geometry.attributes.position.needsUpdate = true;

      constellation.nodes.forEach((node) => {
        const position = this.normalizedToWorld(node.point.x, node.point.y);
        const size = this.viewport.size * (constellation.scale || 0.011) * node.size;
        node.sprite.position.set(position.x, position.y, 0);
        node.sprite.scale.set(size, size, 1);
      });
    });
  }

  updateParticles(elapsed) {
    const positions = this.particleGeometry.attributes.position.array;
    const isSnow = this.preset.particleStyle === "snow";

    this.particles.forEach((particle, index) => {
      const cycle = (particle.offset + elapsed * particle.speed * (isSnow ? 0.0014 : 0.008)) % 1;
      const y = (particle.y + cycle) % 1;
      const x = particle.x + Math.sin(elapsed * particle.sway * (isSnow ? 0.00042 : 0.001) + particle.phase) * particle.amplitude;
      const wrappedX = x < 0 ? x + 1 : x > 1 ? x - 1 : x;
      const position = this.normalizedToWorld(wrappedX, y);
      const offset = index * 3;
      positions[offset] = position.x;
      positions[offset + 1] = position.y;
      positions[offset + 2] = 0;
    });

    this.particleGeometry.attributes.position.needsUpdate = true;
  }

  updateRibbons(elapsed) {
    this.ribbons.forEach((ribbon) => {
      const positions = ribbon.geometry.attributes.position.array;

      for (let index = 0; index < ribbon.segments; index += 1) {
        const progress = index / (ribbon.segments - 1);
        const x = -0.08 + progress * 1.16;
        const slowWave = Math.sin(progress * 5.4 + elapsed * ribbon.speed * 0.001 + ribbon.index) * ribbon.amplitude;
        const fineWave = Math.cos(progress * 9.2 + elapsed * 0.00062 + ribbon.index * 0.7) * ribbon.amplitude * 0.44;
        const position = this.normalizedToWorld(x, ribbon.y + slowWave + fineWave);
        const offset = index * 3;
        positions[offset] = position.x;
        positions[offset + 1] = position.y;
        positions[offset + 2] = 0;
      }

      ribbon.geometry.attributes.position.needsUpdate = true;
    });
  }

  updateRain(elapsed) {
    if (!this.rainGeometry) {
      return;
    }

    const positions = this.rainGeometry.attributes.position.array;

    this.rainDrops.forEach((drop, index) => {
      const travel = (drop.offset + elapsed * drop.speed * 0.00008) % 1.3;
      const headY = travel - 0.12;
      const tailY = headY - drop.length;
      const x = drop.x + Math.sin(elapsed * 0.00022 + drop.phase) * drop.sway;
      const head = this.normalizedToWorld(x, headY);
      const tail = this.normalizedToWorld(x - drop.tilt, tailY);
      const offset = index * 6;

      positions[offset] = head.x;
      positions[offset + 1] = head.y;
      positions[offset + 2] = 0;
      positions[offset + 3] = tail.x;
      positions[offset + 4] = tail.y;
      positions[offset + 5] = 0;
    });

    this.rainGeometry.attributes.position.needsUpdate = true;
  }

  updateGlows(elapsed) {
    this.glows.forEach((glow) => {
      if (!this.reducedMotion) {
        const pulse = 1 + Math.sin(elapsed * 0.00045 + glow.seed) * glow.pulse;
        const size = this.viewport.size * glow.scale * pulse;
        glow.sprite.scale.set(size, size, 1);
      }
    });

    if (this.focusGlow && !this.reducedMotion) {
      const pulse = 1 + Math.sin(elapsed * 0.0006) * 0.08;
      const size = this.viewport.size * (this.focusGlow.userData.baseScale + 0.18) * pulse;
      this.focusGlow.scale.set(size, size, 1);
    }

    this.rings.forEach((ring, index) => {
      if (this.reducedMotion) {
        return;
      }

      const pulse = 1 + Math.sin(elapsed * ring.userData.speed * 0.0012 + index) * 0.028;
      const size = this.viewport.size * ring.userData.scale * pulse;
      ring.scale.set(size, size, 1);
      ring.rotation.z = elapsed * 0.00008 * (index % 2 === 0 ? 1 : -1);
    });
  }

  updateConstellations(elapsed) {
    this.constellations.forEach((constellation) => {
      const linePulse = this.reducedMotion ? 1 : 1 + Math.sin(elapsed * 0.00032 + constellation.seed) * 0.1;
      constellation.line.material.opacity = (constellation.opacity ?? 0.08) * linePulse;

      constellation.nodes.forEach((node) => {
        const glowPulse = this.reducedMotion ? 1 : 1 + Math.sin(elapsed * 0.0009 + node.seed) * 0.18;
        const size = this.viewport.size * (constellation.scale || 0.011) * node.size * glowPulse;
        node.sprite.scale.set(size, size, 1);
        node.sprite.material.opacity = (constellation.nodeOpacity ?? 0.52) * (this.reducedMotion ? 1 : 0.88 + Math.sin(elapsed * 0.00075 + node.seed) * 0.12);
      });
    });
  }

  animate() {
    this.animationFrame = window.requestAnimationFrame(this.animate);
    const elapsed = performance.now() - this.startTime;

    if (!this.reducedMotion) {
      this.updateParticles(elapsed);
      this.updateRibbons(elapsed);
      this.updateRain(elapsed);
    } else {
      this.updateParticles(0);
      this.updateRibbons(0);
      this.updateRain(0);
    }

    this.updateGlows(elapsed);
    this.updateConstellations(elapsed);
    this.renderer.render(this.scene, this.camera);
  }

  handleVisibilityChange() {
    if (document.hidden && this.animationFrame) {
      window.cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
      return;
    }

    if (!document.hidden && !this.animationFrame) {
      this.startTime = performance.now();
      this.animate();
    }
  }

  destroy() {
    if (this.animationFrame) {
      window.cancelAnimationFrame(this.animationFrame);
    }

    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    window.removeEventListener("resize", this.resize);
    this.renderer?.dispose();
    this.root.remove();
  }
}

const initVisuals = () => {
  const page = document.body?.dataset?.page;
  const preset = PAGE_PRESETS[page];

  if (!preset || document.querySelector(".three-scene-layer")) {
    return;
  }

  const reducedMotion = getUserReducedMotion();
  const root = document.createElement("div");
  root.className = `three-scene-layer three-scene--${preset.mode}`;
  root.setAttribute("aria-hidden", "true");
  document.body.appendChild(root);

  try {
    const scene = new AmbientVisualScene(root, preset, {
      reducedMotion,
      isMobile: window.matchMedia?.("(max-width: 767px)").matches
    });
    scene.init();
    window.addEventListener(
      "pagehide",
      () => {
        scene.destroy();
      },
      { once: true }
    );
  } catch (error) {
    root.remove();
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initVisuals, { once: true });
} else {
  initVisuals();
}
