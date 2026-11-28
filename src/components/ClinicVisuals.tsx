import { motion } from 'motion/react';
import type { DentalService } from '../data/clinicData';

export function HeroStudioArtwork({ activeSlide }: { activeSlide: number }) {
  return (
    <div className="relative w-full h-full min-h-[340px] lg:min-h-[460px] bg-[#EFE6DA] rounded-tl-[96px] rounded-tr-3xl rounded-b-3xl overflow-hidden border border-[#E6DACB]">
      {/* Video Overlay inside Hero Studio visual container */}
      <div className="absolute inset-0 z-10 w-full h-full overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-90"
        >
          <source src="/assets/aistudio/gemini_generated_video_8a5543b2_811903b2.mp4" type="video/mp4" />
          <source src="/assets/aistudio/gemini_generated_video_8a5543b2_811903b2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Warm Gradient Scrim for editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E1E14]/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Floating Subtle Botanical & Clinical Highlight Cards */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-6 z-20 bg-white/95 backdrop-blur-sm border border-[#E6DACB] rounded-2xl px-4 py-3 shadow-sm max-w-[210px]"
      >
        {activeSlide === 0 ? (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FBEBDD] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#C66E23]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M7 13c1.5 2 3.2 3 5 3s3.5-1 5-3" strokeLinecap="round" />
                <path d="M12 3c-4.5 0-7 3-7 7.5 0 3.5 1.5 7 3 9 .8 1 2 .5 2.4-.8L11.2 16c.3-.8 1.3-.8 1.6 0l.8 2.7c.4 1.3 1.6 1.8 2.4.8 1.5-2 3-5.5 3-9C19 6 16.5 3 12 3z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#2E1E14] leading-tight">12+ Years</p>
              <p className="text-[12px] text-[#3a3a3c] leading-tight mt-0.5">of Experience</p>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[12px] font-medium text-[#C66E23]">
              {activeSlide === 1 ? '3D Guided Precision' : 'Gentle Protocol'}
            </p>
            <p className="text-sm font-semibold text-[#2E1E14] mt-0.5">
              {activeSlide === 1 ? 'CBCT & Intraoral Scan' : 'Warm-water hygiene'}
            </p>
          </>
        )}
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="hidden sm:flex absolute bottom-16 right-6 z-20 bg-[#2E1E14] text-[#FAF5EE] rounded-2xl px-4 py-3 shadow-md items-center gap-3"
      >
        <div className="w-8 h-8 rounded-full bg-[#C66E23] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 13c1.5 2 3.2 3 5 3s3.5-1 5-3" strokeLinecap="round" />
            <path d="M12 3c-4.5 0-7 3-7 7.5 0 3.5 1.5 7 3 9 .8 1 2 .5 2.4-.8L11.2 16c.3-.8 1.3-.8 1.6 0l.8 2.7c.4 1.3 1.6 1.8 2.4.8 1.5-2 3-5.5 3-9C19 6 16.5 3 12 3z" />
          </svg>
        </div>
        <div>
          <p className="text-xs text-[#E6DACB]">Consulting Dentist</p>
          <p className="text-sm font-semibold whitespace-nowrap">Dr. Vikas Allwani</p>
        </div>
      </motion.div>
    </div>
  );
}

// Real photos for the Services page cards (same box size as the old illustrations).
const SERVICE_PHOTOS: Record<string, { src: string; position: string }> = {
  'comprehensive-checkup': { src: '/assets/aistudio/service_checkup_hygiene.png', position: '50% 40%' },
  'enamel-whitening': { src: '/assets/aistudio/service_teeth_whitening.png', position: '50% 40%' },
  'ceramic-implants': { src: '/assets/aistudio/service_dental_implants.png', position: '50% 30%' },
  'clear-aligners': { src: '/assets/aistudio/service_clear_aligners.png', position: '50% 50%' },
  'porcelain-veneers': { src: '/assets/aistudio/service_teeth_reshaping.png', position: '50% 50%' },
  'painless-endodontics': { src: '/assets/aistudio/service_root_canals.png', position: '50% 50%' },
};

