import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiX } from 'react-icons/fi';
import { workData, filterPills } from '../data/workData';

function WorkCard({ item, index, onOpen }) {
  const videoRef = useRef(null);

  const startPreview = () => {
    if (!window.matchMedia('(hover: hover)').matches || !videoRef.current) return;
    videoRef.current.play().catch(() => {});
  };

  const stopPreview = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <motion.article
      layout
      className="work-card glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      viewport={{ once: true, amount: 0.3 }}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <div className="work-card-media">
        <video
          ref={videoRef}
          src={item.video}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${item.title} preview`}
        />
        <button
          type="button"
          className="play-btn pulse"
          aria-label={`Play ${item.title}`}
          onClick={() => onOpen(item)}
        >
          <FiPlay />
        </button>
      </div>
      <div className="work-card-body">
        <h4>{item.title}</h4>
        <span>{item.category}</span>
      </div>
    </motion.article>
  );
}

export default function FeaturedWork() {
  const [active, setActive] = useState('All');
  const [selectedWork, setSelectedWork] = useState(null);
  const filtered = active === 'All' ? workData : workData.filter((work) => work.tags.includes(active));

  useEffect(() => {
    if (!selectedWork) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedWork(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedWork]);

  return (
    <section className="section" id="work">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">FEATURED WORK</span>
          <h2>Our Work Speaks Louder Than Pitches</h2>
          <p>A glimpse into the kind of ad creatives we build.</p>
        </motion.div>

        <div className="filter-pills">
          {filterPills.map((pill) => (
            <button
              type="button"
              key={pill}
              className={`pill ${active === pill ? 'pill-active' : ''}`}
              onClick={() => setActive(pill)}
            >
              {pill}
            </button>
          ))}
        </div>

        <div className="work-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <WorkCard key={item.id} item={item} index={index} onOpen={setSelectedWork} />
            ))}
          </AnimatePresence>
        </div>

        <div className="work-more">
          <a href="#contact" className="btn btn-outline">View More Work</a>
        </div>
      </div>

      <AnimatePresence>
        {selectedWork && (
          <motion.div
            className="work-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedWork.title} video`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedWork(null);
            }}
          >
            <motion.div
              className="work-modal-content"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                className="work-modal-close"
                aria-label="Close video"
                onClick={() => setSelectedWork(null)}
              >
                <FiX />
              </button>
              <video
                key={selectedWork.video}
                src={selectedWork.video}
                poster={selectedWork.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
              />
              <div className="work-modal-caption">
                <h4>{selectedWork.title}</h4>
                <span>{selectedWork.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
