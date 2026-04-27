/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  User, 
  Users, 
  Settings, 
  X, 
  Info, 
  ChevronRight, 
  ChevronLeft,
  Plus,
  Trash2,
  Edit2
} from 'lucide-react';
import { INITIAL_DATA, DIMENSION_INFO, Artwork, CreatorType, Dimension } from './data';

// --- Sound Utility ---
const playInteractionSound = (effect: 'child' | 'adult' | 'joint' | 'hover' | 'card' | 'transition' | 'ambient') => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const masterGain = audioCtx.createGain();
    masterGain.connect(audioCtx.destination);
    masterGain.gain.setValueAtTime(0.06, audioCtx.currentTime); // Low volume for luxury feel

    if (effect === 'child') {
      // Soft high-frequency tap, clean glass touch (0.12s)
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.connect(g);
      g.connect(masterGain);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.12);
      
      g.gain.setValueAtTime(0.4, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } 
    else if (effect === 'adult') {
      // Low magnetic click, stable and subtle (0.1s)
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();
      
      osc.connect(g);
      g.connect(filter);
      filter.connect(masterGain);
      
      osc.type = 'sine'; 
      osc.frequency.setValueAtTime(180, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.1);
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, audioCtx.currentTime);
      
      g.gain.setValueAtTime(0.5, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } 
    else if (effect === 'joint') {
      // Mid metallic touch with tiny motion tail (0.22s)
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.connect(g);
      g.connect(masterGain);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, audioCtx.currentTime + 0.22);
      
      g.gain.setValueAtTime(0.3, audioCtx.currentTime);
      g.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.22);
    }
    else if (effect === 'hover') {
      // Near-silent micro-tick
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.connect(g);
      g.connect(masterGain);
      osc.frequency.setValueAtTime(3000, audioCtx.currentTime);
      g.gain.setValueAtTime(0.05, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.005);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.01);
    }
    else if (effect === 'card') {
      // Soft clean friction
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.connect(g);
      g.connect(masterGain);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(80, audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(120, audioCtx.currentTime + 0.3);
      g.gain.setValueAtTime(0.2, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    }
    else if (effect === 'transition') {
      // Very short pure whoosh
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.connect(g);
      g.connect(masterGain);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(100, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.15);
      g.gain.setValueAtTime(0.15, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    }
    else if (effect === 'ambient') {
      // Museum-style ethereal drone
      const frequencies = [220, 277.18, 329.63, 440]; // A major resonance
      frequencies.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.connect(g);
        g.connect(masterGain);
        g.gain.setValueAtTime(0, audioCtx.currentTime);
        g.gain.linearRampToValueAtTime(0.03, audioCtx.currentTime + 2 + i);
        g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 8 + i);
        osc.start();
        osc.stop(audioCtx.currentTime + 10);
      });
    }
  } catch (e) {
    console.warn("Audio Context error:", e);
  }
};

// --- Components ---

