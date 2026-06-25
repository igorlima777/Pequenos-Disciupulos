import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Sparkles } from 'lucide-react';

interface CommonAudioPlayerProps {
  audioUrl: string;
  title: string;
  durationText?: string;
  subtitle?: string;
}

export default function CommonAudioPlayer({ audioUrl, title, durationText, subtitle }: CommonAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Reset player when URL changes
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = audioUrl;
      audioRef.current.load();
    }
  }, [audioUrl]);

  // Handle time update
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 120); // Fallback to 120s if metadata fails
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(err => console.log('Audio autoplay prevented', err));
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const restartAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      if (!isPlaying) {
        audioRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="bg-white/85 backdrop-blur-md rounded-2xl p-4 border border-purple-100 shadow-md flex flex-col gap-3 max-w-md w-full mx-auto" id="custom-audio-player">
      <audio 
        ref={audioRef} 
        src={audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
      
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-mono tracking-wider uppercase text-purple-600 font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Narração por Inteligência Espiritual
          </span>
          <h4 className="font-serif text-lg text-slate-800 leading-tight mt-0.5">{title}</h4>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
        <div className="p-2.5 rounded-full bg-purple-50 border border-purple-100">
          <Volume2 className="w-5 h-5 text-purple-600" />
        </div>
      </div>

      {/* Progress slider */}
      <div className="flex flex-col gap-1">
        <input 
          type="range" 
          min={0} 
          max={duration || 100} 
          value={currentTime} 
          onChange={handleSeek}
          className="w-full accent-purple-600 h-1.5 rounded-lg cursor-pointer bg-slate-100"
        />
        <div className="flex justify-between text-[11px] font-mono text-slate-400">
          <span>{formatTime(currentTime)}</span>
          <span>{durationText || formatTime(duration || 120)}</span>
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex items-center justify-center gap-4 mt-1">
        <button 
          onClick={restartAudio}
          className="p-2 text-slate-500 hover:text-purple-600 transition-colors rounded-full hover:bg-slate-50"
          title="Recomeçar"
          id="btn-restart-audio"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button 
          onClick={togglePlay}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-200 transition-all hover:scale-105 active:scale-95"
          title={isPlaying ? 'Pausar' : 'Ouvir'}
          id="btn-toggle-play"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
}
