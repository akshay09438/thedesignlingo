import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const designSkills = [
  {
    title: 'Brand Identity',
    description: 'Crafting memorable brand systems that resonate with audiences and stand the test of time.',
  },
  {
    title: 'UI/UX Design',
    description: 'Creating intuitive interfaces that blend aesthetics with seamless user experiences.',
  },
  {
    title: 'Motion Design',
    description: 'Bringing designs to life through thoughtful animation and micro-interactions.',
  },
]

export default function DesignLingoScroll() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Direct scroll event for immediate response
  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    if (!video || !section) return

    const updateVideo = () => {
      // Only update if video has valid duration
      if (!video.duration || !isFinite(video.duration)) return

      const sectionTop = section.getBoundingClientRect().top
      const sectionHeight = section.offsetHeight
      const viewportHeight = window.innerHeight

      // Total scroll distance needed to go through entire section
      const totalDistance = sectionHeight + viewportHeight
      // How much has scrolled past the viewport bottom
      const scrolled = viewportHeight - sectionTop

      const progress = Math.max(0, Math.min(1, scrolled / totalDistance))
      video.currentTime = progress * video.duration
    }

    // Use scroll event with immediate update
    window.addEventListener('scroll', updateVideo, { passive: true })
    updateVideo() // Initial call

    return () => window.removeEventListener('scroll', updateVideo)
  }, [])

  // Text sections fade in/out at different scroll positions
  const text1Opacity = useTransform(scrollYProgress, [0, 0.05, 0.22, 0.32], [0, 1, 1, 0])
  const text1Y = useTransform(scrollYProgress, [0, 0.05], [30, 0])

  const text2Opacity = useTransform(scrollYProgress, [0.28, 0.38, 0.52, 0.62], [0, 1, 1, 0])
  const text2Y = useTransform(scrollYProgress, [0.33, 0.38], [30, 0])

  const text3Opacity = useTransform(scrollYProgress, [0.58, 0.68, 0.85, 0.95], [0, 1, 1, 0])
  const text3Y = useTransform(scrollYProgress, [0.63, 0.68], [30, 0])

  return (
    <div
      ref={sectionRef}
      className="relative bg-black"
      style={{ height: '400vh' }}
    >
      {/* Sticky container - FULL SCREEN */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Video layer - Full screen */}
        <video
          ref={videoRef}
          src="/Designlingo.mp4"
          className="absolute top-0 left-0 w-full h-full object-cover"
          muted
          playsInline
          preload="auto"
        />

        {/* Gradient overlay - darker at top for readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.5) 100%)'
          }}
        />

        {/* Content layer */}
        <div className="relative z-10 h-full flex items-center">
          <div className="w-full max-w-7xl mx-auto px-8 md:px-16">
            {/* Skill 1 */}
            <motion.div
              className="absolute inset-0 flex items-center px-8 md:px-16"
              style={{ opacity: text1Opacity, y: text1Y }}
            >
              <div className="max-w-2xl">
                <span className="text-white/50 text-xs tracking-[0.3em] uppercase mb-4 block">
                  01
                </span>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white mb-4 md:mb-6 tracking-tight leading-[1.05]">
                  {designSkills[0].title}
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/70 leading-relaxed max-w-lg">
                  {designSkills[0].description}
                </p>
              </div>
            </motion.div>

            {/* Skill 2 */}
            <motion.div
              className="absolute inset-0 flex items-center px-8 md:px-16"
              style={{ opacity: text2Opacity, y: text2Y }}
            >
              <div className="max-w-2xl">
                <span className="text-white/50 text-xs tracking-[0.3em] uppercase mb-4 block">
                  02
                </span>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white mb-4 md:mb-6 tracking-tight leading-[1.05]">
                  {designSkills[1].title}
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/70 leading-relaxed max-w-lg">
                  {designSkills[1].description}
                </p>
              </div>
            </motion.div>

            {/* Skill 3 */}
            <motion.div
              className="absolute inset-0 flex items-center px-8 md:px-16"
              style={{ opacity: text3Opacity, y: text3Y }}
            >
              <div className="max-w-2xl">
                <span className="text-white/50 text-xs tracking-[0.3em] uppercase mb-4 block">
                  03
                </span>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white mb-4 md:mb-6 tracking-tight leading-[1.05]">
                  {designSkills[2].title}
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/70 leading-relaxed max-w-lg">
                  {designSkills[2].description}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <span className="text-white/40 text-[10px] tracking-[0.3em] mb-3">SCROLL</span>
          <div className="w-px h-10 bg-white/20 relative overflow-hidden rounded-full">
            <motion.div
              className="absolute top-0 left-0 w-full bg-white/60 rounded-full"
              style={{
                scaleY: scrollYProgress,
                transformOrigin: 'top',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
