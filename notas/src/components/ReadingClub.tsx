import React, { useState } from 'react';
import { Talk, ReadingSession } from '../types';
import { BookOpen, Users, MessageSquareCode, CalendarDays, ExternalLink, Plus, MapPin, Globe, Clock } from 'lucide-react';
import { EcosDePapelLogo } from './BrandingLogos';

interface ReadingClubProps {
  talks: Talk[];
  sessions: ReadingSession[];
  onAddTalk: (talk: Omit<Talk, 'id' | 'participants'>) => void;
  onAddSession: (session: Omit<ReadingSession, 'id' | 'status'>) => void;
}

export default function ReadingClub({ talks, sessions, onAddTalk, onAddSession }: ReadingClubProps) {
  // Talk modal / inputs
  const [showTalkModal, setShowTalkModal] = useState(false);
  const [talkTitle, setTalkTitle] = useState('');
  const [talkBookTitle, setTalkBookTitle] = useState('');
  const [talkAuthor, setTalkAuthor] = useState('');
  const [talkHost, setTalkHost] = useState('');
  const [talkDesc, setTalkDesc] = useState('');
  const [talkDate, setTalkDate] = useState('');

  // Reading Session inputs
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [sessBookTitle, setSessBookTitle] = useState('');
  const [sessHost, setSessHost] = useState('');
  const [sessDiscord, setSessDiscord] = useState('https://discord.gg/ecosdepapel');
  const [sessLatam, setSessLatam] = useState('17:00 CDMX / Bogotá (GMT-5)');
  const [sessSpain, setSessSpain] = useState('24:00 Madrid (GMT+2)');
  const [sessChapter, setSessChapter] = useState('Capítulo 1');

  // Timezone converter states
  const [converterBaseHour, setConverterBaseHour] = useState(17); // Default 17:00 / 5 PM
  const [converterLatamZone, setConverterLatamZone] = useState('GMT-5'); // MX, CO, PE

  // Convert hour to Spain
  // Spain is GMT+2 in summer (June, which is 2026-06-01 is summer DST).
  // GMT-5 to GMT+2 is +7 hours difference.
  // GMT-3 (Argentina/Uruguay) to GMT+2 is +5 hours difference.
  // GMT-6 (Central America) to GMT+2 is +8 hours difference.
  const getSpainHour = (latamHour: number, zone: string) => {
    let diff = 7; // Default GMT-5 (Colombia, Mexico CDMX) -> GMT+2
    if (zone === 'GMT-3') diff = 5; // Argentina/Chile -> GMT+2
    if (zone === 'GMT-6') diff = 8; // Central America -> GMT+2
    if (zone === 'GMT-4') diff = 6; // Venezuela, Bolivia -> GMT+2

    const rawHour = (latamHour + diff) % 24;
    return rawHour;
  };

  const spainHour = getSpainHour(converterBaseHour, converterLatamZone);
  const formattedLatamTime = `${converterBaseHour.toString().padStart(2, '0')}:00`;
  const formattedSpainTime = `${spainHour.toString().padStart(2, '0')}:00`;

  const handleCreateTalk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!talkTitle || !talkBookTitle || !talkDesc) return;
    onAddTalk({
      title: talkTitle,
      bookTitle: talkBookTitle,
      author: talkAuthor || 'Desconocido',
      description: talkDesc,
      host: talkHost || 'Coordinador Ecos',
      dateStr: talkDate || 'Próximamente'
    });
    // Reset
    setTalkTitle('');
    setTalkBookTitle('');
    setTalkAuthor('');
    setTalkHost('');
    setTalkDesc('');
    setTalkDate('');
    setShowTalkModal(false);
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessBookTitle || !sessHost) return;
    onAddSession({
      bookTitle: sessBookTitle,
      hostName: sessHost,
      discordLink: sessDiscord,
      timeLatam: sessLatam,
      timeSpain: sessSpain,
      currentChapter: sessChapter
    });
    setSessBookTitle('');
    setSessHost('');
    setSessDiscord('https://discord.gg/ecosdepapel');
    setSessChapter('Capítulo 1');
    setShowSessionModal(false);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Header intro */}
      <div className="bg-[#FFFDFB] border border-[#E2D5C3] rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 justify-between shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl" />
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[#FAF0DE] text-[#B58B1B] border border-[#C59B27]/30 rounded-full px-3 py-1 font-mono uppercase tracking-wider font-semibold">
              Club de Lectura Oficial ✦ Ecos de Papel
            </span>
          </div>
          <h2 className="text-3xl font-serif text-[#362E25] font-bold tracking-tight">
            Donde las páginas toman voz en común
          </h2>
          <p className="text-[#54493D] text-xs leading-relaxed max-w-xl">
            Sumergirse en <strong className="text-[#B58B1B] font-serif font-semibold">Ecos de Papel</strong> es acortar distancias a través del amor por el lenguaje. Únete al grupo de lectores apasionados, asiste a las tertulias en directo o agenda sesiones co-lectivas guiadas por audio.
          </p>
          
          <div className="flex flex-wrap gap-2.5 pt-2 font-sans">
            <button
              onClick={() => setShowTalkModal(true)}
              className="bg-[#362E25] hover:bg-[#4D3B2C] text-white text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Crear Tertulia / Charla</span>
            </button>
            <button
              onClick={() => setShowSessionModal(true)}
              className="border border-[#E2D5C3] hover:bg-[#FAF6F0] text-[#362E25] text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#8A9C84]" />
              <span>Nueva Sesión Discord</span>
            </button>
          </div>
        </div>

        {/* Brand visual badge on the right - representing Image 2 */}
        <div className="w-[180px] sm:w-[220px] md:w-[240px] shrink-0">
          <EcosDePapelLogo layout="circular" className="w-full" />
        </div>
      </div>

      {/* Timezone Syncer Widget */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 md:p-6 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-stone-800/60">
          <Globe className="w-5 h-5 text-amber-500" />
          <div>
            <h3 className="font-sans font-bold text-sm text-stone-200">Sincronizador Horario de Lectura (LATAM - España)</h3>
            <p className="text-[11px] text-stone-500">Coordina la hora exacta de tu debate literario para evitar desajustes geográficos.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-center">
          {/* Form Side */}
          <div className="space-y-3 bg-stone-950 p-4 rounded-lg border border-stone-800/40">
            <label className="block text-xs font-medium text-stone-400">1. Selecciona Hora de LATAM</label>
            <select
              value={converterBaseHour}
              onChange={(e) => setConverterBaseHour(Number(e.target.value))}
              className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-xs text-stone-100 outline-none"
            >
              {Array.from({ length: 24 }).map((_, i) => (
                <option key={i} value={i}>
                  {i.toString().padStart(2, '0')}:00 ({i < 12 ? 'AM' : 'PM'})
                </option>
              ))}
            </select>

            <label className="block text-xs font-medium text-stone-400 pt-1">2. Zona Horaria de Referencia</label>
            <select
              value={converterLatamZone}
              onChange={(e) => setConverterLatamZone(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-xs text-stone-100 outline-none"
            >
              <option value="GMT-5">CDMX / Bogotá / Lima / Quito (GMT-5)</option>
              <option value="GMT-6">San José / Salvador / Tegucigalpa (GMT-6)</option>
              <option value="GMT-4">Caracas / La Paz / Asunción (GMT-4)</option>
              <option value="GMT-3">Buenos Aires / Santiago / Montevideo (GMT-3)</option>
            </select>
          </div>

          {/* Results Side */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4 text-center">
            {/* LATAM result */}
            <div className="bg-stone-950 border border-stone-800/50 rounded-lg p-4">
              <span className="text-[10px] text-stone-500 font-mono uppercase tracking-wider block mb-1">Hora Local en LATAM</span>
              <span className="font-mono text-2xl font-bold text-amber-500 block mb-1">{formattedLatamTime}</span>
              <span className="text-[11px] text-stone-400 font-sans flex items-center justify-center gap-1">
                <MapPin className="w-3 h-3 text-stone-500" />
                {converterLatamZone === 'GMT-5' && 'Colombia/México/Perú'}
                {converterLatamZone === 'GMT-6' && 'América Central'}
                {converterLatamZone === 'GMT-4' && 'Venezuela/Bolivia'}
                {converterLatamZone === 'GMT-3' && 'Argentina/Chile/Uru'}
              </span>
            </div>

            {/* SPAIN equivalent */}
            <div className="bg-stone-950 border border-amber-900/30 rounded-lg p-4">
              <span className="text-[10px] text-amber-600 font-mono uppercase tracking-wider block mb-1">Hora Local en España</span>
              <span className="font-mono text-2xl font-bold text-amber-500 block mb-1">{formattedSpainTime}</span>
              <span className="text-[11px] text-stone-400 font-sans flex items-center justify-center gap-1">
                <Clock className="w-3 h-3 text-stone-500" />
                Península (GMT+2 Madrid)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 pt-2">
        {/* Talks Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-stone-100 flex items-center gap-2">
              <MessageSquareCode className="w-5 h-5 text-amber-550" />
              <span>Tertulias de Libros Activadas</span>
            </h3>
            <span className="text-xs text-stone-500 bg-stone-950 px-2 py-0.5 rounded font-mono">
              {talks.length} temas
            </span>
          </div>

          <div className="space-y-4">
            {talks.map((talk) => (
              <div key={talk.id} className="bg-stone-900/80 border border-stone-800/60 p-5 rounded-xl space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="font-sans font-bold text-sm text-stone-200 hover:text-amber-500 transition-colors">
                      {talk.title}
                    </h4>
                    <p className="text-xs text-stone-400 italic mt-0.5">
                      Lectura: &ldquo;{talk.bookTitle}&rdquo; &ndash; {talk.author}
                    </p>
                  </div>
                  <span className="text-[10px] border border-stone-700 bg-stone-950 text-stone-400 px-2 py-0.5 rounded shrink-0 font-mono">
                    {talk.dateStr}
                  </span>
                </div>

                <p className="text-xs text-stone-400 leading-relaxed font-sans line-clamp-3">
                  {talk.description}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-stone-800/50 text-[11px] text-stone-500 font-mono">
                  <span>Modera: <strong className="text-stone-300 font-sans">{talk.host}</strong></span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-stone-605" />
                    {talk.participants} lectores asisten
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sessions Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-stone-100 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-amber-550" />
              <span>Canales de Lectura Ecos de Papel (Discord)</span>
            </h3>
            <span className="text-xs text-stone-500 bg-stone-950 px-2 py-0.5 rounded font-mono">
              {sessions.length} activas
            </span>
          </div>

          <div className="space-y-4">
            {sessions.map((sess) => (
              <div
                key={sess.id}
                className={`border rounded-xl p-5 space-y-3 transition-colors ${
                  sess.status === 'En Vivo'
                    ? 'bg-amber-950/20 border-amber-600/30'
                    : 'bg-stone-900/80 border-stone-800/60'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-bold text-sm text-stone-250">
                      Voz grupal: {sess.bookTitle}
                    </span>
                    {sess.status === 'En Vivo' && (
                      <span className="inline-flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    )}
                  </div>
                  <span
                    className={`text-[9px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                      sess.status === 'En Vivo'
                        ? 'bg-red-950 text-red-400 border border-red-900/40'
                        : 'bg-stone-950 text-stone-400 border border-stone-800/40'
                    }`}
                  >
                    {sess.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <p className="text-stone-400"><strong className="text-stone-300">Capítulo de hoy:</strong> {sess.currentChapter}</p>
                  <p className="text-stone-400"><strong className="text-stone-300">Anfitrión:</strong> {sess.hostName}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-stone-800/40 text-[11px] font-mono text-stone-500">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-stone-500">Módulo LATAM</span>
                      <strong className="text-stone-300">{sess.timeLatam}</strong>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-stone-500">Módulo España</span>
                      <strong className="text-amber-500">{sess.timeSpain}</strong>
                    </div>
                  </div>
                </div>

                {sess.status === 'En Vivo' || sess.status === 'Programada' ? (
                  <a
                    href={sess.discordLink}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full mt-2 font-sans font-bold text-xs bg-[#5865F2] hover:bg-[#4752C4] text-white py-2 px-3 rounded-lg text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Unirse al Canal de Discord</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CREATE TALK MODAL */}
      {showTalkModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 max-w-md w-full space-y-4">
            <h3 className="font-serif text-lg text-stone-100 border-b border-stone-800 pb-2">Crear Tertulia Literaria</h3>
            <form onSubmit={handleCreateTalk} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="block text-stone-400">Título de la Charla *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Realismo Sucio y minimalismo estilístico"
                  value={talkTitle}
                  onChange={(e) => setTalkTitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Libro Temático *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Catedral"
                    value={talkBookTitle}
                    onChange={(e) => setTalkBookTitle(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Autor de la obra</label>
                  <input
                    type="text"
                    placeholder="Ej. Raymond Carver"
                    value={talkAuthor}
                    onChange={(e) => setTalkAuthor(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Moderador / Host</label>
                  <input
                    type="text"
                    placeholder="Ej. Tu nombre"
                    value={talkHost}
                    onChange={(e) => setTalkHost(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Fecha del Encuentro</label>
                  <input
                    type="text"
                    placeholder="Ej. Jueves, 4 de Junio"
                    value={talkDate}
                    onChange={(e) => setTalkDate(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400">Breve descripción / Preguntas disparadoras *</label>
                <textarea
                  required
                  placeholder="Detalla de qué hablarán los lectores interesados..."
                  value={talkDesc}
                  onChange={(e) => setTalkDesc(e.target.value)}
                  className="w-full min-h-[80px] bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowTalkModal(false)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Agendar Tertulia
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE SESSION MODAL */}
      {showSessionModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 max-w-md w-full space-y-4">
            <h3 className="font-serif text-lg text-stone-100 border-b border-stone-800 pb-2">Programar Sesión de Lectura</h3>
            <form onSubmit={handleCreateSession} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="block text-stone-400">Título del Libro de Lectura Colectiva *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. La sombra del viento"
                  value={sessBookTitle}
                  onChange={(e) => setSessBookTitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Moderador Ecos de Papel *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Carlos Clavel"
                    value={sessHost}
                    onChange={(e) => setSessHost(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Capítulo Inicial</label>
                  <input
                    type="text"
                    placeholder="Ej. Páginas 1-50 (Capítulo 2)"
                    value={sessChapter}
                    onChange={(e) => setSessChapter(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-stone-400">Canal de Discord (Enlace de Invitación)</label>
                <input
                  type="text"
                  placeholder="https://discord.gg/ecosdepapel..."
                  value={sessDiscord}
                  onChange={(e) => setSessDiscord(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 font-mono outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-stone-400">Horario LATAM coordinado *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. 17:00 CDMX (GMT-5)"
                    value={sessLatam}
                    onChange={(e) => setSessLatam(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-stone-400">Horario España coordinado *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. 24:00 Madrid (GMT+2)"
                    value={sessSpain}
                    onChange={(e) => setSessSpain(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-stone-100 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSessionModal(false)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 py-2 px-4 rounded transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-2 px-4 rounded transition-colors"
                >
                  Programar Sesión
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
