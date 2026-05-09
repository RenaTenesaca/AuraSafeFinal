'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from "next/link"

export default function DashboardPage() {
  const router = useRouter()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [riskLevel, setRiskLevel] = useState<'low' | 'medium' | 'high'>('medium')

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      const hour = new Date().getHours()
      if (hour >= 20 || hour <= 5) setRiskLevel('high')
      else if (hour >= 18 || hour <= 7) setRiskLevel('medium')
      else setRiskLevel('low')
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleLogout = () => {
    router.push('/login')
  }

  const getRiskColor = () => {
    switch (riskLevel) {
      case 'low': return '#99F6E4'
      case 'medium': return '#FBCFE8'
      case 'high': return '#FDA4AF'
    }
  }

  const getRiskText = () => {
    switch (riskLevel) {
      case 'low': return 'BAJO'
      case 'medium': return 'MEDIO'
      case 'high': return 'ALTO'
    }
  }

  return (
    <main style={{ minHeight: '100vh', background: '#0F172A' }}>
      {/* Header */}
      <header
        style={{
          background: '#1E293B',
          borderBottom: '1px solid rgba(196, 181, 253, 0.15)',
          padding: '1rem 2rem',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: 40,
                height: 40,
                background: 'linear-gradient(135deg, #C4B5FD, #FBCFE8)',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="20" height="20" fill="none" stroke="#0F172A" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  background: 'linear-gradient(90deg, #C4B5FD, #FBCFE8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  margin: 0,
                }}
              >
                AURA Safe
              </h1>
              <p style={{ fontSize: 11, color: 'rgba(248, 250, 252, 0.5)', margin: 0 }}>
                Panel de seguridad
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {/* Status Indicator */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(196, 181, 253, 0.1)',
                padding: '0.5rem 1rem',
                borderRadius: 20,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: getRiskColor(),
                  animation: riskLevel === 'high' ? 'pulse 1s infinite' : 'none',
                }}
              />
              <span style={{ fontSize: 12, color: '#F8FAFC' }}>
                Riesgo: <span style={{ color: getRiskColor(), fontWeight: 600 }}>{getRiskText()}</span>
              </span>
            </div>

            {/* User Menu */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: 'linear-gradient(135deg, #C4B5FD, #FBCFE8)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <span style={{ color: '#0F172A', fontWeight: 700, fontSize: 14 }}>M</span>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(248, 250, 252, 0.6)',
                  cursor: 'pointer',
                  fontSize: 13,
                  padding: '0.5rem',
                  borderRadius: 8,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FDA4AF'
                  e.currentTarget.style.background = 'rgba(253, 164, 175, 0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(248, 250, 252, 0.6)'
                  e.currentTarget.style.background = 'none'
                }}
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '2rem' }}>
        {/* Welcome Section */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(196, 181, 253, 0.1), rgba(251, 207, 232, 0.05))',
            borderRadius: 24,
            padding: '2rem',
            marginBottom: '2rem',
            border: '1px solid rgba(196, 181, 253, 0.15)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#F8FAFC',
                  marginBottom: '0.5rem',
                }}
              >
                ¡Bienvenida, María! 👋
              </h2>
              <p style={{ color: 'rgba(248, 250, 252, 0.6)', fontSize: 14 }}>
                {currentTime.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                {' • '}
                {currentTime.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <div
              style={{
                background: '#0F172A',
                padding: '0.75rem 1.5rem',
                borderRadius: 16,
                border: '1px solid rgba(153, 246, 228, 0.2)',
              }}
            >
              <span style={{ color: '#99F6E4', fontSize: 12 }}>🛡️ Tu nivel de protección</span>
              <p style={{ color: '#F8FAFC', fontSize: 24, fontWeight: 700, margin: 0 }}>97%</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          {/* Card 1 */}
          <div
            style={{
              background: '#1E293B',
              borderRadius: 20,
              padding: '1.5rem',
              border: '1px solid rgba(196, 181, 253, 0.15)',
              transition: 'transform 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.borderColor = '#C4B5FD'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'rgba(196, 181, 253, 0.15)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: 'rgba(196, 181, 253, 0.1)',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="24" height="24" fill="none" stroke="#C4B5FD" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p style={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: 12, margin: 0 }}>Reportes verificados</p>
                <p style={{ color: '#F8FAFC', fontSize: 28, fontWeight: 700, margin: 0 }}>342</p>
              </div>
            </div>
            <p style={{ color: '#99F6E4', fontSize: 12, margin: 0 }}>↑ 12% esta semana</p>
          </div>

          {/* Card 2 */}
          <div
            style={{
              background: '#1E293B',
              borderRadius: 20,
              padding: '1.5rem',
              border: '1px solid rgba(196, 181, 253, 0.15)',
              transition: 'transform 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.borderColor = '#FBCFE8'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'rgba(196, 181, 253, 0.15)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: 'rgba(251, 207, 232, 0.1)',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="24" height="24" fill="none" stroke="#FBCFE8" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <p style={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: 12, margin: 0 }}>Usuarios activos</p>
                <p style={{ color: '#F8FAFC', fontSize: 28, fontWeight: 700, margin: 0 }}>1,247</p>
              </div>
            </div>
            <p style={{ color: '#FBCFE8', fontSize: 12, margin: 0 }}>↑ 8% esta semana</p>
          </div>

          {/* Card 3 */}
          <div
            style={{
              background: '#1E293B',
              borderRadius: 20,
              padding: '1.5rem',
              border: '1px solid rgba(196, 181, 253, 0.15)',
              transition: 'transform 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.borderColor = '#99F6E4'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'rgba(196, 181, 253, 0.15)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: 'rgba(153, 246, 228, 0.1)',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="24" height="24" fill="none" stroke="#99F6E4" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p style={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: 12, margin: 0 }}>Tokens AURA</p>
                <p style={{ color: '#F8FAFC', fontSize: 28, fontWeight: 700, margin: 0 }}>238</p>
              </div>
            </div>
            <p style={{ color: '#99F6E4', fontSize: 12, margin: 0 }}>+12 esta semana</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          <button
            style={{
              background: 'linear-gradient(90deg, #C4B5FD, #FBCFE8)',
              color: '#0F172A',
              padding: '1rem',
              borderRadius: 16,
              border: 'none',
              fontWeight: 700,
              fontSize: 16,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              transition: 'transform 0.2s ease, opacity 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Reportar incidente
          </button>
<Link href="/mapa">

          <button
            style={{
              background: '#1E293B',
              color: '#C4B5FD',
              padding: '1rem',
              borderRadius: 16,
              border: '1px solid rgba(196, 181, 253, 0.3)',
              fontWeight: 700,
              fontSize: 16,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(196, 181, 253, 0.1)'
              e.currentTarget.style.borderColor = '#C4B5FD'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#1E293B'
              e.currentTarget.style.borderColor = 'rgba(196, 181, 253, 0.3)'
            }}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Ver mapa de zonas seguras
          </button>
</Link>

          <button
            style={{
              background: '#1E293B',
              color: '#99F6E4',
              padding: '1rem',
              borderRadius: 16,
              border: '1px solid rgba(153, 246, 228, 0.3)',
              fontWeight: 700,
              fontSize: 16,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(153, 246, 228, 0.1)'
              e.currentTarget.style.borderColor = '#99F6E4'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#1E293B'
              e.currentTarget.style.borderColor = 'rgba(153, 246, 228, 0.3)'
            }}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Historial de seguridad
          </button>
        </div>

        {/* Recent Activity */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: 20,
            padding: '1.5rem',
            border: '1px solid rgba(196, 181, 253, 0.15)',
          }}
        >
          <h3
            style={{
              color: '#F8FAFC',
              fontSize: 18,
              fontWeight: 600,
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <svg width="20" height="20" fill="none" stroke="#C4B5FD" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Actividad reciente
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { text: 'Reportaste un incidente en Av. Reforma', time: 'Hace 2 horas', tokens: '+5 AURA' },
              { text: 'Validaste un reporte de seguridad', time: 'Hace 5 horas', tokens: '+3 AURA' },
              { text: 'Completaste una ruta segura', time: 'Ayer', tokens: '+10 AURA' },
              { text: 'Compartiste ubicación con contactos de confianza', time: 'Ayer', tokens: '+2 AURA' },
            ].map((activity, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem',
                  background: '#0F172A',
                  borderRadius: 12,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(196, 181, 253, 0.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#0F172A'
                }}
              >
                <div>
                  <p style={{ color: '#F8FAFC', fontSize: 13, margin: 0 }}>{activity.text}</p>
                  <p style={{ color: 'rgba(248, 250, 252, 0.4)', fontSize: 11, margin: '4px 0 0 0' }}>{activity.time}</p>
                </div>
                <span style={{ color: '#99F6E4', fontSize: 12, fontWeight: 600 }}>{activity.tokens}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
      `}</style>
    </main>
  )
}