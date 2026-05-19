import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Raycaster,
  Scene,
  Vector2,
  WebGLRenderer
} from "three"

const TOOL_HINTS = {
  rake: "Draw slowly. Let the lines take some of the noise out of your body.",
  rings: "Make patient circles until the rhythm feels slower than the thought.",
  dune: "Lift small dunes and let the motion stay light.",
  smooth: "Soften the surface. Give your nervous system a gentler texture."
}

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

class SandGardenExperience {
  constructor(root, options = {}) {
    this.root = root
    this.options = options
    this.size = 512
    this.currentTool = options.initialTool || "rake"
    this.pointer = new Vector2()
    this.raycaster = new Raycaster()
    this.isPointerDown = false
    this.lastPoint = null
    this.animationFrame = null
    this.startTime = performance.now()
    this.stats = {
      strokes: 0,
      toolUsage: {
        rake: 0,
        rings: 0,
        dune: 0,
        smooth: 0
      },
      mostUsedTool: this.currentTool,
      rhythm: "Slow"
    }
    this.dustPoints = []
    this.handleResize = this.handleResize.bind(this)
    this.handlePointerDown = this.handlePointerDown.bind(this)
    this.handlePointerMove = this.handlePointerMove.bind(this)
    this.handlePointerUp = this.handlePointerUp.bind(this)
    this.animate = this.animate.bind(this)
  }

