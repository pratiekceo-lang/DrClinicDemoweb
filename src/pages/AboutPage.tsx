import { ArrowRight, Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO, DOCTOR_CREDENTIALS, type PageId } from '../data/clinicData';
import { DoctorPortraitArtwork } from '../components/ClinicVisuals';
import { SparkleButton } from '../components/SparkleButton';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onBookService: () => void;
}

export function AboutPage({ onNavigate, onBookService }: AboutPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-16 bg-[#fbfbfd] border-2 border-black rounded-3xl">
      {/* Doctor Profile Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5"
        >
          <DoctorPortraitArtwork />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-7 flex flex-col justify-center space-y-5"
        >
          <p className="text-xs font-semibold text-[#0071e3]">
            About Our Practice · {CLINIC_INFO.doctorCredentials}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1d1d1f] leading-tight">
            Thoughtful Dentistry Led by{' '}
            <span className="font-[family-name:var(--font-display)] text-[#0071e3]">
              {CLINIC_INFO.doctorName}
            </span>
          </h1>
          <p className="text-base text-[#3a3a3c] leading-relaxed">
            Dr. Vikas Allwani is a dental surgeon with over 12 years of experience, holding BDS and MDS qualifications in Conservative Dentistry &amp; Endodontics. With a background in clinical practice, dental education, and research, he specialises in root canal treatments, restorative dentistry, and preserving natural teeth.
          </p>
          <p className="text-base text-[#3a3a3c] leading-relaxed">
            Having served as an Assistant Professor at Government Dental College &amp; Hospital, Mumbai, and worked as a Consultant Endodontist with more than 15 clinics, he brings extensive clinical and academic experience to his practice.
          </p>
          <p className="text-base text-[#3a3a3c] leading-relaxed">
            His focus is on providing personalised dental care, helping patients understand their treatment options, and supporting long-term oral health.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <SparkleButton
              size="lg"
              onClick={onBookService}
              className="rounded-full"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </SparkleButton>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#d2d2d7] text-sm font-semibold text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors cursor-pointer"
            >
              View Clinical Services
            </button>
          </div>
        </motion.div>
      </section>

      {/* Credentials Timeline */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#0071e3]">Education & Training</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f]">
            Clinical Background
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOCTOR_CREDENTIALS.map((cred, idx) => (
            <motion.div
              key={cred.period}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="bg-white rounded-2xl border border-[#d2d2d7] p-6 space-y-3 shadow-2xs"
            >
              <p className="text-xs font-semibold text-[#0071e3] tabular-nums">{cred.period}</p>
              <h3 className="text-lg font-bold text-[#1d1d1f] leading-snug">{cred.title}</h3>
              <p className="text-sm text-[#3a3a3c] leading-relaxed">{cred.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Studio Standards Alternate Section */}
      <section className="bg-[#f5f5f7] rounded-3xl p-8 sm:p-10 text-[#1d1d1f] border border-[#d2d2d7]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <ShieldCheck className="w-6 h-6 text-[#0071e3]" />
            <h3 className="text-lg font-bold">Class-B Sterilization</h3>
            <p className="text-sm text-[#3a3a3c] leading-relaxed">
              Every instrument undergoes vacuum autoclave sterilization and is unsealed cleanly in front of you.
            </p>
          </div>
          <div className="space-y-2">
            <Award className="w-6 h-6 text-[#0071e3]" />
            <h3 className="text-lg font-bold">Digital Impressions</h3>
            <p className="text-sm text-[#3a3a3c] leading-relaxed">
              Optical 3D intraoral scanning eliminates uncomfortable putty molds for crowns, veneers, and aligners.
            </p>
          </div>
          <div className="space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#0071e3]" />
            <h3 className="text-lg font-bold">Transparent Estimates</h3>
            <p className="text-sm text-[#3a3a3c] leading-relaxed">
              Written treatment options and exact fees are reviewed together before any procedure begins.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
