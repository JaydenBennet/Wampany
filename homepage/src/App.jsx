import './index.css';
import { motion } from 'framer-motion';

const pexelsImages = [
  'https://images.pexels.com/photos/34950/pexels-photo.jpg',
  'https://images.pexels.com/photos/355465/pexels-photo-355465.jpeg',
  'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg',
  'https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg',
  'https://images.pexels.com/photos/349758/pexels-photo-349758.jpeg',
  'https://images.pexels.com/photos/355465/pexels-photo-355465.jpeg',
  'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg',
  'https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg',
  'https://images.pexels.com/photos/349758/pexels-photo-349758.jpeg',
  'https://images.pexels.com/photos/34950/pexels-photo.jpg',
];

function MarqueeRow({ images, reverse = false }) {
  // Duplicate images for seamless loop
  const fullImages = [...images, ...images];
  return (
    <div className={reverse ? 'marquee-row-reverse homepage-block-row' : 'marquee-row homepage-block-row'}>
      {fullImages.map((img, i) => (
        <div
          className="block image-block"
          key={i}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
    </div>
  );
}

// Framer Motion variants for dramatic, slow staggered entrance
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.35,
    },
  },
};
const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' } },
};
const textVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: 'easeOut' } },
};

function App() {
  // Pick enough images for each row
  const row1 = pexelsImages.slice(0, 7);
  const row2 = pexelsImages.slice(3, 10);
  const row3 = pexelsImages.slice(0, 7);

  return (
    <motion.div
      className="homepage-root"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <div className="homepage-main">
        {/* Header */}
        <motion.header className="homepage-header" variants={sectionVariants}>
          <div className="homepage-header-content">
            <motion.span className="homepage-domain" variants={textVariants}>wompany.com</motion.span>
            <motion.button className="homepage-signin" variants={textVariants}>sign in</motion.button>
          </div>
          <div className="homepage-title-block">
            <div className="homepage-title">
              <motion.span className="homepage-title-the" variants={textVariants}>the</motion.span>
              <motion.span className="homepage-title-main" variants={textVariants}>Wallpaper</motion.span>
              <motion.span className="homepage-title-company" variants={textVariants}>company</motion.span>
            </div>
            <motion.div className="homepage-tagline" variants={textVariants}>generate stunning wallpapers for your company</motion.div>
          </div>
        </motion.header>

        {/* Colored Blocks - true infinite marquee effect, pure CSS */}
        <motion.section className="homepage-blocks-scroll" variants={sectionVariants}>
          <div className="stagger-left">
            <MarqueeRow images={row1} reverse={false} />
          </div>
          <div className="stagger-right">
            <MarqueeRow images={row2} reverse={true} />
          </div>
          <div className="stagger-left">
            <MarqueeRow images={row3} reverse={false} />
          </div>
        </motion.section>

        {/* Our Story */}
        <motion.section className="homepage-story" variants={sectionVariants}>
          <motion.h2 variants={textVariants}>Our Story</motion.h2>
          <motion.div className="homepage-story-content" variants={textVariants}>Content goes here</motion.div>
          <div className="homepage-story-space" />
        </motion.section>

        {/* Pricing */}
        <motion.section className="homepage-pricing" variants={sectionVariants}>
          <motion.h2 variants={textVariants}>Pricing</motion.h2>
          <div className="pricing-cards">
            {/* Basic */}
            <motion.div className="pricing-card" variants={sectionVariants}>
              <motion.div className="pricing-card-header" variants={textVariants}>BASIC</motion.div>
              <motion.div className="pricing-card-price" variants={textVariants}>$x<span>/mo</span></motion.div>
              <ul className="pricing-card-features">
                <motion.li variants={textVariants}>Access to All Features</motion.li>
                <motion.li variants={textVariants}>x lookups / per month</motion.li>
                <motion.li variants={textVariants}>No API Credits</motion.li>
                <motion.li variants={textVariants}>x Monitoring Quota</motion.li>
                <motion.li variants={textVariants}>60 minutes Monitoring interval</motion.li>
                <motion.li variants={textVariants}>20% discount on backorders</motion.li>
                <motion.li variants={textVariants}>Domain Name Appraisal <span className="coming-soon">Coming soon</span></motion.li>
                <motion.li variants={textVariants}>IP Monitoring <span className="coming-soon">Coming soon</span></motion.li>
                <motion.li variants={textVariants}>Backlink Monitoring <span className="coming-soon">Coming soon</span></motion.li>
              </ul>
              <motion.button className="pricing-card-cta" variants={textVariants}>Start free 14-day Trial</motion.button>
              <motion.div className="no-credit" variants={textVariants}>No credit card required</motion.div>
            </motion.div>
            {/* Professional */}
            <motion.div className="pricing-card pricing-card-popular" variants={sectionVariants}>
              <motion.div className="pricing-card-header" variants={textVariants}>PROFESSIONAL <span className="popular-badge">Popular</span></motion.div>
              <motion.div className="pricing-card-price" variants={textVariants}>$y<span>/mo</span></motion.div>
              <ul className="pricing-card-features">
                <motion.li variants={textVariants}>Access to All Features</motion.li>
                <motion.li variants={textVariants}>y lookups / per month</motion.li>
                <motion.li variants={textVariants}>y Monitoring Quota</motion.li>
                <motion.li variants={textVariants}>30K API Credits / month</motion.li>
                <motion.li variants={textVariants}>60 minutes Monitoring interval</motion.li>
                <motion.li variants={textVariants}>20% discount on backorders</motion.li>
                <motion.li variants={textVariants}>Domain Name Appraisal <span className="coming-soon">Coming soon</span></motion.li>
                <motion.li variants={textVariants}>IP Monitoring <span className="coming-soon">Coming soon</span></motion.li>
                <motion.li variants={textVariants}>Backlink Monitoring <span className="coming-soon">Coming soon</span></motion.li>
              </ul>
              <motion.button className="pricing-card-cta" variants={textVariants}>Start free 14-day Trial</motion.button>
              <motion.div className="no-credit" variants={textVariants}>No credit card required</motion.div>
            </motion.div>
            {/* Advanced */}
            <motion.div className="pricing-card" variants={sectionVariants}>
              <motion.div className="pricing-card-header" variants={textVariants}>ADVANCED</motion.div>
              <motion.div className="pricing-card-price" variants={textVariants}>$y<span>/mo</span></motion.div>
              <ul className="pricing-card-features">
                <motion.li variants={textVariants}>Access to All Features</motion.li>
                <motion.li variants={textVariants}>y lookups / per month</motion.li>
                <motion.li variants={textVariants}>y Monitoring Quota</motion.li>
                <motion.li variants={textVariants}>30K API Credits / month</motion.li>
                <motion.li variants={textVariants}>60 minutes Monitoring interval</motion.li>
                <motion.li variants={textVariants}>20% discount on backorders</motion.li>
                <motion.li variants={textVariants}>Domain Name Appraisal <span className="coming-soon">Coming soon</span></motion.li>
                <motion.li variants={textVariants}>IP Monitoring <span className="coming-soon">Coming soon</span></motion.li>
                <motion.li variants={textVariants}>Backlink Monitoring <span className="coming-soon">Coming soon</span></motion.li>
              </ul>
              <motion.button className="pricing-card-cta" variants={textVariants}>Start free 14-day Trial</motion.button>
              <motion.div className="no-credit" variants={textVariants}>No credit card required</motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer className="homepage-footer" variants={textVariants}>
          Crafted with luv from Jayden & Justin
        </motion.footer>
      </div>
    </motion.div>
  );
}

export default App;
