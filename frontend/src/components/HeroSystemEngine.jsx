import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  FiCpu,
  FiActivity,
  FiZap,
  FiShield,
  FiRadio,
  FiLayers,
  FiTerminal,
  FiCheckCircle,
  FiRefreshCw
} from 'react-icons/fi';

export default function HeroSystemEngine() {
  const containerRef = useRef(null);

  // 3D Parallax tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 150,
    damping: 20
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 150,
    damping: 20
  });

  const [activeTab, setActiveTab] = useState('pipeline');
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((p) => (p + 1) % 4);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[540px] aspect-[4/3.5] flex items-center justify-center p-2 sm:p-4 select-none"
      style={{ perspective: 1200 }}
    >
      {/* Background Volumetric Glows */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-40 blur-[70px] transition-all duration-700"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.35), rgba(99, 102, 241, 0.2), transparent 70%)'
        }}
      />

      {/* 3D Holographic Perspective Chassis */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        className="relative w-full h-full rounded-2xl border border-white/[0.12] bg-[#070b14]/85 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.85)] p-5 flex flex-col justify-between overflow-hidden"
      >
        {/* Optical Glass Sheen Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 45%, rgba(56,189,248,0.08) 100%)'
          }}
        />

        {/* Cyber Scanning Line */}
        <motion.div
          animate={{ y: ['-100%', '400%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-sky-400/[0.04] to-transparent"
        />

        {/* ── Top Console Header ── */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="h-3 w-px bg-white/10 mx-1" />
            <div className="flex items-center gap-1.5 text-[11px] font-mono tracking-wider text-neutral-300">
              <FiTerminal className="text-sky-400" />
              <span>MESSIORA.OS // v4.2</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[10px] font-mono font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE
            </span>
          </div>
        </div>

        {/* ── Mid Section: Live Telemetry & Architecture ── */}
        <div className="relative z-10 my-auto py-3 space-y-4">
          {/* Real-time Processing Matrix */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
              <div className="flex items-center justify-between text-neutral-400 text-[10px] font-mono uppercase mb-1">
                <span>Inference</span>
                <FiZap className="text-amber-400" size={11} />
              </div>
              <div className="text-base font-bold font-mono text-white">4.2 ms</div>
              <div className="text-[9px] text-emerald-400 font-mono mt-0.5">Ultra-low latency</div>
            </div>

            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
              <div className="flex items-center justify-between text-neutral-400 text-[10px] font-mono uppercase mb-1">
                <span>PLC / IoT</span>
                <FiActivity className="text-sky-400" size={11} />
              </div>
              <div className="text-base font-bold font-mono text-white">100.0%</div>
              <div className="text-[9px] text-sky-400 font-mono mt-0.5">Real-time sync</div>
            </div>

            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
              <div className="flex items-center justify-between text-neutral-400 text-[10px] font-mono uppercase mb-1">
                <span>Security</span>
                <FiShield className="text-emerald-400" size={11} />
              </div>
              <div className="text-base font-bold font-mono text-white">EAL6+</div>
              <div className="text-[9px] text-emerald-400 font-mono mt-0.5">Zero-trust arch</div>
            </div>
          </div>

          {/* Core Pipeline Interactive Diagram */}
          <div className="relative rounded-xl border border-sky-500/20 bg-gradient-to-r from-sky-500/[0.06] via-blue-500/[0.04] to-indigo-500/[0.06] p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-3 text-[11px] font-mono text-neutral-300">
              <span className="flex items-center gap-1.5 text-sky-400">
                <FiRadio className="animate-spin text-sky-400" style={{ animationDuration: '4s' }} />
                AUTOMATION PIPELINE STREAM
              </span>
              <span className="text-neutral-500 text-[10px]">LK-COL ⇄ KR-DAE</span>
            </div>

            {/* Pipeline Flow Stages */}
            <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-mono">
              {[
                { label: 'EDGE HARDWARE', sub: 'Sensors / PCB', active: pulse === 0 },
                { label: 'SMART CONTROL', sub: 'PLC / SCADA', active: pulse === 1 },
                { label: 'NEURAL CORE', sub: 'AI / Vision', active: pulse === 2 },
                { label: 'CLOUD SYSTEM', sub: 'Enterprise APIs', active: pulse === 3 }
              ].map((stage, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg border transition-all duration-500 ${
                    stage.active
                      ? 'border-sky-400 bg-sky-500/20 text-white shadow-[0_0_15px_rgba(56,189,248,0.35)] scale-[1.03]'
                      : 'border-white/[0.07] bg-black/30 text-neutral-400'
                  }`}
                >
                  <div
                    className={`font-bold text-[9px] truncate ${
                      stage.active ? 'text-sky-300' : 'text-neutral-300'
                    }`}
                  >
                    {stage.label}
                  </div>
                  <div className="text-[8px] opacity-75 mt-0.5">{stage.sub}</div>
                </div>
              ))}
            </div>

            {/* Dynamic Activity Graph */}
            <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-neutral-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <FiCheckCircle size={10} /> Continuous telemetry active
              </span>
              <span className="text-sky-300 font-semibold">99.98% Model Precision</span>
            </div>
          </div>
        </div>

        {/* ── Console Footer ── */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-400 border-t border-white/[0.08] pt-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            <span>Industrial IoT + AI Autonomous Engine</span>
          </div>
          <div className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors">
            <FiLayers size={11} className="text-sky-400" />
            <span>Integrated Stack</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
