import { motion } from 'framer-motion'

function FloatingPaths({ position }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.45 + i * 0.015,
  }))

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-[#0a0a0a]"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.45 + path.id * 0.015}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.3, opacity: 0.9 }}
            animate={{
              pathLength: 1,
              opacity: [0.7, 1, 0.7],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 55 + Math.random() * 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: 'linear',
            }}
          />
        ))}
      </svg>
    </div>
  )
}

export default function BackgroundPaths() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -translate-y-10">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
    </div>
  )
}
