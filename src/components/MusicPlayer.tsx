import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, ListMusic } from 'lucide-react';
import { TRACKS } from '../constants';
import { Track } from '../types';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        // Handle autoplay policy
        setIsPlaying(false);
      });
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-sm">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />

      {/* Album Art Section */}
      <div className="relative group mx-auto">
        <motion.div
          key={currentTrack.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-10 w-64 h-64 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Neon overlay */}
          <div 
            className="absolute inset-0 mix-blend-overlay opacity-40 transition-colors duration-1000"
            style={{ backgroundColor: currentTrack.color }}
          />
        </motion.div>

        {/* Dynamic Glow */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: isPlaying ? [0.3, 0.6, 0.3] : 0.2
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 -z-0 blur-3xl opacity-30 rounded-full"
          style={{ backgroundColor: currentTrack.color }}
        />
      </div>

      {/* Info & Controls */}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white tracking-tight leading-tight">
          {currentTrack.title}
        </h3>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.2em] mt-1">
          {currentTrack.artist}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-4">
        <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            className="h-full"
            style={{ backgroundColor: currentTrack.color, boxShadow: `0 0 10px ${currentTrack.color}` }}
          />
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-center gap-8">
          <button
            onClick={handleBack}
            className="p-2 text-zinc-400 hover:text-white transition-colors"
          >
            <SkipBack className="w-6 h-6 fill-current" />
          </button>

          <button
            onClick={togglePlay}
            className="w-16 h-16 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 fill-current text-black" />
            ) : (
              <Play className="w-8 h-8 fill-current text-black translate-x-0.5" />
            )}
          </button>

          <button
            onClick={handleNext}
            className="p-2 text-zinc-400 hover:text-white transition-colors"
          >
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>
      </div>

      {/* Playlist Preview */}
      <div className="pt-4 border-t border-white/5">
        <div className="flex items-center gap-2 mb-4 text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
            <ListMusic className="w-4 h-4" />
            <span>Up Next</span>
        </div>
        <div className="space-y-2">
            {TRACKS.map((track, idx) => (
                <div 
                    key={track.id}
                    className={`flex items-center gap-3 p-2 rounded-lg transition-colors cursor-pointer ${
                        idx === currentTrackIndex ? 'bg-white/5 text-white' : 'text-zinc-600 hover:bg-white/5 hover:text-zinc-400'
                    }`}
                    onClick={() => {
                        setCurrentTrackIndex(idx);
                        setIsPlaying(true);
                    }}
                >
                    <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0">
                        <img src={track.cover} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{track.title}</p>
                        <p className="text-[10px] opacity-50 truncate">{track.artist}</p>
                    </div>
                    {idx === currentTrackIndex && isPlaying && (
                        <div className="flex gap-0.5 items-end h-3">
                            <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-0.5 bg-cyan-400" />
                            <motion.div animate={{ height: [8, 4, 12, 8] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-0.5 bg-cyan-400" />
                            <motion.div animate={{ height: [12, 6, 8, 12] }} transition={{ repeat: Infinity, duration: 1.0 }} className="w-0.5 bg-cyan-400" />
                        </div>
                    )}
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
