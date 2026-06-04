import React, { useState, useEffect } from 'react';
import { PodcastEpisode } from '../types';
import { Play, Pause, Disc, ExternalLink, Headphones, Sparkles, Volume2, SkipForward, SkipBack } from 'lucide-react';
import { LogoPodcastNotasAlMargen } from './BrandingLogos';

interface PodcastPlayerProps {
  episodes: PodcastEpisode[];
}

export default function PodcastPlayer({ episodes }: PodcastPlayerProps) {
  const [activeEpId, setActiveEpId] = useState<string>(episodes[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(15); // Simulated minutes played or % percentage

  const currentEpisode = episodes.find(e => e.id === activeEpId) || episodes[0];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4 md:px-0">
      
      {/* Elegantly styled header section representing the Podcast (Image 4) */}
      <div className="bg-[#FFFDFB] border border-[#E2D5C3] rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 justify-between shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl" />
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[#FAF0DE] text-[#B58B1B] border border-[#C59B27]/30 rounded-full px-3 py-1 font-mono uppercase tracking-wider font-semibold">
              Canal Oficial ✦ Estación Acústica
            </span>
          </div>
          <h2 className="text-3xl font-serif text-[#362E25] font-bold tracking-tight">
            Notas al Margen Podcast
          </h2>
          <p className="text-[#54493D] text-xs leading-relaxed max-w-xl font-sans">
            Sintoniza las pláticas más honestas e ingeniosas sobre el oficio de crear mundos con tinta. Acompaña a <strong className="text-[#B58B1B] font-serif font-semibold">Misael</strong> y a nuestro selecto grupo de comentaristas para desvelar anécdotas, debates y secretos literarios.
          </p>
        </div>

        {/* Dynamic hand-drawn whiteboard canvas representation */}
        <div className="w-[190px] sm:w-[240px] md:w-[260px] shrink-0">
          <LogoPodcastNotasAlMargen className="w-full" />
        </div>
      </div>

      {/* Dynamic Simulation Player Box */}
      {currentEpisode && (
        <div className="bg-gradient-to-br from-stone-900 to-zinc-950 border-2 border-stone-850 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center shadow-lg">
          {/* Cover Vinyl art mockup */}
          <div className="relative w-36 h-36 shrink-0 bg-stone-950 border border-stone-800 rounded-lg flex items-center justify-center overflow-hidden shadow-inner group">
            <div className={`absolute w-32 h-32 rounded-full border-4 border-stone-800 bg-stone-900 flex items-center justify-center transition-transform duration-[6000ms] ease-linear ${
              isPlaying ? 'rotate-360 animate-spin' : ''
            }`}>
              <div className="w-10 h-10 rounded-full bg-amber-655 border border-stone-950 flex items-center justify-center">
                <Disc className="w-5 h-5 text-stone-950" />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2.5">
              <span className="text-[9px] font-mono font-bold bg-amber-600 text-stone-950 px-1 py-0.5 rounded">
                EP.{currentEpisode.episodeNumber}
              </span>
            </div>
          </div>

          {/* Sound bar detailed parameters */}
          <div className="flex-1 space-y-4 w-full font-sans">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-[10px] bg-amber-100/10 text-amber-500 border border-amber-900/50 rounded-full px-2.5 py-0.5 font-mono uppercase tracking-widest inline-flex items-center gap-1">
                <Headphones className="w-3 h-3 text-amber-500" />
                <span>Podcast Transmitido en Spotify</span>
              </span>
              <h3 className="font-serif text-lg text-stone-100 font-bold leading-snug">
                {currentEpisode.title}
              </h3>
              <p className="text-[11px] text-stone-500 font-mono">
                Emitido {currentEpisode.publishedAt} &bull; Duración total: {currentEpisode.duration}
              </p>
            </div>

            {/* Audio wave simulation bars */}
            <div className="h-10 flex items-center justify-center md:justify-start gap-[3px] bg-stone-950/45 p-3 rounded-lg border border-stone-850/60 overflow-hidden relative">
              {Array.from({ length: 42 }).map((_, idx) => {
                // Random height generator that fluctuates if isPlaying
                const heightVal = isPlaying
                  ? Math.max(15, Math.round(10 + Math.sin(idx * 0.4 + progress) * 15 + Math.random() * 10))
                  : Math.max(5, Math.round(8 + Math.cos(idx * 0.6) * 6));

                return (
                  <span
                    key={idx}
                    style={{ height: `${heightVal}%` }}
                    className={`w-1 rounded transition-all duration-300 ${
                      isPlaying
                        ? idx / 42 < progress / 100
                          ? 'bg-amber-500'
                          : 'bg-stone-750'
                        : 'bg-stone-800'
                    }`}
                  />
                );
              })}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[0.5px]">
                  <span className="text-[10px] text-stone-500 tracking-wider flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" /> Reproductor en pausa
                  </span>
                </div>
              )}
            </div>

            {/* Timings and buttons */}
            <div className="space-y-2">
              <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden border border-stone-850">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-amber-500 rounded-full transition-all duration-300"
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-stone-500">
                <span>00:{progress.toString().padStart(2, '0')}</span>
                <span>{currentEpisode.duration}</span>
              </div>
            </div>

            {/* Interaction Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-3">
                <button className="p-1.5 rounded-full hover:bg-stone-850 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer">
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 shadow-md cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-stone-950" />
                  ) : (
                    <Play className="w-4 h-4 fill-stone-950 ml-0.5" />
                  )}
                </button>
                <button className="p-1.5 rounded-full hover:bg-stone-850 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer">
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <a
                href={currentEpisode.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-bold py-2 px-4 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Escuchar Episodio en Spotify</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Playlist Grid section */}
      <div className="space-y-4">
        <h4 className="font-serif text-lg text-stone-100 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Episodios Recomendados del Podcast</span>
        </h4>

        <div className="grid md:grid-cols-3 gap-5">
          {episodes.map((ep) => (
            <div
              key={ep.id}
              onClick={() => {
                setActiveEpId(ep.id);
                setProgress(12);
                setIsPlaying(false);
              }}
              className={`bg-stone-900 border rounded-xl p-5 hover:border-amber-900/50 transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                activeEpId === ep.id
                  ? 'border-amber-600 bg-amber-955/5 ring-1 ring-amber-900/40'
                  : 'border-stone-850'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-mono text-amber-500">
                  <span>EPISODIO {ep.episodeNumber}</span>
                  <span>{ep.duration}</span>
                </div>
                <h5 className="font-serif font-bold text-sm text-stone-200 line-clamp-2 hover:text-amber-500 transition-colors">
                  {ep.title}
                </h5>
                <p className="text-xs text-stone-400 line-clamp-3 leading-relaxed font-sans">
                  {ep.description}
                </p>
              </div>

              <div className="flex items-center gap-1 text-[10px] text-stone-500 font-mono pt-3 border-t border-stone-800/60">
                <span>Fecha: {ep.publishedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
