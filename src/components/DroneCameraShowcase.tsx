import React, { useState } from 'react';
import { Camera, Compass, Film, Aperture } from 'lucide-react';
import { useScrollProgress, useScrollReveal } from '../hooks/useScrollReveal';
import { STUDIO_INFO } from '../data/seedData';
import { getImageUrl } from '@/src/utils/imageHelper';

interface CameraAnglePreset {
  id: string;
  label: string;
  lens: string;
  angleTitle: string;
  description: string;
  image: string;
  transformClass: string;
}

const CAMERA_ANGLES: CameraAnglePreset[] = [
  {
    id: 'angle-eye',
    label: '85mm Prime Portrait',
    lens: '85mm · f/1.4 · Eye-Level Window Light',
    angleTitle: 'Intimate Bridal & Editorial Portraits',
    description:
      'Creamy optical compression isolates the subject with luminous skin tones and delicate textile detail.',
    image: '/src/assets/images/portrait_bridal_editorial_1797535128770.jpg',
    transformClass: 'scale-100',
  },
  {
    id: 'angle-low',
    label: '35mm Low-Angle Majesty',
    lens: '35mm · f/1.8 · Architectural Tilt',
    angleTitle: 'Palace Arches & Grand Entrances',
    description:
      'Subtle upward perspective captures sandstone heritage domes while keeping couples centered in warm light.',
    image: '/src/assets/images/hero_royal_wedding_1797535128316.jpg',
    transformClass: 'scale-[1.03]',
  },
  {
    id: 'angle-aerial',
    label: '24mm Overhead Aerial Drone',
    lens: '24mm Gimbal · 4K 60fps · Top-Down Reveal',
    angleTitle: 'Sweeping Courtyard & Mandap Geography',
    description:
      'Whisper-quiet stabilized aerial flyovers reveal hundreds of glowing lanterns and symmetrical floral mandaps.',
    image: '/src/assets/images/hero_aerial_drone_1797535128193.jpg',
    transformClass: 'scale-[1.02]',
  },
  {
    id: 'angle-candid',
    label: '50mm Motion Documentary',
    lens: '50mm · f/1.2 · Natural Eye Perspective',
    angleTitle: 'Unscripted Haldi & Sangeet Energy',
    description:
      'Zero-intrusion framing preserves real laughter, floating petals, and spontaneous family embraces.',
    image: '/src/assets/images/hero_haldi_sangeet_1797535128211.jpg',
    transformClass: 'scale-100',
  },
];