  init() {
    this.root.innerHTML = ""
    this.root.style.touchAction = "none"

    this.scene = new Scene()
    this.scene.background = null

    this.camera = new PerspectiveCamera(34, 1, 0.1, 100)
    this.camera.position.set(0, 5.8, 6.8)
    this.camera.lookAt(0, 0.1, 0)

    this.renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8))
    this.renderer.domElement.className = "sand-canvas-node"
    this.root.appendChild(this.renderer.domElement)

    this.buildTextures()
    this.buildLights()
    this.buildSand()
    this.buildDust()
    this.handleResize()
    this.bindEvents()
    this.emitHint()
    this.emitStats()
    this.animate()

    return this
  }

  buildTextures() {
    this.baseHeightCanvas = document.createElement("canvas")
    this.baseColorCanvas = document.createElement("canvas")
    this.heightCanvas = document.createElement("canvas")
    this.colorCanvas = document.createElement("canvas")

    ;[this.baseHeightCanvas, this.baseColorCanvas, this.heightCanvas, this.colorCanvas].forEach((canvas) => {
      canvas.width = this.size
      canvas.height = this.size
    })

    const baseHeightContext = this.baseHeightCanvas.getContext("2d", { willReadFrequently: true })
    const baseColorContext = this.baseColorCanvas.getContext("2d", { willReadFrequently: true })

    const heightImage = baseHeightContext.createImageData(this.size, this.size)

    for (let index = 0; index < heightImage.data.length; index += 4) {
      const pixel = index / 4
      const x = pixel % this.size
      const y = Math.floor(pixel / this.size)
      const wave = Math.sin(x * 0.07) * 4 + Math.cos(y * 0.06) * 3
      const grain = (Math.random() - 0.5) * 10
      const shade = Math.round(clamp(126 + wave + grain, 104, 152))

      heightImage.data[index] = shade
      heightImage.data[index + 1] = shade
      heightImage.data[index + 2] = shade
      heightImage.data[index + 3] = 255
    }

    baseHeightContext.putImageData(heightImage, 0, 0)

    const colorGradient = baseColorContext.createLinearGradient(0, 0, this.size, this.size)
    colorGradient.addColorStop(0, "#ead8ba")
    colorGradient.addColorStop(0.42, "#dcc4a1")
    colorGradient.addColorStop(1, "#c7ab85")
    baseColorContext.fillStyle = colorGradient
    baseColorContext.fillRect(0, 0, this.size, this.size)

    for (let index = 0; index < 3800; index += 1) {
      const x = Math.random() * this.size
      const y = Math.random() * this.size
      const alpha = 0.02 + Math.random() * 0.04
      baseColorContext.fillStyle = `rgba(91, 67, 42, ${alpha})`
      baseColorContext.fillRect(x, y, 1.2, 1.2)
    }

    this.resetSurface()

    this.heightTexture = new CanvasTexture(this.heightCanvas)
    this.colorTexture = new CanvasTexture(this.colorCanvas)
    this.heightTexture.needsUpdate = true
    this.colorTexture.needsUpdate = true
  }

  buildLights() {
    const ambient = new AmbientLight(0xfff6eb, 1.5)
    const key = new DirectionalLight(0xfff0d8, 2.1)
    key.position.set(4, 8, 5)
    const fill = new DirectionalLight(0xd8ecff, 1.1)
    fill.position.set(-5, 4, 3)

    this.scene.add(ambient, key, fill)
  }

  buildSand() {
    const group = new Group()

    const baseMaterial = new MeshStandardMaterial({
      color: new Color("#745b42"),
      roughness: 0.92,
      metalness: 0.04
    })
    const base = new Mesh(new PlaneGeometry(8.8, 11.2), baseMaterial)
    base.rotation.x = -Math.PI / 2
    base.position.y = -0.34
    group.add(base)

    const sandMaterial = new MeshStandardMaterial({
      map: this.colorTexture,
      displacementMap: this.heightTexture,
      displacementScale: 0.34,
      roughness: 0.98,
      metalness: 0.02
    })
    this.sandPlane = new Mesh(new PlaneGeometry(8.1, 10.4, 220, 280), sandMaterial)
    this.sandPlane.rotation.x = -Math.PI / 2
    group.add(this.sandPlane)

    this.scene.add(group)
  }

  buildDust() {
    const count = 64
    const geometry = new BufferGeometry()
    const positions = new Float32Array(count * 3)
    geometry.setAttribute("position", new BufferAttribute(positions, 3))

    for (let index = 0; index < count; index += 1) {
      this.dustPoints.push({
        x: (Math.random() - 0.5) * 8,
        y: 0.3 + Math.random() * 1.4,
        z: (Math.random() - 0.5) * 10,
        speed: 0.14 + Math.random() * 0.22,
        drift: 0.1 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2
      })
    }

    const material = new PointsMaterial({
      color: 0xfff5e2,
      size: 0.06,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    })

    this.dustGeometry = geometry
    this.dustMesh = new Points(geometry, material)
    this.scene.add(this.dustMesh)
  }

  bindEvents() {
    window.addEventListener("resize", this.handleResize)
    this.root.addEventListener("pointerdown", this.handlePointerDown)
    this.root.addEventListener("pointermove", this.handlePointerMove)
    window.addEventListener("pointerup", this.handlePointerUp)
    window.addEventListener("pointercancel", this.handlePointerUp)
  }

  emitHint() {
    this.options.onHintChange?.(TOOL_HINTS[this.currentTool] || TOOL_HINTS.rake)
  }

  emitStats() {
    const usageEntries = Object.entries(this.stats.toolUsage).sort((a, b) => b[1] - a[1])
    this.stats.mostUsedTool = usageEntries[0]?.[1] ? usageEntries[0][0] : this.currentTool

    const elapsedSeconds = Math.max((performance.now() - this.startTime) / 1000, 1)
    const strokesPerMinute = (this.stats.strokes / elapsedSeconds) * 60

    if (strokesPerMinute < 12) {
      this.stats.rhythm = "Slow"
    } else if (strokesPerMinute < 22) {
      this.stats.rhythm = "Steady"
    } else {
      this.stats.rhythm = "Active"
    }

    this.options.onStatsChange?.({
      strokes: this.stats.strokes,
      mostUsedTool: this.stats.mostUsedTool,
      rhythm: this.stats.rhythm
    })
  }

  setTool(tool) {
    this.currentTool = tool in TOOL_HINTS ? tool : "rake"
    this.emitHint()
  }

  resetSurface() {
    this.heightCanvas.getContext("2d").drawImage(this.baseHeightCanvas, 0, 0)
    this.colorCanvas.getContext("2d").drawImage(this.baseColorCanvas, 0, 0)
    if (this.heightTexture) {
      this.heightTexture.needsUpdate = true
    }
    if (this.colorTexture) {
      this.colorTexture.needsUpdate = true
    }
  }

  handleResize() {
    const width = this.root.clientWidth || 320
    const height = this.root.clientHeight || 480

    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  getPointerUv(event) {
    const rect = this.root.getBoundingClientRect()
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

    this.raycaster.setFromCamera(this.pointer, this.camera)
    const hit = this.raycaster.intersectObject(this.sandPlane)[0]

    return hit?.uv || null
  }

  handlePointerDown(event) {
    const uv = this.getPointerUv(event)

    if (!uv) {
      return
    }

    this.isPointerDown = true
    this.root.setPointerCapture?.(event.pointerId)
    this.lastPoint = null
    this.stats.strokes += 1
    this.stats.toolUsage[this.currentTool] += 1
    this.emitStats()
    this.paintFromUv(uv)
  }

  handlePointerMove(event) {
    if (!this.isPointerDown) {
      return
    }

    const uv = this.getPointerUv(event)

    if (!uv) {
      return
    }

    this.paintFromUv(uv)
  }

  handlePointerUp() {
    this.isPointerDown = false
    this.lastPoint = null
  }

  paintFromUv(uv) {
    const point = {
      x: uv.x * this.size,
      y: (1 - uv.y) * this.size
    }

    const lastPoint = this.lastPoint || point
    const distance = Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y)
    const stepSize = this.currentTool === "rings" ? 18 : 8
    const segments = Math.max(1, Math.ceil(distance / stepSize))

    for (let index = 0; index <= segments; index += 1) {
      const progress = segments === 0 ? 1 : index / segments
      const x = lastPoint.x + (point.x - lastPoint.x) * progress
      const y = lastPoint.y + (point.y - lastPoint.y) * progress
      const angle = Math.atan2(point.y - lastPoint.y, point.x - lastPoint.x) || 0
      this.applyToolAtPoint(x, y, angle)
    }

    this.lastPoint = point
    this.heightTexture.needsUpdate = true
    this.colorTexture.needsUpdate = true
  }

  applyToolAtPoint(x, y, angle) {
    switch (this.currentTool) {
      case "rings":
        this.paintRings(x, y)
        break
      case "dune":
        this.paintDune(x, y)
        break
      case "smooth":
        this.paintSmooth(x, y)
        break
      case "rake":
      default:
        this.paintRake(x, y, angle)
        break
    }
  }

  paintHeightStamp(x, y, radius, innerColor, outerAlpha = 0) {
    const context = this.heightCanvas.getContext("2d")
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, innerColor)
    gradient.addColorStop(1, `rgba(127,127,127,${outerAlpha})`)
    context.fillStyle = gradient
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fill()
  }

  paintColorStamp(x, y, radius, color, edgeAlpha = 0) {
    const context = this.colorCanvas.getContext("2d")
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, color)
    gradient.addColorStop(1, `rgba(215,188,147,${edgeAlpha})`)
    context.fillStyle = gradient
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fill()
  }

  paintRake(x, y, angle) {
    const offsets = [-20, -10, 0, 10, 20]

    offsets.forEach((offset) => {
      const ox = Math.cos(angle + Math.PI / 2) * offset
      const oy = Math.sin(angle + Math.PI / 2) * offset
      this.paintHeightStamp(x + ox, y + oy, 8, "rgba(82,82,82,0.34)")
      this.paintColorStamp(x + ox, y + oy, 10, "rgba(130,99,63,0.12)")
    })

    this.paintColorStamp(x, y, 26, "rgba(245,229,203,0.04)")
  }

  paintRings(x, y) {
    const heightContext = this.heightCanvas.getContext("2d")
    const colorContext = this.colorCanvas.getContext("2d")

    ;[10, 20, 30].forEach((radius, index) => {
      heightContext.strokeStyle = `rgba(88,88,88,${0.14 - index * 0.02})`
      heightContext.lineWidth = 2.2
      heightContext.beginPath()
      heightContext.arc(x, y, radius, 0, Math.PI * 2)
      heightContext.stroke()

      colorContext.strokeStyle = `rgba(122,93,58,${0.08 - index * 0.01})`
      colorContext.lineWidth = 2.6
      colorContext.beginPath()
      colorContext.arc(x, y, radius, 0, Math.PI * 2)
      colorContext.stroke()
    })
  }

  paintDune(x, y) {
    this.paintHeightStamp(x, y, 30, "rgba(164,164,164,0.26)")
    this.paintColorStamp(x, y, 32, "rgba(247,234,204,0.12)")
    this.paintColorStamp(x + 10, y + 8, 20, "rgba(190,150,103,0.08)")
  }

  paintSmooth(x, y) {
    this.paintHeightStamp(x, y, 32, "rgba(127,127,127,0.28)")
    this.paintColorStamp(x, y, 34, "rgba(228,205,168,0.18)")
  }

  updateDust(elapsed) {
    const positions = this.dustGeometry.attributes.position.array

    this.dustPoints.forEach((point, index) => {
      const offset = index * 3
      positions[offset] = point.x + Math.sin(elapsed * point.drift * 0.00018 + point.phase) * 0.22
      positions[offset + 1] = point.y + Math.sin(elapsed * point.speed * 0.00028 + point.phase) * 0.08
      positions[offset + 2] = point.z + Math.cos(elapsed * point.drift * 0.00014 + point.phase) * 0.18
    })

    this.dustGeometry.attributes.position.needsUpdate = true
  }

  animate() {
    this.animationFrame = window.requestAnimationFrame(this.animate)
    const elapsed = performance.now() - this.startTime

    this.camera.position.x = Math.sin(elapsed * 0.00018) * 0.14
    this.camera.position.y = 5.8 + Math.sin(elapsed * 0.00014) * 0.05
    this.camera.lookAt(0, 0.1, 0)
    this.updateDust(elapsed)
    this.renderer.render(this.scene, this.camera)
  }

  getSummary() {
    return {
      strokes: this.stats.strokes,
      toolUsage: this.stats.toolUsage,
      mostUsedTool: this.stats.mostUsedTool,
      rhythm: this.stats.rhythm,
      currentTool: this.currentTool
    }
  }

  destroy() {
    window.cancelAnimationFrame(this.animationFrame)
    window.removeEventListener("resize", this.handleResize)
    this.root.removeEventListener("pointerdown", this.handlePointerDown)
    this.root.removeEventListener("pointermove", this.handlePointerMove)
    window.removeEventListener("pointerup", this.handlePointerUp)
    window.removeEventListener("pointercancel", this.handlePointerUp)
    this.renderer?.dispose()
    this.root.innerHTML = ""
  }
}

const createSandTherapy = (root, options = {}) => {
  const experience = new SandGardenExperience(root, options)
  return experience.init()
}

window.ShvasaSandTherapy = {
  createSandTherapy
}

export { createSandTherapy }