export function ServiceIllustration({
  variant,
  serviceId,
  title,
}: {
  variant: DentalService['visualVariant'];
  serviceId?: string;
  title?: string;
}) {
  const photo = serviceId ? SERVICE_PHOTOS[serviceId] : undefined;
  if (photo) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-44 rounded-xl bg-[#EFE6DA] overflow-hidden relative"
      >
        <img
          src={photo.src}
          alt={title ?? ''}
          loading="lazy"
          style={{ objectPosition: photo.position }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    );
  }
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-full h-44 rounded-xl bg-[#EFE6DA] flex items-center justify-center p-5 overflow-hidden relative"
    >
      <svg viewBox="0 0 160 120" className="w-full h-full max-w-[140px]" aria-hidden="true">
        {/* Soft Shadow Pedestal */}
        <ellipse cx="80" cy="102" rx="46" ry="8" fill="#D5C5B2" opacity="0.7" />
        {variant === 'hygiene' && (
          <g>
            <path
              d="M80 24 C63 24 54 36 54 52 C54 67 60 82 66 91 C69 95 73 93 74 87 L77 74 C78 70 82 70 83 74 L86 87 C87 93 91 95 94 91 C100 82 106 67 106 52 C106 36 97 24 80 24 Z"
              fill="#FAF5EE"
              stroke="#2E1E14"
              strokeWidth="2.5"
            />
            <path d="M68 42 Q80 48 92 42" fill="none" stroke="#C66E23" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="114" cy="34" r="5" fill="#475133" />
            <circle cx="44" cy="40" r="3.5" fill="#C66E23" />
          </g>
        )}
        {variant === 'whitening' && (
          <g>
            <path
              d="M80 22 C62 22 52 35 52 52 C52 68 59 84 65 92 C68 96 73 93 74 87 L77 75 C78 71 82 71 83 75 L86 87 C87 93 92 96 95 92 C101 84 108 68 108 52 C108 35 98 22 80 22 Z"
              fill="#FFFFFF"
              stroke="#C66E23"
              strokeWidth="2.5"
            />
            <path d="M116 26 L120 34 L128 38 L120 42 L116 50 L112 42 L104 38 L112 34 Z" fill="#C66E23" />
            <path d="M40 52 L42 57 L47 59 L42 61 L40 66 L38 61 L33 59 L38 57 Z" fill="#475133" />
          </g>
        )}
        {variant === 'implant' && (
          <g>
            <path
              d="M80 20 C65 20 57 30 57 44 C57 52 62 58 68 60 L92 60 C98 58 103 52 103 44 C103 30 95 20 80 20 Z"
              fill="#FAF5EE"
              stroke="#2E1E14"
              strokeWidth="2.5"
            />
            <rect x="70" y="60" width="20" height="8" rx="2" fill="#475133" />
            <path d="M72 68 L88 68 L85 96 L75 96 Z" fill="#C66E23" />
            <line x1="70" y1="75" x2="90" y2="75" stroke="#FAF5EE" strokeWidth="2" />
            <line x1="71" y1="82" x2="89" y2="82" stroke="#FAF5EE" strokeWidth="2" />
            <line x1="72" y1="89" x2="88" y2="89" stroke="#FAF5EE" strokeWidth="2" />
          </g>
        )}
        {variant === 'aligner' && (
          <g>
            <path
              d="M40 62 C44 34 62 24 80 24 C98 24 116 34 120 62 C110 68 95 70 80 70 C65 70 50 68 40 62 Z"
              fill="#FAF5EE"
              stroke="#475133"
              strokeWidth="2.5"
            />
            <path
              d="M52 56 C56 40 67 34 80 34 C93 34 104 40 108 56"
              fill="none"
              stroke="#C66E23"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <line x1="65" y1="36" x2="65" y2="66" stroke="#D5C5B2" strokeWidth="1.5" />
            <line x1="80" y1="32" x2="80" y2="68" stroke="#D5C5B2" strokeWidth="1.5" />
            <line x1="95" y1="36" x2="95" y2="66" stroke="#D5C5B2" strokeWidth="1.5" />
          </g>
        )}
        {variant === 'veneer' && (
          <g>
            <rect x="46" y="34" width="20" height="36" rx="8" fill="#FAF5EE" stroke="#2E1E14" strokeWidth="2.2" />
            <rect x="70" y="30" width="20" height="42" rx="8" fill="#FFFFFF" stroke="#C66E23" strokeWidth="2.5" />
            <rect x="94" y="34" width="20" height="36" rx="8" fill="#FAF5EE" stroke="#2E1E14" strokeWidth="2.2" />
            <path d="M52 80 Q80 94 108 80" fill="none" stroke="#C66E23" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {variant === 'rootcanal' && (
          <g>
            <path
              d="M80 22 C63 22 54 34 54 50 C54 66 60 82 66 91 C69 95 73 93 74 87 L77 73 C78 69 82 69 83 73 L86 87 C87 93 91 95 94 91 C100 82 106 66 106 50 C106 34 97 22 80 22 Z"
              fill="#FAF5EE"
              stroke="#2E1E14"
              strokeWidth="2.5"
            />
            <path d="M74 44 L71 84 M86 44 L89 84" stroke="#C66E23" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="80" cy="40" r="7" fill="#475133" opacity="0.2" stroke="#475133" strokeWidth="2" />
          </g>
        )}
        {variant === 'crown' && (
          <g>
            <path
              d="M52 70 L56 38 L70 50 L80 30 L90 50 L104 38 L108 70 Z"
              fill="#FAF5EE"
              stroke="#C66E23"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect x="52" y="74" width="56" height="10" rx="5" fill="#475133" />
          </g>
        )}
        {variant === 'checkup' && (
          <g>
            <circle cx="76" cy="54" r="24" fill="#FAF5EE" stroke="#2E1E14" strokeWidth="2.5" />
            <line x1="94" y1="71" x2="114" y2="90" stroke="#C66E23" strokeWidth="5" strokeLinecap="round" />
            <path d="M67 54 L74 61 L87 46" fill="none" stroke="#475133" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}

export function PhilosophyCardArtwork({ variant }: { variant: 'diagnostics' | 'minimal' | 'comfort' }) {
  return (
    <div className="w-full h-36 bg-[#d4e6ff] flex items-center justify-center p-4">
      <svg viewBox="0 0 140 100" className="w-full h-full" aria-hidden="true">
        {variant === 'diagnostics' && (
          <g>
            <rect x="26" y="18" width="88" height="58" rx="10" fill="#ffffff" stroke="#0071e3" strokeWidth="2" />
            <path d="M40 52 Q56 32 70 48 T100 42" fill="none" stroke="#0071e3" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="48" cy="34" r="5" fill="#0071e3" />
            <line x1="58" y1="84" x2="82" y2="84" stroke="#0071e3" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {variant === 'minimal' && (
          <g>
            <path
              d="M70 18 C54 18 45 30 45 45 C45 60 52 75 58 84 C61 88 65 86 66 80 L69 68 C70 64 70 64 71 68 L74 80 C75 86 79 88 82 84 C88 75 95 60 95 45 C95 30 86 18 70 18 Z"
              fill="#ffffff"
              stroke="#0071e3"
              strokeWidth="2.2"
            />
            <path d="M56 38 Q70 28 84 38" fill="none" stroke="#0071e3" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {variant === 'comfort' && (
          <g>
            <circle cx="70" cy="48" r="28" fill="#0071e3" opacity="0.16" />
            <path
              d="M52 62 C52 44 62 34 70 24 C78 34 88 44 88 62 C88 72 80 80 70 80 C60 80 52 72 52 62 Z"
              fill="#ffffff"
              stroke="#0071e3"
              strokeWidth="2.2"
            />
            <path d="M70 36 L70 72 M70 54 L80 46 M70 60 L60 52" stroke="#0071e3" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function DoctorPortraitArtwork() {
  return (
    <div className="w-full h-full min-h-[360px] bg-[#EFE6DA] rounded-3xl border border-[#E6DACB] overflow-hidden relative shadow-sm">
      <img
        src="/assets/aistudio/6eb06663-85a4-437c-8b6c-c9020fbcf70c-clean_be27eb25.png"
        onError={(e) => {
          (e.target as HTMLImageElement).src = '/assets/aistudio/6eb06663-85a4-437c-8b6c-c9020fbcf70c-clean_be27eb25.png';
        }}
        alt="Dr. Vikas Allwani in clinic"
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
        <p className="font-bold text-lg">Dr. Vikas Allwani</p>
        <p className="text-xs text-[#E6DACB]">MDS · Conservative Dentistry &amp; Endodontics</p>
      </div>
    </div>
  );
}
