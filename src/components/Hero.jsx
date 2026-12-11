import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const christmasPhotos = [
  'WhatsApp Image 2026-12-11 at 4.04.11 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.11 AM.jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.12 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.12 AM (2).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.12 AM (3).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.12 AM.jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.17 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.17 AM (2).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.17 AM (3).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.17 AM.jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.18 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.18 AM (2).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.18 AM (3).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.18 AM (4).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.18 AM (5).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.18 AM.jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.19 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.19 AM (2).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.19 AM (3).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.19 AM (4).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.19 AM (5).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.19 AM.jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.20 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.20 AM (2).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.20 AM (3).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.20 AM (4).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.20 AM (5).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.20 AM.jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.21 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.21 AM (2).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.21 AM (3).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.21 AM (4).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.21 AM.jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.22 AM (1).jpeg',
  'WhatsApp Image 2026-12-11 at 4.04.22 AM.jpeg',
];

const christmasTaglines = [
  'A little Christmas magic, a whole lot of joy.',
  'Making merry memories together at Flourish Tendercare.',
  'The brightest season is even brighter when we celebrate together.',
  'Joy, laughter, and the wonder of Christmas.',
  'Celebrating the season with our wonderful Flourish family.',
  'Little moments, big smiles, and Christmas cheer.',
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrent((index) => (index + 1) % christmasPhotos.length);
    }, 5500);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const nextPhoto = new Image();
    nextPhoto.src = `/christmass/${encodeURIComponent(christmasPhotos[(current + 1) % christmasPhotos.length])}`;
  }, [current]);

  const showPrevious = () => {
    setCurrent((index) => (index - 1 + christmasPhotos.length) % christmasPhotos.length);
  };

  const showNext = () => {
    setCurrent((index) => (index + 1) % christmasPhotos.length);
  };

  return (
    <main className="christmas-home" aria-roledescription="carousel" aria-label="Christmas celebration photos">
      <img
        key={christmasPhotos[current]}
        className="christmas-home-photo"
        src={`/christmass/${encodeURIComponent(christmasPhotos[current])}`}
        alt={`Flourish Tendercare Christmas celebration ${current + 1}`}
        fetchPriority="high"
      />
      <div className="christmas-home-shade" />

      <div className="christmas-home-content" aria-live="polite">
        <p className="christmas-home-eyebrow"><Sparkles size={17} aria-hidden="true" /> Flourish Tendercare presents</p>
        <h1>Christmas Carol Celebration</h1>
        <p className="christmas-home-tagline">{christmasTaglines[current % christmasTaglines.length]}</p>
        <a className="christmas-home-cta" href="/christmas">Open Programme List</a>
      </div>

      <div className="christmas-home-controls">
        <button type="button" onClick={showPrevious} aria-label="Previous Christmas photo">
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <span aria-label={`Photo ${current + 1} of ${christmasPhotos.length}`}>
          {String(current + 1).padStart(2, '0')} <span aria-hidden="true">/</span> {String(christmasPhotos.length).padStart(2, '0')}
        </span>
        <button type="button" onClick={showNext} aria-label="Next Christmas photo">
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}

export default Hero;
