'use client';

import { useState } from 'react';
import { bizarreBooks } from '@/content/data';

export default function BizarreBooks() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '32px', marginBottom: '60px' }}>
      {bizarreBooks.map((episode) => {
        const playing = playingId === episode.youtubeId;
        const params = new URLSearchParams({ autoplay: '1' });
        if (episode.start) params.set('start', String(episode.start));

        return (
          <div key={episode.youtubeId} style={{ border: '1px solid var(--rule)', borderRadius: '12px', background: '#fff', overflow: 'hidden' }}>
            <div style={{ aspectRatio: '16 / 9', background: '#000', position: 'relative' }}>
              {playing ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}?${params.toString()}`}
                  title={`Bizarre Books: ${episode.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ display: 'block', border: 'none' }}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingId(episode.youtubeId)}
                  aria-label={`Play Bizarre Books: ${episode.title}`}
                  style={{ display: 'block', width: '100%', height: '100%', padding: 0, border: 'none', background: '#000', cursor: 'pointer', position: 'relative' }}
                >
                  <img
                    src={episode.thumb}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      background: 'rgba(0,0,0,0.55)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.95rem',
                      paddingLeft: '2px',
                    }}
                  >
                    ▶
                  </span>
                </button>
              )}
            </div>
            <div style={{ padding: '16px 20px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontStyle: 'italic', color: 'var(--ink)', marginBottom: episode.description ? '6px' : 0 }}>{episode.title}</div>
              {episode.description ? (
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-light)', lineHeight: 1.5 }}>{episode.description}</p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
