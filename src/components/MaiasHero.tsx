import { motion } from 'motion/react'

const heroImage = 'https://maiadesign.s3.ap-south-1.amazonaws.com/media/homepage/heroo.jpg'

export default function MaiasHero() {
  return (
    <div className="relative w-full" style={{ minHeight: '100vh' }}>
      {/* Fixed height background section - extended to cover more viewport */}
      <div
        className="absolute top-0 left-0 w-full h-screen overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 z-[2]"
          style={{
            background: 'linear-gradient(rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.1) 100%)',
          }}
        />

        {/* Fixed decorative elements (like the goat illustrations) */}
        <div className="absolute left-0 bottom-[260px] z-[1] opacity-90">
          <img
            src="https://maiadesign.s3.ap-south-1.amazonaws.com/media/homepage/goatleft.png"
            alt=""
            className="w-[105px] h-[240px] object-cover"
          />
        </div>
        <div className="absolute right-0 bottom-0 z-[1] opacity-90">
          <img
            src="https://maiadesign.s3.ap-south-1.amazonaws.com/media/homepage/goatright.png"
            alt=""
            className="w-[160px] h-[198px] object-cover"
          />
        </div>
        <div className="absolute right-0 top-0 z-[1] opacity-90">
          <img
            src="https://maiadesign.s3.ap-south-1.amazonaws.com/media/homepage/goat%202.png"
            alt=""
            className="w-[136px] h-[240px] object-cover"
          />
        </div>
      </div>

      {/* Hero text content - centered vertically and horizontally */}
      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-normal text-white mb-2 tracking-tight max-w-3xl"
          style={{
            fontFamily: '"Cormorant Garamond", serif, arial',
            fontSize: '36px',
            lineHeight: '42px',
            color: '#F0EEE7',
            textShadow: '0px 1px 10px black',
          }}
        >
          We Design with Emotion.
          <br />
          We Build with Meaning.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-normal mt-4 max-w-3xl"
          style={{
            fontFamily: '"Cormorant Garamond", serif, arial',
            fontSize: '18px',
            lineHeight: '26px',
            color: '#F0EEE7',
            maxWidth: '800px',
            textShadow: '0px 1px 10px black',
          }}
        >
          We design emotive experiences that go beyond aesthetics, shaping spaces and brands with feeling, story, and intention.
        </motion.p>
      </div>
    </div>
  )
}