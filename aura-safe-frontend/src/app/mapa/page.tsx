'use client'

import { useState } from 'react'

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState('inicio')

  return (
    <main style={{ minHeight: '100vh', background: '#0F172A', display: 'flex', flexDirection: 'column', fontFamily: 'sans-serif' }}>

      {/* HEADER */}
      <header style={{ background: '#1E293B', borderBottom: '1px solid rgba(196,181,253,0.12)', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #C4B5FD, #FBCFE8)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="16" height="16" fill="none" stroke="#0F172A" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, background: 'linear-gradient(90deg, #C4B5FD, #FBCFE8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AURA Safe
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ background: 'rgba(196,181,253,0.1)', border: '1px solid rgba(196,181,253,0.2)', borderRadius: 8, padding: '4px 10px', color: '#C4B5FD', fontSize: 11, display: 'flex', alignItems: 'center', gap: 5 }}>
            💳 8xKp...3mRt
          </div>
          <button style={{ background: 'none', border: 'none', color: 'rgba(248,250,252,0.5)', cursor: 'pointer', fontSize: 18 }}>🔔</button>
          <button style={{ background: 'none', border: 'none', color: 'rgba(248,250,252,0.5)', cursor: 'pointer', fontSize: 18 }}>👤</button>
          <button style={{ background: '#FDA4AF', border: 'none', color: '#7f1d1d', fontWeight: 700, fontSize: 11, padding: '5px 12px', borderRadius: 8, cursor: 'pointer' }}>
            🆘 SOS
          </button>
        </div>
      </header>

      {/* CONTENIDO */}
      <div style={{ flex: 1, padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 80 }}>

        {/* MAPA */}
        <div style={{ background: '#0D2137', borderRadius: 14, height: 220, position: 'relative', overflow: 'hidden', border: '1px solid rgba(196,181,253,0.1)' }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'linear-gradient(rgba(196,181,253,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(196,181,253,0.5) 1px,transparent 1px)', backgroundSize: '30px 30px' }} />
          <div style={{ position: 'absolute', background: 'rgba(248,250,252,0.06)', height: 3, left: 0, right: 0, top: '38%' }} />
          <div style={{ position: 'absolute', background: 'rgba(248,250,252,0.06)', height: 3, left: 0, right: 0, top: '68%' }} />
          <div style={{ position: 'absolute', background: 'rgba(248,250,252,0.06)', width: 3, top: 0, bottom: 0, left: '30%' }} />
          <div style={{ position: 'absolute', background: 'rgba(248,250,252,0.06)', width: 3, top: 0, bottom: 0, left: '70%' }} />
          <div style={{ position: 'absolute', width: 90, height: 90, borderRadius: '50%', background: '#99F6E4', opacity: 0.18, top: '8%', left: '8%' }} />
          <div style={{ position: 'absolute', width: 70, height: 70, borderRadius: '50%', background: '#99F6E4', opacity: 0.18, top: '50%', left: '62%' }} />
          <div style={{ position: 'absolute', width: 78, height: 78, borderRadius: '50%', background: '#FDA4AF', opacity: 0.22, top: '38%', left: '22%' }} />
          <div style={{ position: 'absolute', width: 55, height: 55, borderRadius: '50%', background: '#FCD34D', opacity: 0.2, top: '12%', left: '55%' }} />
          <div style={{ position: 'absolute', width: 10, height: 10, borderRadius: '50%', background: '#99F6E4', border: '2px solid #0F172A', top: '22%', left: '20%' }} />
          <div style={{ position: 'absolute', fontSize: 9, fontWeight: 600, color: '#99F6E4', background: '#1E293B', padding: '2px 5px', borderRadius: 4, top: '16%', left: '26%' }}>Zona segura</div>
          <div style={{ position: 'absolute', width: 10, height: 10, borderRadius: '50%', background: '#FDA4AF', border: '2px solid #0F172A', top: '46%', left: '35%' }} />
          <div style={{ position: 'absolute', fontSize: 9, fontWeight: 600, color: '#FDA4AF', background: '#1E293B', padding: '2px 5px', borderRadius: 4, top: '40%', left: '40%' }}>Incidente</div>
          <div style={{ position: 'absolute', width: 13, height: 13, borderRadius: '50%', background: '#C4B5FD', border: '2px solid #C4B5FD', top: '55%', left: '50%' }} />
          <div style={{ position: 'absolute', fontSize: 9, fontWeight: 600, color: '#C4B5FD', background: '#1E293B', padding: '2px 5px', borderRadius: 4, top: '49%', left: '56%' }}>Tú</div>
          <div style={{ position: 'absolute', bottom: 8, left: 8, background: 'rgba(15,23,42,0.85)', borderRadius: 8, padding: '6px 8px', display: 'flex', flexDirection: 'column', gap: 3 }}>
            {[['#99F6E4','Zona segura'],['#FDA4AF','Peligro'],['#FCD34D','Alerta'],['#C4B5FD','Tú']].map(([color, label]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 9, color: 'rgba(248,250,252,0.6)' }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: color }} />{label}
              </div>
            ))}
          </div>
          <div style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(253,164,175,0.15)', border: '1px solid rgba(253,164,175,0.3)', borderRadius: 6, padding: '3px 8px', color: '#FDA4AF', fontSize: 10, fontWeight: 600 }}>
            ⚠ 2 alertas cercanas
          </div>
        </div>

        {/* BOTONES RÁPIDOS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { icon: '🚨', label: 'Reportar incidente', bg: 'rgba(253,164,175,0.12)', border: 'rgba(253,164,175,0.2)' },
            { icon: '🧠', label: 'IA Ruta Segura', bg: 'rgba(196,181,253,0.12)', border: 'rgba(196,181,253,0.2)' },
            { icon: '📍', label: 'Compartir ubicación', bg: 'rgba(153,246,228,0.1)', border: 'rgba(153,246,228,0.2)' },
            { icon: '📷', label: 'Subir evidencia', bg: 'rgba(251,207,232,0.1)', border: 'rgba(251,207,232,0.2)' },
            { icon: '💰', label: 'Recompensas', bg: 'rgba(252,211,77,0.1)', border: 'rgba(252,211,77,0.2)' },
            { icon: '👥', label: 'Comunidad', bg: 'rgba(196,181,253,0.1)', border: 'rgba(196,181,253,0.15)' },
          ].map(({ icon, label, bg, border }) => (
            <button key={label} style={{ background: '#1E293B', border: `1px solid ${border}`, borderRadius: 10, padding: '10px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{icon}</div>
              <span style={{ fontSize: 10, color: 'rgba(248,250,252,0.6)', textAlign: 'center', lineHeight: 1.3 }}>{label}</span>
            </button>
          ))}
        </div>

        {/* TARJETAS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { tag: 'Incidente', tagColor: '#FBCFE8', tagBg: 'rgba(251,207,232,0.15)', cardBg: 'rgba(251,207,232,0.06)', border: 'rgba(251,207,232,0.15)', title: 'Reporte reciente', sub: 'Av. Solano — hace 10 min' },
            { tag: 'IA Segura', tagColor: '#99F6E4', tagBg: 'rgba(153,246,228,0.15)', cardBg: 'rgba(153,246,228,0.06)', border: 'rgba(153,246,228,0.15)', title: 'Ruta recomendada', sub: 'Riesgo bajo — 8 min' },
            { tag: 'Tokens', tagColor: '#C4B5FD', tagBg: 'rgba(196,181,253,0.15)', cardBg: 'rgba(196,181,253,0.06)', border: 'rgba(196,181,253,0.15)', title: '+12 AURA ganados', sub: 'Por 3 reportes validados' },
            { tag: 'Alerta', tagColor: '#FCD34D', tagBg: 'rgba(252,211,77,0.15)', cardBg: 'rgba(252,211,77,0.06)', border: 'rgba(252,211,77,0.2)', title: 'Zona de riesgo', sub: 'A 400m de tu posición' },
          ].map(({ tag, tagColor, tagBg, cardBg, border, title, sub }) => (
            <div key={title} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 10, padding: '10px 12px' }}>
              <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 6px', borderRadius: 4, background: tagBg, color: tagColor, display: 'inline-block', marginBottom: 5 }}>{tag}</span>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#F8FAFC', marginBottom: 2 }}>{title}</div>
              <div style={{ fontSize: 10, color: 'rgba(248,250,252,0.45)', lineHeight: 1.4 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTÓN SOS FLOTANTE */}
      <button style={{ position: 'fixed', bottom: 70, right: 20, width: 50, height: 50, background: '#FDA4AF', borderRadius: '50%', border: '4px solid rgba(253,164,175,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 22, zIndex: 50 }}>
        🆘
      </button>

      {/* MENÚ INFERIOR */}
      <nav style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#1E293B', borderTop: '1px solid rgba(196,181,253,0.1)', display: 'flex', justifyContent: 'space-around', padding: '10px 0 8px', zIndex: 40 }}>
        {[
          { id: 'inicio', icon: '🏠', label: 'Inicio' },
          { id: 'mapa', icon: '🗺️', label: 'Mapa' },
          { id: 'reportes', icon: '🚨', label: 'Reportes' },
          { id: 'comunidad', icon: '💬', label: 'Comunidad' },
          { id: 'perfil', icon: '👤', label: 'Perfil' },
        ].map(({ id, icon, label }) => (
          <button key={id} onClick={() => setActiveNav(id)} style={{ background: 'none', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer', color: activeNav === id ? '#C4B5FD' : 'rgba(248,250,252,0.35)', fontSize: 9, padding: '0 8px' }}>
            <span style={{ fontSize: 20 }}>{icon}</span>
            {label}
          </button>
        ))}
      </nav>

    </main>
  )
}
