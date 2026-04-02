import React, { useState } from 'react';
import { NZLogo } from './components/Logo';
import { personas, journeyData } from './data/journeyData';
import {
  AdminDashboardScreen, CRMInboxScreen, TrialBookingScreen, EnrollmentScreen,
  SchedulingScreen, BillingScreen, CampaignScreen, OffboardingScreen,
  TutorDashboardScreen, AttendanceScreen, ResourceVaultScreen, CurriculumScreen, LeaveScreen,
  StudentsListScreen, StudentFormScreen, ParentsListScreen,
  TutorsListScreen, TutorPayrollScreen, RoutinesScreen, MaterialsScreen,
  ReportsAttendanceScreen, ReportsRevenueScreen, SettingsScreen,
  TutorStudentsScreen,
} from './components/WebScreens';
import {
  StudentHomeScreen, StudentScheduleScreen, MakeupScreen, VideoVaultScreen,
  ForumScreen, ResourceLibraryScreen, AIProgressScreen,
  ParentHomeScreen, ParentBillingScreen, ChildScheduleScreen, ParentCommsScreen,
} from './components/MobileScreens';

const C = {
  primary: '#84cbc5',
  primaryDark: '#5ba8a2',
  bg: '#fff',
  secondary: '#edf7f7',
  dark: '#1a2e3a',
  muted: '#6b7280',
  border: '#e5e7eb',
};

// Map screen layouts to components
const SCREEN_COMPONENTS = {
  'dashboard': (d) => <AdminDashboardScreen data={d} />,
  'inbox': (d) => <CRMInboxScreen data={d} />,
  'booking': (d) => <TrialBookingScreen data={d} />,
  'form': (d) => <EnrollmentScreen data={d} />,
  'calendar': (d) => <SchedulingScreen data={d} />,
  'billing': (d) => <BillingScreen data={d} />,
  'campaign': (d) => <CampaignScreen data={d} />,
  'offboarding': (d) => <OffboardingScreen data={d} />,
  'tutor-dashboard': (d) => <TutorDashboardScreen data={d} />,
  'attendance': (d) => <AttendanceScreen data={d} />,
  'resources': (d) => <ResourceVaultScreen data={d} />,
  'curriculum': (d) => <CurriculumScreen data={d} />,
  'leave': (d) => <LeaveScreen data={d} />,
  // Admin management
  'students-list': (d) => <StudentsListScreen data={d} />,
  'student-form': (d) => <StudentFormScreen data={d} />,
  'parents-list': (d) => <ParentsListScreen data={d} />,
  'tutors-list': (d) => <TutorsListScreen data={d} />,
  'tutor-payroll': (d) => <TutorPayrollScreen data={d} />,
  'routines': (d) => <RoutinesScreen data={d} />,
  'materials': (d) => <MaterialsScreen data={d} />,
  'reports-attendance': (d) => <ReportsAttendanceScreen data={d} />,
  'reports-revenue': (d) => <ReportsRevenueScreen data={d} />,
  'settings': (d) => <SettingsScreen data={d} />,
  // Tutor management
  'tutor-students': (d) => <TutorStudentsScreen data={d} />,
  // Mobile screens
  'mobile-home': (d) => <StudentHomeScreen data={d} />,
  'mobile-schedule': (d) => <StudentScheduleScreen data={d} />,
  'mobile-makeup': (d) => <MakeupScreen data={d} />,
  'mobile-videos': (d) => <VideoVaultScreen data={d} />,
  'mobile-forum': (d) => <ForumScreen data={d} />,
  'mobile-resources': (d) => <ResourceLibraryScreen data={d} />,
  'mobile-progress': (d) => <AIProgressScreen data={d} />,
  'mobile-parent-home': (d) => <ParentHomeScreen data={d} />,
  'mobile-billing': (d) => <ParentBillingScreen data={d} />,
  'mobile-child-schedule': (d) => <ChildScheduleScreen data={d} />,
  'mobile-comms': (d) => <ParentCommsScreen data={d} />,
};