export const DroneCameraShowcase: React.FC = () => {
  const [selectedAngleId, setSelectedAngleId] = useState<string>(CAMERA_ANGLES[2].id);
  const scrollY = useScrollProgress();
  const headerReveal = useScrollReveal();
  const leftCardReveal = useScrollReveal();
  const rightCardReveal = useScrollReveal();

  const selectedAngle =
    CAMERA_ANGLES.find((a) => a.id === selectedAngleId) || CAMERA_ANGLES[0];

  // Subtle compositor-only scroll parallax capped gently
  const droneParallaxX = Math.min(28, Math.max(-20, (scrollY - 500) * 0.03));
  const imageTiltDeg = Math.min(2, Math.max(-2, (scrollY - 700) * 0.004));

  return (
    <section id="camera-drone" className="py-16 sm:py-24 bg-[#F3ECE0] border-b border-[#E5DACB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerReveal.ref}
          className={`camera-reveal ${headerReveal.isVisible ? 'is-visible' : ''} max-w-3xl`}
        >
          <p className="text-xs font-semibold tracking-wide text-[#8B6B4A]">
            Camera Angles &amp; Aerial Cinema · {STUDIO_INFO.name}
          </p>
          <h2 className="font-editorial mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1A17] text-balance">
            Every Angle Choreographed from Ground Prime to Aerial Horizon
          </h2>
          <p className="mt-3 text-base text-[#5E5248] leading-relaxed">
            Scroll through our signature camera perspectives and watch our aerial gimbal craft
            cinema-grade wedding frames. Select any lens angle below to inspect its framing.
          </p>
        </div>

        {/* Interactive Camera Angle + Animated Drone Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Animated Drone + Live Framed Lens Viewport */}
          <div
            ref={leftCardReveal.ref}
            className={`lg:col-span-7 camera-tilt-left ${
              leftCardReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] rounded-2xl overflow-hidden bg-[#1F1A17] border border-[#D8CBB8]">
              
              <img
                src={getImageUrl(selectedAngle.image)}
                alt={selectedAngle.angleTitle}
                referrerPolicy="no-referrer"
                style={{
                  transform: `scale(1.04) rotate(${imageTiltDeg}deg)`,
                  transition: 'transform 250ms ease-out',
                }}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/85 via-[#1F1A17]/20 to-[#1F1A17]/35" />

              {/* Animated Flying Drone SVG Overlay */}
              <div
                className="pointer-events-none absolute top-6 right-6 sm:top-8 sm:right-10 z-20"
                style={{
                  transform: `translate3d(${droneParallaxX}px, 0, 0)`,
                  transition: 'transform 200ms ease-out',
                }}
              >
                <div className="animate-drone-glide flex flex-col items-center">
                  <svg
                    width="136"
                    height="68"
                    viewBox="0 0 136 68"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="drop-shadow-lg"
                  >
                    {/* Left & Right Rotors */}
                    <g className="animate-rotor origin-[22px_18px]">
                      <ellipse cx="22" cy="18" rx="20" ry="3" fill="#FAF6EF" fillOpacity="0.85" />
                    </g>
                    <g className="animate-rotor origin-[114px_18px]">
                      <ellipse cx="114" cy="18" rx="20" ry="3" fill="#FAF6EF" fillOpacity="0.85" />
                    </g>
                    {/* Drone Arms */}
                    <path
                      d="M22 20L48 30H88L114 20"
                      stroke="#E5DACB"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <rect x="20" y="17" width="4" height="7" rx="2" fill="#B88B4A" />
                    <rect x="112" y="17" width="4" height="7" rx="2" fill="#B88B4A" />
                    {/* Central Fuselage */}
                    <rect
                      x="46"
                      y="24"
                      width="44"
                      height="14"
                      rx="7"
                      fill="#FFFDF9"
                      stroke="#8B6B4A"
                      strokeWidth="1.5"
                    />
                    {/* Gimbal & Cinema Lens */}
                    <g className="animate-gimbal origin-[68px_38px]">
                      <line x1="68" y1="38" x2="68" y2="45" stroke="#B88B4A" strokeWidth="2.5" />
                      <circle cx="68" cy="51" r="8" fill="#1F1A17" stroke="#E5DACB" strokeWidth="2" />
                      <circle cx="68" cy="51" r="3.5" fill="#B88B4A" />
                    </g>
                    {/* Subtle Beam Cone */}
                    <path
                      d="M62 59L46 68H90L74 59H62Z"
                      fill="#FAF6EF"
                      fillOpacity="0.14"
                    />
                  </svg>
                  <span className="mt-1 text-[11px] font-mono text-[#FAF6EF]/85 tracking-wide">
                    4K Aerial Gimbal · Active Flight
                  </span>
                </div>
              </div>

              {/* Camera Rule-of-Thirds Grid Overlay */}
              <div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-3 grid-rows-3 opacity-20">
                <div className="border-r border-b border-[#FFFDF9]" />
                <div className="border-r border-b border-[#FFFDF9]" />
                <div className="border-b border-[#FFFDF9]" />
                <div className="border-r border-b border-[#FFFDF9]" />
                <div className="border-r border-b border-[#FFFDF9]" />
                <div className="border-b border-[#FFFDF9]" />
                <div className="border-r border-[#FFFDF9]" />
                <div className="border-r border-[#FFFDF9]" />
                <div />
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 p-6 z-20 text-[#FFFDF9]">
                <p className="font-mono text-xs text-[#E5DACB] tabular-nums">
                  {selectedAngle.lens}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
                  {selectedAngle.angleTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#F3ECE0]/90 max-w-xl">
                  {selectedAngle.description}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Selectable Camera Angle Controls */}
          <div
            ref={rightCardReveal.ref}
            className={`lg:col-span-5 camera-tilt-right ${
              rightCardReveal.isVisible ? 'is-visible' : ''
            } flex flex-col justify-between gap-4`}
          >
            <div className="space-y-3">
              {CAMERA_ANGLES.map((angle, index) => {
                const isSelected = angle.id === selectedAngleId;
                const Icon =
                  index === 0 ? Aperture : index === 1 ? Compass : index === 2 ? Film : Camera;
                return (
                  <button
                    key={angle.id}
                    type="button"
                    onClick={() => setSelectedAngleId(angle.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-[#8B6B4A] shadow-sm'
                        : 'bg-[#FAF6EF]/80 border-[#E5DACB] hover:bg-[#FFFDF9] hover:border-[#CBBBA3]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[#8B6B4A] text-[#FFFDF9]'
                              : 'bg-[#F3ECE0] text-[#5E5248]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm sm:text-base text-[#1F1A17]">
                            0{index + 1}. {angle.label}
                          </p>
                          <p className="font-mono text-xs text-[#847568] mt-0.5 tabular-nums">
                            {angle.lens}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold whitespace-nowrap ${
                          isSelected ? 'text-[#8B6B4A]' : 'text-[#847568]'
                        }`}
                      >
                        {isSelected ? 'Viewing' : 'Inspect'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#E5DACB]">
              <p className="text-xs font-semibold text-[#8B6B4A]">
                Custom Aerial &amp; Multi-Cam Planning
              </p>
              <p className="mt-1 text-sm text-[#5E5248]">
                Every Platinum &amp; Custom package by {STUDIO_INFO.name} supports dual-camera
                candid teams plus stabilized 4K drone flights. Call{' '}
                <a
                  href={`tel:${STUDIO_INFO.contact}`}
                  className="font-mono font-semibold text-[#1F1A17] underline decoration-[#8B6B4A]"
                >
                  {STUDIO_INFO.contact}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
