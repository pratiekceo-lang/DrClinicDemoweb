import { useState, useRef } from 'react';
import { Lottie, type LottieHandle } from 'lottie-react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { getTreatmentLottie } from '../data/treatmentLotties';

interface TreatmentLottieProps {
  serviceId: string;
  visualVariant?: string;
  title: string;
  className?: string;
}

const TECHNIQUE_TAGS: Record<string, string> = {
  'painless-endodontics': 'Single-Sitting Laser',
  'ceramic-implants': '3D CBCT Guided',
  'enamel-whitening': 'Desensitizing Sparkle',
  'porcelain-veneers': 'Golden Ratio Contouring',
};

// Treatments that show a real photo instead of the Lottie animation.
// Same box size as the Lottie cards (h-44), photo fills it with object-cover.
const PHOTO_CARDS: Record<string, { src: string; position: string }> = {
  'ceramic-implants': { src: '/assets/aistudio/Dental_Implants_image.png', position: '50% 50%' },
  'enamel-whitening': { src: '/assets/aistudio/Teeth_Reshaping.png', position: '45% 50%' },
};

export function TreatmentLottie({
  serviceId,
  visualVariant,
  title,
  className = '',
}: TreatmentLottieProps) {
  const lottieRef = useRef<LottieHandle>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const animationData = getTreatmentLottie(serviceId, visualVariant);
  const tag = TECHNIQUE_TAGS[serviceId] || 'Digital Guided';

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lottieRef.current) return;
    if (isPlaying) {
      lottieRef.current.pause();
      setIsPlaying(false);
    } else {
      lottieRef.current.play();
      setIsPlaying(true);
    }
  };

  if (serviceId === 'painless-endodontics' || visualVariant === 'rootcanal') {
    return (
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative w-full aspect-square rounded-xl overflow-hidden group select-none border border-[#E6DACB]/70 bg-white flex items-center justify-center p-5 ${className}`}
        role="region"
        aria-label={`${title} Illustration`}
      >
        <img
          src="/assets/aistudio/Screenshot_2026-11-25_183358_3a59886d.png"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/assets/aistudio/Screenshot_2026-11-25_183358_3a59886d.png';
          }}
          alt={title}
          className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2.5 right-2.5 z-10 hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#475133] text-[11px] font-medium shadow-2xs pointer-events-none">
          <Sparkles className="w-2.5 h-2.5 text-[#0071e3]" />
          <span>{tag}</span>
        </div>
      </div>
    );
  }

  const photoCard = PHOTO_CARDS[serviceId];
  if (photoCard) {
    return (
      <div
        className={`relative w-full h-44 rounded-xl overflow-hidden group select-none border border-[#E6DACB]/70 bg-[#EFE6DA] ${className}`}
        role="region"
        aria-label={`${title} Photo`}
      >
        <img
          src={photoCard.src}
          alt={title}
          loading="lazy"
          style={{ objectPosition: photoCard.position }}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2.5 right-2.5 z-10 hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#475133] text-[11px] font-medium shadow-2xs pointer-events-none">
          <Sparkles className="w-2.5 h-2.5 text-[#0071e3]" />
          <span>{tag}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full h-44 rounded-xl bg-gradient-to-b from-[#FAF5EE] to-[#EFE6DA] border border-[#E6DACB]/70 flex items-center justify-center overflow-hidden group select-none ${className}`}
      role="region"
      aria-label={`${title} Lottie Vector Animation`}
    >
      {/* Top Floating Badge: Lottie Animation Indicator */}
      <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#C66E23]/25 shadow-2xs pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C66E23] animate-pulse" aria-hidden="true" />
        <span className="text-[11px] font-semibold tracking-wider text-[#6E5B4B] uppercase">
          Lottie
        </span>
      </div>

      {/* Top Right: Technique Chip */}
      <div className="absolute top-2.5 right-2.5 z-10 hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#475133]/10 text-[#475133] text-[11px] font-medium pointer-events-none">
        <Sparkles className="w-2.5 h-2.5 text-[#C66E23]" />
        <span>{tag}</span>
      </div>

      {/* Lottie Vector Animation */}
      <div className="w-full h-full flex items-center justify-center p-2">
        <Lottie
          lottieRef={lottieRef}
          src={animationData}
          loop={true}
          autoplay={true}
          speed={isHovered ? 1.35 : 1.0}
          className="w-full h-full max-w-[210px] max-h-[155px] object-contain drop-shadow-xs transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Subtle Interactive Play/Pause Button on Bottom Right */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0.4 }}
        transition={{ duration: 0.18 }}
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${title} animation` : `Play ${title} animation`}
        className="absolute bottom-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white/95 border border-[#E6DACB] flex items-center justify-center text-[#2E1E14] hover:text-[#C66E23] hover:bg-white shadow-xs transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66E23]"
      >
        {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
      </motion.button>

      {/* Subtle Warm Amber Glow Gradient on Card Bottom */}
      <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-[#EFE6DA]/60 to-transparent pointer-events-none" />
    </div>
  );
}