const ArtworkStar = ({ 
  artwork, 
  onClick, 
  isSelected,
  index,
  isInitialLoad 
}: { 
  artwork: Artwork; 
  onClick: () => void;
  isSelected: boolean;
  index: number;
  isInitialLoad: boolean;
}) => {
  const { dimensions, creator, title } = artwork;
  
  const outerSize = 54;

  const renderShapeStroke = () => {
    const segmentCount = dimensions.length;
    const dashLength = 100 / segmentCount;
    
    const segments = dimensions.map((d, i) => {
      const offset = i * dashLength;
      
      let dPath = "";
      if (creator === 'Child') {
        dPath = "M 50,10 A 40,40 0 1,1 49.9,10";
      } else if (creator === 'Adult') {
        dPath = "M 15,15 L 85,15 L 85,85 L 15,85 Z";
      } else {
        dPath = "M 50,15 L 90,85 L 10,85 Z";
      }

      return (
        <path
          key={d + i}
          d={dPath}
          fill="none"
          stroke={DIMENSION_INFO[d].color}
          strokeWidth="12" // Enhanced clarity
          strokeDasharray={`${dashLength} ${100 - dashLength}`}
          strokeDashoffset={-offset}
          style={{ pathLength: 100, strokeLinecap: 'butt' }}
          className="transition-all duration-300 opacity-90 brightness-125" // Increased brightness & clarity
        />
      );
    });

    return segments;
  };

  return (
    <div className="relative group">
      <motion.button
        layoutId={`star-${artwork.id}`}
        onClick={() => {
          onClick();
          if (creator === 'Child') playInteractionSound('child');
          else if (creator === 'Adult') playInteractionSound('adult');
          else playInteractionSound('joint');
        }}
        onMouseEnter={() => playInteractionSound('hover')}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: isInitialLoad ? 0 : 1,
          scale: isInitialLoad ? 0 : (isSelected ? 1.3 : [1, 1.04, 1]),
          y: isSelected ? 0 : [0, -3, 0]
        }}
        transition={{ 
          opacity: { duration: 1.5, delay: index * 0.05 },
          scale: isSelected ? { duration: 0.3 } : { duration: 6 + Math.random() * 2, repeat: Infinity, ease: "easeInOut", delay: isInitialLoad ? index * 0.05 : 0 },
          y: { duration: 5 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }
        }}
        whileHover={{ scale: 1.1, zIndex: 50, transition: { duration: 0.3 } }}
        className="relative z-10 focus:outline-none flex items-center justify-center p-0 overflow-visible"
        style={{ width: outerSize, height: outerSize }}
      >
        {/* Glow Halo - More intense but subtle */}
        <div 
          className="absolute inset-[-60%] rounded-full opacity-25 blur-[25px] transition-all duration-700 pointer-events-none" 
          style={{ backgroundColor: DIMENSION_INFO[dimensions[0]].color }} 
        />

        {/* Shape SVG */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90 pointer-events-none overflow-visible filter drop-shadow-[0_0_8px_rgba(255,255,255,0.25)]">
            {renderShapeStroke()}
          </svg>
        </div>
        
        {/* Central Core (Solid Entity Shape - Higher Quality) */}
        {creator === 'Child' ? (
          <div className="absolute w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,1)] z-10" />
        ) : creator === 'Adult' ? (
          <div className="absolute w-2.5 h-2.5 bg-white shadow-[0_0_15px_rgba(255,255,255,1)] z-10" />
        ) : (
          <div 
            className="absolute w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[9px] border-b-white z-10" 
            style={{ marginBottom: '1.5px', filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.7))' }}
          />
        )}
      </motion.button>

      {/* Floating Label */}
      <div className="absolute top-1/2 left-full ml-6 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-[70] translate-x-2 group-hover:translate-x-0">
        <div className="bg-[#0D1117]/95 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <p className="text-[10px] tracking-[0.3em] font-mono text-indigo-400 uppercase leading-none mb-1.5 opacity-60">Obra #{artwork.id}</p>
          <p className="text-sm font-medium text-white uppercase tracking-[0.1em]">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [data, setData] = useState<Artwork[]>(INITIAL_DATA);
  const [activeTrimester, setActiveTrimester] = useState<1 | 2 | 3 | 0>(0); // 0 means 'All'
  const [activeCreator, setActiveCreator] = useState<CreatorType | 'All'>('All');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [hoveredArtworkId, setHoveredArtworkId] = useState<number | null>(null);
  const [isManageOpen, setIsManageOpen] = useState(false);
  const [editingArtwork, setEditingArtwork] = useState<Artwork | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Opening sequence control
  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoad(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleInteraction = () => {
    if (!hasInteracted) {
      playInteractionSound('ambient');
      setHasInteracted(true);
    }
  };

  // Filtering & Sorting Logic (Sorted for chronological animation)
  const filteredData = useMemo(() => {
    return data
      .filter(item => {
        if (activeTrimester !== 0) {
          const date = new Date(item.date);
          const month = date.getMonth() + 1;
          let trimester = 0;
          if (month >= 3 && month <= 5) trimester = 1;
          else if (month >= 6 && month <= 8) trimester = 2;
          else if (month >= 9 && month <= 11) trimester = 3;
          if (trimester !== activeTrimester) return false;
        }
        
        const matchesCreator = activeCreator === 'All' || item.creator === activeCreator;
        return matchesCreator;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [data, activeTrimester, activeCreator]);

  // Constellation Positioning - Optimized for Spatial Clarity & Safety Margins
  const nebulaPositions = useMemo(() => {
    // Sort to ensure chronological flow
    const sorted = [...filteredData].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    const placedPoints: { id: number; x: number; y: number }[] = [];
    const minSpacingX = (activeTrimester === 0) ? 6.0 : 8.0; // Increased horizontal spacing
    const minSpacingY = 16.0;  // Increased vertical spacing
    
    return sorted.map((item) => {
      const d = new Date(item.date);
      const m = d.getMonth() + 1;
      const day = d.getDate();

      let t = 0;
      if (activeTrimester === 0) {
        // March (3) to November (11)
        const start = new Date(2026, 2, 1).getTime();
        const end = new Date(2026, 10, 30).getTime();
        t = (d.getTime() - start) / (end - start);
      } else {
        const startMonth = (activeTrimester - 1) * 3 + 3;
        t = (m - startMonth) / 3 + (day / 31 / 3);
      }

      // Y-axis logic: Stratified Complexity (Manual Tiers)
      // Level 1: 4 dims -> TOP (Exclusive peak)
      // Level 2: 3 dims -> MID-TOP
      // Level 3: 2 dims -> MID-BOTTOM
      // Level 4: 1 dim  -> BOTTOM (Foundation)
      const numDimensions = item.dimensions.length;
      
      let baseTierY = 0;
      if (numDimensions === 4) baseTierY = 18;
      else if (numDimensions === 3) baseTierY = 38;
      else if (numDimensions === 2) baseTierY = 58;
      else baseTierY = 78;

      // Adjust T2 nodes upward to avoid overlap with bottom UI
      if (m >= 6 && m <= 8) {
        baseTierY -= 10;
        
        // Specific adjustment for Item 9 as per user request (single dimension, move down)
        if (item.id === 9) {
          baseTierY += 15;
        }
      }

      // Add organic micro-fluctuation within the tier to avoid flat lines
      // We use a larger jitter range but keep tiers distinct
      const organicJitterX = (Math.sin(item.id * 0.7) * 4);
      const organicJitterY = (Math.cos(item.id * 0.3) * 7);
      
      // X = Time distribution + small organic drift
      const x = 12 + (t * 76) + (organicJitterX / 10);
      const y = baseTierY + organicJitterY;
      
      // Collision Avoidance with Tier Preservation
      let finalX = x;
      let finalY = y;
      let attempts = 0;
      let collision = true;
      const minSpacingX = (activeTrimester === 0) ? 5.5 : 7.0;
      const minSpacingY = 18.0; // Stricter vertical spacing to avoid tier blending

      while (collision && attempts < 40) {
        collision = false;
        for (const p of placedPoints) {
          const dx = Math.abs(finalX - p.x);
          const dy = Math.abs(finalY - p.y);
          if (dx < minSpacingX && dy < minSpacingY) {
            collision = true;
            const angle = (item.id * 137.5 + attempts * 25) % 360;
            const dist = 5 + attempts * 0.5;
            finalX += (Math.cos(angle * Math.PI / 180) * dist) / 8;
            // Heavily favor horizontal pushing over vertical to maintain tier integrity
            finalY += (Math.sin(angle * Math.PI / 180) * dist) / 2;
            break;
          }
        }
        attempts++;
      }

      // Final Constraints: Strict visibility margins
      finalX = Math.max(12, Math.min(88, finalX));
      finalY = Math.max(12, Math.min(83, finalY)); 

      const pt = { id: item.id, x: finalX, y: finalY };
      placedPoints.push(pt);
      return pt;
    });
  }, [filteredData, activeTrimester]);

  const handleUpdateArtwork = (updated: Artwork) => {
    setData(prev => prev.map(item => item.id === updated.id ? updated : item));
    setEditingArtwork(null);
  };

  const handleAddArtwork = () => {
    const newId = Math.max(...data.map(d => d.id), 0) + 1;
    const newArtwork: Artwork = {
      id: newId,
      title: "Nueva Producción",
      date: new Date().toISOString().split('T')[0],
      context: "Descripción del contexto...",
      creator: "Child",
      dimensions: ["Blue"],
      observations: ["Nueva observación"]
    };
    setData(prev => [...prev, newArtwork]);
    setEditingArtwork(newArtwork);
  };

  const handleDeleteArtwork = (id: number) => {
    setData(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div 
      onClick={handleInteraction}
      className="relative h-screen w-screen bg-[#020308] text-white overflow-hidden font-sans selection:bg-indigo-500/30"
    >
      {/* Immersive Gallery Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Dynamic Spatial Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,_#0a0d1a_0%,_#020308_70%)]" />
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_30%,_#1a1033_0%,_transparent_50%)]" />
        
        {/* Natural Star System */}
        {[...Array(120)].map((_, i) => {
          const size = Math.random() * 2 + 0.1;
          const brightness = Math.random();
          const x = Math.random() * 100;
          const y = Math.random() * 100;
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: isInitialLoad ? 0 : [brightness * 0.1, brightness * 0.6, brightness * 0.1],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 4 + Math.random() * 6,
                repeat: Infinity,
                delay: isInitialLoad ? 0 : Math.random() * 5
              }}
              className="absolute rounded-full bg-white transition-opacity duration-1000"
              style={{
                width: size + 'px',
                height: size + 'px',
                left: x + '%',
                top: y + '%',
                filter: size > 1.5 ? 'blur(0.5px)' : 'none',
                boxShadow: size > 1.8 ? '0 0 6px white' : 'none',
              }}
            />
          );
        })}

        {/* Subtle Ethereal Mist */}
        <motion.div 
          animate={{ x: [-20, 20], opacity: [0.03, 0.05, 0.03] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.04] mix-blend-screen"
        />
      </div>

      {/* Header - Identification (Clean & Clear) */}
      <header className="relative z-[60] px-8 lg:px-14 pt-8 lg:pt-14 flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="shrink-0"
        >
          <h1 className="text-3xl lg:text-5xl font-light tracking-[0.18em] uppercase text-white/90 leading-none">
            Cartografía de la <span className="text-violet-400 font-medium italic">Mediación Artística</span>
          </h1>
          <div className="flex items-center gap-4 mt-6 group">
            <div className="h-[1px] w-12 bg-white/40 group-hover:w-20 transition-all duration-700" />
            <p className="text-[12px] text-white/60 tracking-[0.4em] uppercase font-light">
              Archivo Visual / Investigación TFM
            </p>
          </div>
        </motion.div>

        {/* Metadata (Top-Right) */}
        <div className="flex flex-col items-end gap-2 shrink-0 mt-[3.4rem] lg:mt-[4.6rem] pr-48 lg:pr-96 max-w-sm lg:max-w-xl transition-all duration-700">
          <p className="text-[10px] lg:text-[11px] text-white/50 tracking-[0.25em] lg:tracking-[0.4em] uppercase font-medium text-right leading-tight whitespace-nowrap">
            DESPLAZAMIENTO · VÍNCULO · CREACIÓN
          </p>
          <p className="text-[9px] lg:text-[10px] text-indigo-400/50 tracking-[0.2em] uppercase font-mono italic text-right mt-1 whitespace-nowrap">
            CREADO POR JIAYIN ZHU 2026
          </p>
          <div className="h-[1px] w-24 lg:w-40 bg-white/10 mt-2" />
        </div>
      </header>

      {/* Main Galaxy Stage */}
      <main className="relative z-10 w-full h-[calc(100vh-210px)]">
        <div className="absolute inset-0 mx-auto max-w-full px-8 lg:px-16 h-full">
          {/* Time Segmentation Markers - Academic Style */}
          <div className="absolute top-[5%] left-[8%] right-[8%] h-8 z-0 flex justify-between pointer-events-none">
            <div className="flex flex-col items-start gap-2 h-full">
              <span className="text-[10px] tracking-[0.5em] text-white/60 uppercase font-medium">T1 · MAR—MAY</span>
              <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent" />
            </div>
            <div className="flex flex-col items-center gap-2 h-full">
              <span className="text-[10px] tracking-[0.5em] text-white/60 uppercase font-medium">T2 · JUN—AGO</span>
              <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent" />
            </div>
            <div className="flex flex-col items-end gap-2 h-full">
              <span className="text-[10px] tracking-[0.5em] text-white/60 uppercase font-medium">T3 · SEP—NOV</span>
              <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent" />
            </div>
          </div>

          {/* Flowing Trajectory Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(129, 140, 248, 0)" />
                <stop offset="50%" stopColor="rgba(199, 210, 254, 0.4)" />
                <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {nebulaPositions.map((pos, idx) => {
              const next = nebulaPositions[idx + 1];
              if (!next) return null;
              return (
                <g key={`line-group-${idx}`} filter="url(#glow)">
                  <motion.line 
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.35 }}
                    transition={{ duration: 1.5, delay: idx * 0.05 }}
                    x1={`${pos.x}%`} 
                    y1={`${pos.y}%`} 
                    x2={`${next.x}%`} 
                    y2={`${next.y}%`} 
                    stroke="url(#lineGrad)" 
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  {/* Subtle particle pulse along the line */}
                  <circle r="1" fill="white" className="opacity-40 animate-pulse">
                    <animateMotion
                      dur={`${3 + Math.random() * 2}s`}
                      repeatCount="indefinite"
                      path={`M ${pos.x},${pos.y} L ${next.x},${next.y}`}
                    />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* Time Guides Overlay */}
          <div className="absolute inset-0 pointer-events-none flex justify-between px-10 pt-10 border-b border-white/[0.02]">
            <div className="text-[10px] uppercase tracking-[0.5em] text-white/5 font-mono">3 / Marzo</div>
            <div className="text-[10px] uppercase tracking-[0.5em] text-white/5 font-mono">11 / Noviembre</div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredData.map((item, idx) => {
              const pos = nebulaPositions.find(p => p.id === item.id);
              if (!pos) return null;
              
              const isHovered = hoveredArtworkId === item.id;
              const isSelected = selectedArtwork?.id === item.id;
              const anyActive = hoveredArtworkId !== null || selectedArtwork !== null;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: isInitialLoad ? 0 : (isSelected || isHovered || !anyActive ? 1 : 0.25), 
                    scale: isSelected ? 1.1 : (isHovered ? 1.05 : 1), 
                    left: `${pos.x}%`, 
                    top: `${pos.y}%`,
                  }}
                  onMouseEnter={() => setHoveredArtworkId(item.id)}
                  onMouseLeave={() => setHoveredArtworkId(null)}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute"
                  style={{ transform: 'translate(-50%, -50%)', zIndex: isHovered || isSelected ? 80 : 10 }}
                >
                  <ArtworkStar 
                    artwork={item} 
                    onClick={() => {
                      setSelectedArtwork(item);
                      playInteractionSound('card');
                    }} 
                    isSelected={isSelected}
                    index={idx}
                    isInitialLoad={isInitialLoad}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Perspective Guides */}
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-20 opacity-5">
            <div className="w-full h-[1px] bg-white" />
            <div className="w-full h-[1px] bg-white" />
            <div className="w-full h-[1px] bg-white" />
          </div>
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-white/10 uppercase tracking-[0.5em] font-light">
            Sin producciones en este sector
          </div>
        )}
      </main>

      {/* Sidebar Controls - Academic Style */}
      <aside className="absolute left-10 top-1/2 -translate-y-1/2 z-[60] flex flex-col gap-8">
        {[
          { id: 'Child', label: 'NIÑO', icon: <User className="w-5 h-5" /> },
          { id: 'Adult', label: 'MADRE', icon: <Users className="w-5 h-5" /> },
          { id: 'Both', label: 'CONJUNTO', icon: <div className="text-[12px] font-bold">M+N</div> }
        ].map((c) => (
          <button
            key={c.id}
            onMouseEnter={() => playInteractionSound('hover')}
            onClick={() => setActiveCreator(activeCreator === c.id ? 'All' : c.id as any)}
            className={`group relative w-14 h-14 flex items-center justify-center transition-all duration-700 ${
              activeCreator === c.id ? 'text-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'text-white/60 hover:text-white'
            }`}
          >
            {/* Minimal background indicator - Brightened */}
            <div className={`absolute inset-0 rounded-full border transition-all duration-500 ${
              activeCreator === c.id ? 'bg-white/20 border-white/40' : 'bg-white/[0.05] border-white/10 shadow-sm'
            }`} />
            
            <span className="relative z-10">{c.icon}</span>
            
            {/* Action Label */}
            <span className="absolute left-16 px-4 py-2 bg-white/15 backdrop-blur-3xl border border-white/20 rounded-lg text-[11px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap z-[100] text-white font-medium shadow-2xl">
              {c.label}
            </span>
          </button>
        ))}
        
        <div className="h-10 w-[1px] bg-white/20 mx-auto" />
        
        <button 
          onClick={() => setIsManageOpen(true)}
          className="w-14 h-14 rounded-full bg-white/[0.08] border border-white/20 text-white/60 flex items-center justify-center hover:bg-white/30 hover:text-white transition-all shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
        >
          <Settings className="w-6 h-6" />
        </button>
      </aside>

      {/* Navigation Footer (Bottom Right) */}
      <footer className="absolute bottom-10 left-16 right-16 flex justify-between items-end z-[60] pointer-events-none">
        <div className="flex flex-col gap-6">
           {/* Legend (Bottom Left) */}
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 0.8 }}
             whileHover={{ opacity: 1 }}
             className="w-fit flex items-center gap-4 bg-white/[0.05] backdrop-blur-2xl p-3.5 pl-6 pr-6 rounded-full border border-white/10 pointer-events-auto transition-opacity text-white/70"
           >
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] font-medium group cursor-default">
                <div className="w-2.5 h-2.5 bg-white/40 rounded-full" />
                <span className="group-hover:text-white transition-colors">NIÑO</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] font-medium group cursor-default">
                <div className="w-2.5 h-2.5 bg-white/40" />
                <span className="group-hover:text-white transition-colors">MADRE</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] font-medium group cursor-default">
                <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[8px] border-b-white/40" />
                <span className="group-hover:text-white transition-colors">CONJUNTO</span>
              </div>
           </motion.div>

           {/* Dimensions Legend */}
           <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-6 px-10 py-3 bg-white/[0.02] border border-white/[0.08] rounded-full pointer-events-auto"
          >
            {(['Red', 'Yellow', 'Blue', 'Green'] as Dimension[]).map((key) => (
              <div key={key} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: DIMENSION_INFO[key].color }} />
                <span className="text-[9px] font-medium text-white/40 uppercase tracking-[0.2em]">{DIMENSION_INFO[key].name}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation & Stats (Bottom Right) */}
        <div className="flex flex-col items-end gap-6 pointer-events-auto">
          <div className="flex items-baseline gap-6 mb-2">
            <div className="flex flex-col items-end">
               <span className="text-3xl font-extralight text-white/80 tracking-tighter tabular-nums leading-none">{filteredData.length}</span>
               <span className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-mono mt-1">Obras</span>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="flex flex-col items-end opacity-40">
               <span className="text-xl font-extralight text-white/40 tracking-tighter tabular-nums leading-none">{data.length}</span>
               <span className="text-[8px] text-white/20 uppercase tracking-[0.2em] font-mono mt-1">Registros</span>
            </div>
          </div>

          <motion.nav 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center bg-white/[0.08] backdrop-blur-3xl p-2 rounded-full border border-white/20 shadow-2xl gap-1"
          >
            {[0, 1, 2, 3].map((t) => (
              <button
                key={t}
                onMouseEnter={() => playInteractionSound('hover')}
                onClick={() => {
                  setActiveTrimester(t as any);
                  playInteractionSound('transition');
                }}
                className={`px-5 py-2.5 rounded-full text-[10px] tracking-[0.25em] font-semibold transition-all duration-300 uppercase shrink-0 ${
                  activeTrimester === t 
                    ? 'bg-white text-black shadow-xl scale-105' 
                    : 'text-white/40 hover:text-white hover:bg-white/10'
                }`}
              >
                {t === 0 ? 'Global' : `T${t}`}
              </button>
            ))}
          </motion.nav>
        </div>
      </footer>

      {/* Details & Management Overlays */}
      <AnimatePresence mode="wait">
        {selectedArtwork && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-end p-6 md:p-12 lg:p-20 pointer-events-none"
          >
            {/* Minimal Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-[2px] pointer-events-auto" 
              onClick={() => setSelectedArtwork(null)} 
            />
            
            {/* Redesigned Info Card */}
            <motion.div 
              initial={{ x: 40, opacity: 0, scale: 0.95 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 40, opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full md:w-[320px] lg:w-[400px] bg-black/70 backdrop-blur-3xl border border-white/10 rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.8)] pointer-events-auto flex flex-col overflow-hidden p-8 lg:p-10"
            >
               {/* Top Bar: ID & Date */}
               <div className="flex justify-between items-center mb-8">
                 <span className="text-[10px] font-mono tracking-[0.4em] text-white/40 uppercase">
                    #{selectedArtwork.id.toString().padStart(2, '0')} · {new Date(selectedArtwork.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}
                 </span>
                 <button 
                   onClick={() => setSelectedArtwork(null)} 
                   className="text-white/20 hover:text-white transition-colors"
                 >
                   <X className="w-4 h-4" />
                 </button>
               </div>

               {/* Title & Subtitle */}
               <div className="mb-10">
                 <h2 className="text-2xl lg:text-3xl font-light tracking-tight text-white leading-tight mb-2">
                   {selectedArtwork.title}
                 </h2>
                 <p className="text-[10px] lg:text-[11px] text-indigo-400/70 tracking-[0.25em] uppercase font-medium">
                    {selectedArtwork.creator === 'Child' ? 'Acción Lúdica de Infancia' : selectedArtwork.creator === 'Adult' ? 'Intervención del Mediador' : 'Construcción Colectiva'}
                 </p>
               </div>

               {/* Middle Section: Visual & Metadata */}
               <div className="flex gap-8 mb-10 items-start">
                  {/* Dynamic Visual Marker - Sync with Galaxy Nodes */}
                  <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-3xl bg-white/[0.03] border border-white/5 flex items-center justify-center relative overflow-hidden shrink-0">
                    <div 
                      className="absolute inset-0 opacity-20 blur-3xl transition-colors duration-1000" 
                      style={{ backgroundColor: DIMENSION_INFO[selectedArtwork.dimensions[0]].color }} 
                    />
                    <div className="relative w-16 h-16 flex items-center justify-center scale-150">
                      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none overflow-visible filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]">
                        {(() => {
                           const { dimensions, creator } = selectedArtwork;
                           const segmentCount = dimensions.length;
                           const dashLength = 100 / segmentCount;
                           
                           return dimensions.map((d, i) => {
                             const offset = i * dashLength;
                             let dPath = "";
                             if (creator === 'Child') dPath = "M 50,15 A 35,35 0 1,1 49.9,15";
                             else if (creator === 'Adult') dPath = "M 20,20 L 80,20 L 80,80 L 20,80 Z";
                             else dPath = "M 50,20 L 85,85 L 15,85 Z";

                             return (
                               <path
                                 key={d + i}
                                 d={dPath}
                                 fill="none"
                                 stroke={DIMENSION_INFO[d].color}
                                 strokeWidth="10"
                                 strokeDasharray={`${dashLength} ${100 - dashLength}`}
                                 strokeDashoffset={-offset}
                               />
                             );
                           });
                        })()}
                      </svg>
                      {selectedArtwork.creator === 'Child' ? (
                        <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_20px_white] z-10" />
                      ) : selectedArtwork.creator === 'Adult' ? (
                        <div className="w-3 h-3 bg-white shadow-[0_0_20px_white] z-10" />
                      ) : (
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-white shadow-[0_0_20px_white] z-10" />
                      )}
                    </div>
                  </div>

                  {/* Metadata Tags */}
                  <div className="flex-1 space-y-5">
                    <div>
                      <h4 className="text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold mb-3">Sujeto / Tiempo</h4>
                      <div className="flex gap-2">
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-[9px] text-white/60 tracking-wider">
                          {selectedArtwork.creator === 'Child' ? 'NIÑO' : selectedArtwork.creator === 'Adult' ? 'MADRE' : 'CONJUNTO'}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-[9px] text-white/60 tracking-wider">
                          T{(() => {
                            const m = new Date(selectedArtwork.date).getMonth() + 1;
                            if (m >= 3 && m <= 5) return 1;
                            if (m >= 6 && m <= 8) return 2;
                            return 3;
                          })()}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold mb-3">Dimensiones</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {selectedArtwork.dimensions.map(d => (
                          <div key={d} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: DIMENSION_INFO[d].color }} />
                            <span className="text-[9px] text-white/50 tracking-wide uppercase">{DIMENSION_INFO[d].name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
               </div>

               {/* Bottom Section: Short Analysis */}
               <div className="mt-auto pt-8 border-t border-white/5">
                 <h4 className="text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold mb-4">Análisis del Registro</h4>
                 <p className="text-[13px] lg:text-[14px] text-white/60 font-light leading-relaxed italic">
                   "{selectedArtwork.context.length > 120 ? selectedArtwork.context.substring(0, 120) + '...' : selectedArtwork.context}"
                 </p>
               </div>

               {/* Interaction Hint Removed for minimalist design */}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isManageOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-[#05070A] p-10 md:p-20 overflow-y-auto custom-scrollbar">
            <div className="max-w-5xl mx-auto">
               <header className="flex justify-between items-center mb-20">
                 <div>
                   <h2 className="text-5xl font-extralight tracking-tight">Gestión del Acervo</h2>
                   <p className="text-white/30 mt-3 text-xs uppercase tracking-[0.3em] font-mono italic">Administración de registros de mediación artística</p>
                 </div>
                 <button onClick={() => setIsManageOpen(false)} className="p-5 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-white transition-all"><X className="w-8 h-8" /></button>
               </header>

               <div className="grid grid-cols-1 gap-12">
                  <div 
                    onClick={handleAddArtwork}
                    className="p-12 rounded-[56px] border border-white/10 bg-white/[0.02] flex items-center justify-between group hover:border-white/30 transition-all cursor-pointer shadow-2xl"
                  >
                    <div className="flex items-center gap-10">
                      <div className="w-20 h-20 rounded-[32px] bg-white text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)]"><Plus className="w-8 h-8" /></div>
                      <div>
                        <h3 className="text-2xl font-light tracking-tight text-white uppercase">Añadir Nuevo Registro</h3>
                        <p className="text-white/20 mt-1 uppercase text-xs tracking-widest font-mono">Generar una nueva entrada para la cartografía</p>
                      </div>
                    </div>
                    <ChevronRight className="w-10 h-10 text-white/10 group-hover:text-white transition-all" />
                  </div>

                <div className="space-y-6">
                    <h4 className="text-[10px] uppercase font-bold tracking-[0.5em] text-white/10 px-4">Historial de Producciones ({data.length})</h4>
                    <div className="space-y-4">
                      {data.sort((a,b) => b.id - a.id).map(item => (
                        <div key={item.id} className="p-6 rounded-[32px] bg-white/[0.01] border border-white/[0.03] flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-white/[0.03] transition-all group gap-4">
                          {editingArtwork?.id === item.id ? (
                            <form 
                              className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 p-4 bg-white/[0.02] rounded-[32px] border border-white/10"
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleUpdateArtwork(editingArtwork);
                              }}
                            >
                              <div className="space-y-6">
                                <div>
                                  <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-2 font-bold">Título de la Obra</label>
                                  <input 
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-indigo-500 outline-none transition-all placeholder:text-white/10"
                                    placeholder="Nombre de la producción"
                                    value={editingArtwork.title}
                                    onChange={e => setEditingArtwork({...editingArtwork, title: e.target.value})}
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-2 font-bold">Contexto y Sentido</label>
                                  <textarea 
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-indigo-500 outline-none transition-all h-32 resize-none"
                                    placeholder="Describe el propósito o situación..."
                                    value={editingArtwork.context}
                                    onChange={e => setEditingArtwork({...editingArtwork, context: e.target.value})}
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-2 font-bold">Observación Clave</label>
                                  <input 
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-indigo-500 outline-none transition-all"
                                    value={editingArtwork.observations[0] || ''}
                                    onChange={e => setEditingArtwork({...editingArtwork, observations: [e.target.value]})}
                                  />
                                </div>
                              </div>
                              <div className="space-y-6 flex flex-col">
                                <div className="grid grid-cols-2 gap-6">
                                  <div>
                                    <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-2 font-bold">Sujeto Productor</label>
                                    <select 
                                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-indigo-500 outline-none appearance-none"
                                      value={editingArtwork.creator}
                                      onChange={e => setEditingArtwork({...editingArtwork, creator: e.target.value as any})}
                                    >
                                      <option value="Child">El Niño (Autónomo)</option>
                                      <option value="Adult">El Adulto (Mediador)</option>
                                      <option value="Both">Encuentro (Colaboración)</option>
                                    </select>
                                  </div>
                                  <div>
                                    <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-2 font-bold">Fecha de Registro</label>
                                    <input 
                                      type="date"
                                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-indigo-500 outline-none"
                                      value={editingArtwork.date}
                                      onChange={e => setEditingArtwork({...editingArtwork, date: e.target.value})}
                                    />
                                  </div>
                                </div>

                                <div className="flex-1">
                                  <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-3 font-bold">Dimensiones (Activar)</label>
                                  <div className="flex flex-wrap gap-2">
                                    {(['Red', 'Yellow', 'Blue', 'Green'] as Dimension[]).map(d => (
                                      <button
                                        key={d}
                                        type="button"
                                        onClick={() => {
                                          const dims = editingArtwork.dimensions.includes(d)
                                            ? editingArtwork.dimensions.filter(dim => dim !== d)
                                            : [...editingArtwork.dimensions, d];
                                          setEditingArtwork({...editingArtwork, dimensions: dims});
                                        }}
                                        className={`px-4 py-2 rounded-xl text-[9px] uppercase tracking-widest font-bold transition-all border ${
                                          editingArtwork.dimensions.includes(d)
                                            ? 'bg-white text-black border-white shadow-xl'
                                            : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
                                        }`}
                                      >
                                        {DIMENSION_INFO[d].name}
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex gap-4 justify-end pt-6">
                                  <button type="button" onClick={() => setEditingArtwork(null)} className="px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white leading-none text-[10px] uppercase tracking-[0.2em] transition-all">Descartar</button>
                                  <button type="submit" className="px-10 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white leading-none text-[10px] uppercase tracking-[0.2em] font-bold transition-all shadow-lg">Confirmar y Guardar</button>
                                </div>
                              </div>
                            </form>
                          ) : (
                            <>
                              <div className="flex items-center gap-8">
                                <span className="font-mono text-xs text-white/10 tabular-nums">№ {item.id.toString().padStart(3, '0')}</span>
                                <div>
                                  <p className="font-light text-xl text-white/80 group-hover:text-white transition-colors uppercase tracking-tight">{item.title}</p>
                                  <div className="flex items-center gap-4 mt-2">
                                    <span className="text-[10px] text-white/20 uppercase font-mono">{item.date}</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/20" />
                                    <span className="text-[10px] text-indigo-400/60 uppercase tracking-widest leading-none font-bold">
                                      {item.creator === 'Child' ? 'Niño' : item.creator === 'Adult' ? 'Adulto' : 'Colaboración'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-3 opacity-20 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => setEditingArtwork(item)} className="p-4 rounded-[20px] bg-white/5 border border-white/5 text-white/40 hover:text-white hover:bg-white/10"><Edit2 className="w-5 h-5" /></button>
                                <button onClick={() => handleDeleteArtwork(item.id)} className="p-4 rounded-[20px] bg-red-500/5 border border-red-500/10 text-red-500/30 hover:text-red-500 hover:bg-red-500/10"><Trash2 className="w-5 h-5" /></button>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.1); }
      `}</style>
    </div>
  );
}

