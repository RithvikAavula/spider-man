const images = [
  // Left column — top and bottom, spaced far apart
  { src: '/r1.png', left: '0%',  top: '2%',  width: '17vw' },
  { src: '/r3.png', left: '0%',  top: '52%', width: '16vw' },

  // Right column — staggered vertically between the left ones
  { src: '/r2.png', right: '0%', top: '22%', width: '17vw' },
  { src: '/r4.png', right: '0%', top: '70%', width: '16vw' },

  // Center bottom
  { src: '/r5.png', left: '50%', top: '80%', width: '15vw', transform: 'translateX(-50%)' },
]

export default function BackgroundImages() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,
      pointerEvents: 'none',
      overflow: 'hidden',
    }}>
      {images.map((img, i) => (
        <img
          key={i}
          src={img.src}
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: img.top,
            left: img.left   || undefined,
            right: img.right || undefined,
            transform: img.transform || 'none',
            width: img.width,
            height: 'auto',
            opacity: 0.38,
            filter: 'brightness(1.1) contrast(1.08) saturate(1.1)',
          }}
        />
      ))}
    </div>
  )
}