function MobileShell({ children, personaColor, personaId, activeStage, onTabSelect }) {
  const tabDefs = {
    student: [
      { icon: '🏠', label: 'Home' },
      { icon: '📅', label: 'Schedule' },
      { icon: '📖', label: 'Learn' },
      { icon: '📈', label: 'Progress' },
    ],
    parent: [
      { icon: '🏠', label: 'Home' },
      { icon: '💳', label: 'Billing' },
      { icon: '📊', label: 'Child' },
      { icon: '💬', label: 'Comms' },
    ],
  };
  const tabs = tabDefs[personaId] || [];

  return (
    <div style={{
      width: 375, height: 700, borderRadius: 42, overflow: 'hidden',
      background: '#fff', position: 'relative',
      boxShadow: '0 30px 80px rgba(0,0,0,0.25), 0 0 0 12px #1a2e3a, 0 0 0 14px #2d3f50',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Status bar */}
      <div style={{ background: '#fff', padding: '14px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.dark }}>9:41</div>
        <div style={{ width: 120, height: 22, borderRadius: 14, background: '#1a2e3a' }} />
        <div style={{ fontSize: 11, color: C.dark }}>◼◼◼ 📶 🔋</div>
      </div>

      {/* App header */}
      <div style={{ padding: '10px 16px 8px', background: '#fff', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: C.dark, fontFamily: 'Sora' }}>Axiom</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ fontSize: 14 }}>🔔</div>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: personaColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
              {personaId === 'student' ? '🎓' : '👨‍👩‍👧'}
            </div>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 0', background: '#fafafa' }}>
        {children}
      </div>

      {/* Bottom nav — fully interactive */}
      <div style={{ background: '#fff', borderTop: `1px solid ${C.border}`, padding: '8px 10px 16px', display: 'flex', justifyContent: 'space-around', flexShrink: 0 }}>
        {tabs.map((tab, i) => {
          const isActive = activeStage === i;
          return (
            <div
              key={i}
              onClick={() => onTabSelect(i)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                cursor: 'pointer', padding: '4px 14px', borderRadius: 12,
                background: isActive ? personaColor + '18' : 'transparent',
                transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: 18 }}>{tab.icon}</span>
              <span style={{ fontSize: 9, color: isActive ? personaColor : C.muted, fontWeight: isActive ? 700 : 600 }}>
                {tab.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [activePersona, setActivePersona] = useState('admin');
  const [activeStage, setActiveStage] = useState(0);
  const [activeScreen, setActiveScreen] = useState(0);
  const [mobileView, setMobileView] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const persona = personas.find(p => p.id === activePersona);
  const journey = journeyData[activePersona];
  const stages = journey.stages;
  const stage = stages[activeStage];
  const screen = stage?.screens[activeScreen];

  const isMobilePersona = persona.isMobile;

  const switchPersona = (id) => {
    setActivePersona(id);
    setActiveStage(0);
    setActiveScreen(0);
    setAnimKey(k => k + 1);
    setMobileView(personas.find(p => p.id === id).isMobile);
  };

  const selectStage = (si) => {
    setActiveStage(si);
    setActiveScreen(0);
    setAnimKey(k => k + 1);
  };

  const renderScreen = (screen) => {
    if (!screen) return null;
    const renderer = SCREEN_COMPONENTS[screen.layout];
    return renderer ? renderer(screen) : <div style={{ padding: 20, color: C.muted }}>Screen: {screen.title}</div>;
  };

  const screenContent = renderScreen(screen);

  const canGoPrev = !(activeStage === 0 && activeScreen === 0);
  const canGoNext = !(activeStage === stages.length - 1 && activeScreen === (stage?.screens.length || 1) - 1);

  const goPrev = () => {
    if (activeScreen > 0) setActiveScreen(s => s - 1);
    else if (activeStage > 0) { setActiveStage(s => s - 1); setActiveScreen(stages[activeStage - 1].screens.length - 1); }
    setAnimKey(k => k + 1);
  };

  const goNext = () => {
    if (activeScreen < stage.screens.length - 1) setActiveScreen(s => s + 1);
    else if (activeStage < stages.length - 1) { setActiveStage(s => s + 1); setActiveScreen(0); }
    setAnimKey(k => k + 1);
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#f7f8fa', fontFamily: "'DM Sans', sans-serif",
      display: 'flex', flexDirection: 'column',
    }}>
      {/* ── TOP NAV ── */}
      <div style={{
        background: '#fff', borderBottom: `1px solid ${C.border}`,
        padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <NZLogo height={32} />
          <div style={{ width: 1, height: 28, background: C.border }} />
          <div style={{ fontSize: 13, color: C.muted, fontWeight: 500 }}>
            Axiom TMS — User Journey Explorer
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {isMobilePersona && (
            <button
              onClick={() => setMobileView(v => !v)}
              style={{
                padding: '8px 16px', borderRadius: 10, fontSize: 12, fontWeight: 600,
                border: `1px solid ${mobileView ? C.primary : C.border}`,
                background: mobileView ? C.secondary : '#fff',
                color: mobileView ? C.primary : C.dark,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
              }}
            >
              {mobileView ? '🖥️ Web View' : '📱 Mobile View'}
            </button>
          )}
          <div style={{ fontSize: 12, color: C.muted, padding: '4px 12px', background: C.secondary, borderRadius: 8 }}>
            {screen?.access || (mobileView ? '📱 Mobile App' : '🖥️ Web App')}
          </div>
        </div>
      </div>

      {/* ── PERSONA SWITCHER ── */}
      <div style={{
        background: '#fff', borderBottom: `1px solid ${C.border}`,
        padding: '0 24px', display: 'flex', gap: 4, alignItems: 'center',
      }}>
        <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, marginRight: 8, whiteSpace: 'nowrap' }}>PERSONA:</div>
        {personas.map(p => (
          <button
            key={p.id}
            onClick={() => switchPersona(p.id)}
            style={{
              padding: '12px 20px', border: 'none', background: 'transparent',
              cursor: 'pointer', fontSize: 13, fontWeight: activePersona === p.id ? 700 : 400,
              color: activePersona === p.id ? p.color : C.muted,
              borderBottom: activePersona === p.id ? `3px solid ${p.color}` : '3px solid transparent',
              display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.2s',
            }}
          >
            <span>{p.icon}</span>
            <span>{p.label}</span>
            {p.isMobile && <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 6, background: p.bgColor, color: p.color, fontWeight: 700 }}>📱</span>}
          </button>
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* ── LEFT SIDEBAR — Stages ── */}
        <div style={{
          width: 240, minWidth: 240,
          background: '#fff', borderRight: `1px solid ${C.border}`,
          overflowY: 'auto', overflowX: 'hidden',
          display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ padding: '16px 16px 8px', fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: 1 }}>
            {activePersona === 'admin' || activePersona === 'tutor' ? 'MENU' : 'JOURNEY STAGES'}
          </div>
          {stages.map((s, si) => (
            <div key={s.id}>
              <button
                onClick={() => selectStage(si)}
                style={{
                  width: '100%', padding: '11px 16px', border: 'none', background: 'transparent',
                  cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10,
                  borderLeft: activeStage === si ? `3px solid ${s.color}` : '3px solid transparent',
                  backgroundColor: activeStage === si ? s.color + '12' : 'transparent',
                }}
              >
                <span style={{ fontSize: 15 }}>{s.icon}</span>
                <span style={{ fontSize: 12, fontWeight: activeStage === si ? 700 : 400, color: activeStage === si ? s.color : C.dark }}>
                  {s.label}
                </span>
              </button>
              {activeStage === si && s.screens.length > 1 && (
                <div style={{ paddingLeft: 44 }}>
                  {s.screens.map((sc, sci) => (
                    <button
                      key={sci}
                      onClick={() => { setActiveScreen(sci); setAnimKey(k => k + 1); }}
                      style={{
                        display: 'block', width: '100%', padding: '7px 12px', border: 'none', background: 'transparent',
                        cursor: 'pointer', textAlign: 'left', fontSize: 11,
                        color: activeScreen === sci ? s.color : C.muted,
                        fontWeight: activeScreen === sci ? 700 : 400,
                        borderLeft: activeScreen === sci ? `2px solid ${s.color}` : '2px solid transparent',
                      }}
                    >
                      {sc.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Journey flow for mobile personas */}
          {!isMobilePersona && (
            <div style={{ marginTop: 'auto', padding: '16px', borderTop: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, marginBottom: 8 }}>JOURNEY FLOW</div>
              {stages.map((s, si) => (
                <div key={si} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%', background: si <= activeStage ? s.color : '#e5e7eb',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0,
                    }}>
                      {si < activeStage ? '✓' : si === activeStage ? '●' : '○'}
                    </div>
                    {si < stages.length - 1 && (
                      <div style={{ width: 1, height: 14, background: si < activeStage ? s.color : '#e5e7eb' }} />
                    )}
                  </div>
                  <div style={{ fontSize: 10, color: si <= activeStage ? C.dark : C.muted, fontWeight: si === activeStage ? 600 : 400 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── MAIN AREA ── */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: 0 }}>

          {/* Screen header */}
          {screen && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                <div style={{ fontSize: 22 }}>{stage.icon}</div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: C.dark, fontFamily: 'Sora' }}>{screen.title}</div>
                  <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{screen.description}</div>
                </div>
              </div>
              {/* Screen selector if multiple */}
              {stage.screens.length > 1 && (
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  {stage.screens.map((sc, sci) => (
                    <button key={sci} onClick={() => { setActiveScreen(sci); setAnimKey(k => k + 1); }} style={{
                      padding: '6px 14px', borderRadius: 8, border: `1px solid ${activeScreen === sci ? stage.color : C.border}`,
                      background: activeScreen === sci ? stage.color + '15' : '#fff',
                      color: activeScreen === sci ? stage.color : C.muted,
                      fontWeight: activeScreen === sci ? 700 : 400, fontSize: 12, cursor: 'pointer',
                    }}>{sc.title}</button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── CONTENT: Mobile or Web ── */}
          {mobileView && isMobilePersona ? (
            <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10 }}>
              <MobileShell
                personaColor={persona.color}
                personaId={activePersona}
                activeStage={activeStage}
                onTabSelect={(i) => selectStage(i)}
              >
                <div key={animKey} style={{ animation: 'fadeIn 0.3s ease' }}>
                  {screenContent}
                </div>
              </MobileShell>
            </div>
          ) : (
            <div key={animKey} style={{
              background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`,
              padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              animation: 'fadeIn 0.3s ease',
            }}>
              {screenContent}
            </div>
          )}

          {/* Navigation buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20, paddingTop: 16 }}>
            <button
              onClick={goPrev}
              disabled={!canGoPrev}
              style={{
                padding: '10px 20px', borderRadius: 10, border: `1px solid ${C.border}`,
                background: '#fff', cursor: canGoPrev ? 'pointer' : 'default', fontSize: 13, fontWeight: 500, color: C.dark,
                opacity: canGoPrev ? 1 : 0.4,
              }}
            >
              ← Previous
            </button>
            <div style={{ fontSize: 12, color: C.muted, alignSelf: 'center' }}>
              {stage?.label} · Screen {activeScreen + 1}/{stage?.screens.length || 1}
            </div>
            <button
              onClick={goNext}
              disabled={!canGoNext}
              style={{
                padding: '10px 20px', borderRadius: 10, border: 'none',
                background: C.primary, color: '#fff', cursor: canGoNext ? 'pointer' : 'default', fontSize: 13, fontWeight: 700,
                opacity: canGoNext ? 1 : 0.4,
              }}
            >
              Next →
            </button>
          </div>
        </div>

        {/* ── RIGHT INFO PANEL ── */}
        <div style={{
          width: 220, background: '#fff', borderLeft: `1px solid ${C.border}`,
          padding: 16, overflowY: 'auto', flexShrink: 0,
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, marginBottom: 12, letterSpacing: 1 }}>PERSONA INFO</div>
          <div style={{
            padding: '14px', borderRadius: 12, background: persona.bgColor, marginBottom: 16,
          }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{persona.icon}</div>
            <div style={{ fontWeight: 800, fontSize: 14, color: C.dark, fontFamily: 'Sora' }}>{persona.label}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{persona.description}</div>
            <div style={{ marginTop: 8, fontSize: 11, padding: '4px 8px', borderRadius: 6, background: persona.color + '20', color: persona.color, fontWeight: 600, display: 'inline-block' }}>
              {persona.access}
            </div>
          </div>

          <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, marginBottom: 8, letterSpacing: 1 }}>CURRENT SECTION</div>
          <div style={{ padding: '12px', borderRadius: 12, background: stage?.color + '15', marginBottom: 16, border: `1px solid ${stage?.color}40` }}>
            <div style={{ fontSize: 16, marginBottom: 4 }}>{stage?.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.dark }}>{stage?.label}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{stage?.screens.length} screen{stage?.screens.length !== 1 ? 's' : ''}</div>
          </div>

          <div style={{ fontSize: 10, fontWeight: 700, color: C.muted, marginBottom: 8, letterSpacing: 1 }}>ALL PERSONAS</div>
          {personas.map(p => (
            <div
              key={p.id}
              onClick={() => switchPersona(p.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                borderRadius: 10, marginBottom: 4, cursor: 'pointer',
                background: activePersona === p.id ? p.bgColor : 'transparent',
                border: activePersona === p.id ? `1px solid ${p.color}40` : '1px solid transparent',
              }}
            >
              <span style={{ fontSize: 14 }}>{p.icon}</span>
              <span style={{ fontSize: 12, fontWeight: activePersona === p.id ? 700 : 400, color: activePersona === p.id ? p.color : C.dark }}>
                {p.label}
              </span>
              {p.isMobile && <span style={{ fontSize: 10 }}>📱</span>}
            </div>
          ))}

          <div style={{ marginTop: 16, padding: '12px', borderRadius: 12, background: C.secondary, fontSize: 11, color: C.muted }}>
            💡 <strong style={{ color: C.dark }}>Tip:</strong> Student & Parent personas have a{' '}
            <strong style={{ color: C.primary }}>📱 Mobile View</strong> toggle in the header. Tap bottom nav tabs to navigate.
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 4px; }
      `}</style>
    </div>
  );
}
