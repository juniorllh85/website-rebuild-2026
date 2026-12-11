import React from 'react';
import { FaYoutube, FaPlay } from 'react-icons/fa';
import { VIDEOS } from '../data/videos';
import { SOCIALS } from '../data/site';
import { useT, useLang } from '../router';

const CHANNEL = SOCIALS.find((s) => s.key === 'youtube').href;

export default function Videos() {
  const t = useT();
  const lang = useLang();

  return (
    <section id="videos" className="relative overflow-hidden border-t" style={{ background: 'linear-gradient(180deg, #070c18 0%, #0a1220 100%)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-black uppercase tracking-widest mb-6 border" style={{ background: 'rgba(239,68,68,0.10)', borderColor: 'rgba(248,113,113,0.30)', color: '#fca5a5' }}>
            <FaYoutube aria-hidden="true" /> {t('Watch our stories', 'Mire nuestras historias')}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
            {t('See our work', 'Vea nuestro trabajo')}{' '}
            <span style={{ background: 'linear-gradient(90deg, #34d399, #2dd4bf)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {t('in action', 'en acción')}
            </span>
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: 'rgba(203,213,225,0.8)' }}>
            {t('Real deliveries, real volunteers and real seniors. Watch our videos on YouTube.', 'Entregas reales, voluntarios reales y adultos mayores reales. Mire nuestros videos en YouTube.')}
          </p>
        </div>

        {VIDEOS.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
            {VIDEOS.map((v) => {
              const title = lang === 'es' ? v.titleEs || v.title : v.title;
              return (
                <a key={v.id} href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener noreferrer"
                  className="group block rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.10)' }}>
                  <div className="relative aspect-video overflow-hidden">
                    <img src={'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'} alt={title} loading="lazy" decoding="async" width="480" height="360"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/10 transition">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition group-hover:scale-110"><FaPlay aria-hidden="true" className="ml-1" /></span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white leading-snug">{title}</h3>
                    <p className="mt-2 text-sm font-semibold" style={{ color: '#34d399' }}>{t('Watch on YouTube', 'Ver en YouTube')} →</p>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        <div className="text-center">
          <a id="videos-youtube-channel" href={CHANNEL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-2xl px-8 py-4 text-lg font-black text-white bg-red-600 hover:bg-red-500 shadow-lg transition hover:-translate-y-0.5">
            <FaYoutube aria-hidden="true" className="text-2xl" />
            {t('Visit our YouTube channel', 'Visite nuestro canal de YouTube')}
          </a>
          <p className="mt-3 text-sm" style={{ color: 'rgba(148,163,184,0.85)' }}>{t('Subscribe so you never miss a new video.', 'Suscríbase para no perderse ningún video nuevo.')}</p>
        </div>
      </div>
    </section>
  );
}