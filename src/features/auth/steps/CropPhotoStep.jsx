import { useRef, useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import { Button, Card, CardSubtitle, CardTitle } from '../../../components/ui/index.js'
import { STEPS } from '../../../constants/authSteps.js'

const STAGE = 300 // crop area, px
const RING = 220 // visible circle, px
const OUTPUT = 400 // saved avatar size, px

/** Keep the image covering the whole ring. */
function clamp(c) {
  const s = c.base * c.scale
  const w = c.w * s
  const h = c.h * s
  const minX = STAGE / 2 + RING / 2 - w
  const maxX = STAGE / 2 - RING / 2
  const minY = STAGE / 2 + RING / 2 - h
  const maxY = STAGE / 2 - RING / 2
  return {
    ...c,
    x: Math.min(maxX, Math.max(minX, c.x)),
    y: Math.min(maxY, Math.max(minY, c.y)),
  }
}

/** 3f — Crop Photo (after upload). */
export default function CropPhotoStep({ data, update, go }) {
  const imgRef = useRef(null)
  const drag = useRef(null)
  const [crop, setCrop] = useState(null) // { x, y, scale, base, w, h }

  const handleLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget
    const base = Math.max(STAGE / w, STAGE / h)
    setCrop(clamp({ w, h, base, scale: 1, x: (STAGE - w * base) / 2, y: (STAGE - h * base) / 2 }))
  }

  const handleZoom = (e) => {
    const scale = Number(e.target.value)
    setCrop((c) => {
      const prev = c.base * c.scale
      const next = c.base * scale
      const mid = STAGE / 2
      return clamp({
        ...c,
        scale,
        x: mid - ((mid - c.x) * next) / prev,
        y: mid - ((mid - c.y) * next) / prev,
      })
    })
  }

  const onPointerDown = (e) => {
    if (!crop) return
    drag.current = { px: e.clientX, py: e.clientY, x: crop.x, y: crop.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    setCrop((c) => clamp({ ...c, x: d.x + e.clientX - d.px, y: d.y + e.clientY - d.py }))
  }
  const onPointerUp = () => {
    drag.current = null
  }

  const handleSave = () => {
    const s = crop.base * crop.scale
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = OUTPUT
    const sx = ((STAGE - RING) / 2 - crop.x) / s
    const sy = ((STAGE - RING) / 2 - crop.y) / s
    const size = RING / s
    canvas.getContext('2d').drawImage(imgRef.current, sx, sy, size, size, 0, 0, OUTPUT, OUTPUT)
    update({ avatarUrl: canvas.toDataURL('image/jpeg', 0.9) })
    go(STEPS.PROFILE)
  }

  const s = crop ? crop.base * crop.scale : 1

  return (
    <Card center className="max-w-[380px]">
      <CardTitle large>Crop your photo</CardTitle>
      <CardSubtitle>For best results, use a PNG or JPG image at least 300 × 300px.</CardSubtitle>

      <div
        aria-label="Drag to reposition"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative mx-auto mb-4 size-[300px] max-w-full cursor-grab touch-none overflow-hidden rounded-xl bg-[#111] select-none active:cursor-grabbing"
      >
        <img
          ref={imgRef}
          src={data.cropSrc}
          alt=""
          draggable={false}
          onLoad={handleLoad}
          className="pointer-events-none absolute top-0 left-0 max-w-none origin-top-left"
          style={
            crop
              ? { width: crop.w * s, height: crop.h * s, transform: `translate(${crop.x}px, ${crop.y}px)` }
              : { opacity: 0 }
          }
        />
        <div className="pointer-events-none absolute top-10 left-10 size-[220px] rounded-full border-2 border-white shadow-[0_0_0_999px_rgb(255_255_255/0.35)]" />
      </div>

      <div className="mb-5 flex items-center gap-3 text-muted">
        <ImageIcon size={14} aria-hidden />
        <input
          type="range"
          min="1"
          max="3"
          step="0.01"
          value={crop?.scale ?? 1}
          onChange={handleZoom}
          disabled={!crop}
          aria-label="Zoom"
          className="flex-1 accent-primary"
        />
        <ImageIcon size={18} aria-hidden />
      </div>

      <div className="grid grid-cols-[1fr_1.6fr] gap-2.5">
        <Button variant="ghost" onClick={() => go(STEPS.PROFILE)}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!crop}>
          Save Photo
        </Button>
      </div>
    </Card>
  )
}
