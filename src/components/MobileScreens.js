import React, { useState } from 'react';

const C = {
  primary: '#84cbc5',
  primaryDark: '#5ba8a2',
  bg: '#fff',
  secondary: '#edf7f7',
  dark: '#1a2e3a',
  muted: '#6b7280',
  border: '#e5e7eb',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
};

const MobileCard = ({ children, style = {} }) => (
  <div style={{
    background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`,
    padding: '16px', marginBottom: 12, ...style,
  }}>{children}</div>
);

const MBadge = ({ children, color = C.primary }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', padding: '3px 10px',
    borderRadius: 20, fontSize: 10, fontWeight: 700,
    background: color + '22', color,
  }}>{children}</span>
);

// ── STUDENT SCREENS ────────────────────────────────────────────────────────────

export function StudentHomeScreen({ data }) {
  return (
    <div style={{ padding: '0 4px' }}>
      {/* Greeting */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.dark, fontFamily: 'Sora' }}>{data.greeting}</div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>Your learning dashboard</div>
      </div>

      {/* Today's class */}
      <MobileCard style={{ background: 'linear-gradient(135deg, #84cbc5, #4a9994)', border: 'none', color: '#fff' }}>
        <div style={{ fontSize: 10, opacity: 0.8, marginBottom: 6, fontWeight: 600 }}>NEXT CLASS TODAY</div>
        <div style={{ fontSize: 17, fontWeight: 700, fontFamily: 'Sora' }}>{data.todayClass.subject}</div>
        <div style={{ fontSize: 12, marginTop: 4, opacity: 0.9 }}>🕐 {data.todayClass.time} • {data.todayClass.room}</div>
        <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>👨‍🏫 {data.todayClass.tutor}</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <button style={{ flex: 1, padding: '8px', borderRadius: 10, background: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.4)', color: '#fff', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
            📍 Get Directions
          </button>
          <button style={{ flex: 1, padding: '8px', borderRadius: 10, background: '#fff', border: 'none', color: C.primary, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
            ✅ Mark Ready
          </button>
        </div>
      </MobileCard>

      {/* AI Insight */}
      <MobileCard style={{ background: C.secondary, border: `1px solid ${C.primary}40` }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 22 }}>🤖</span>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.primary, marginBottom: 3 }}>AI INSIGHT</div>
            <div style={{ fontSize: 12, color: C.dark }}>{data.aiInsight}</div>
          </div>
        </div>
      </MobileCard>

      {/* Quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
        {[
          { label: 'Upcoming', value: data.upcomingClasses, icon: '📅' },
          { label: 'Forum', value: data.unreadForum + ' new', icon: '💬' },
          { label: 'Progress', value: '71%', icon: '📈' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '12px 8px', borderRadius: 14, background: '#f9fafb', border: `1px solid ${C.border}`, textAlign: 'center' }}>
            <div style={{ fontSize: 18 }}>{s.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.dark, fontFamily: 'Sora', marginTop: 2 }}>{s.value}</div>
            <div style={{ fontSize: 10, color: C.muted }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <MobileCard>
        <div style={{ fontWeight: 700, fontSize: 12, color: C.dark, marginBottom: 10 }}>Quick Access</div>
        {[
          { icon: '🎥', label: 'Watch Recordings', sub: '3 new lessons' },
          { icon: '📚', label: 'Resource Library', sub: '12 worksheets' },
          { icon: '🤖', label: 'Ask AI Tutor', sub: '2 unanswered' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 2 ? `1px solid ${C.border}` : 'none' }}>
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.dark }}>{item.label}</div>
              <div style={{ fontSize: 10, color: C.muted }}>{item.sub}</div>
            </div>
            <span style={{ color: C.muted, fontSize: 14 }}>›</span>
          </div>
        ))}
      </MobileCard>
    </div>
  );
}

export function StudentScheduleScreen({ data }) {
  return (
    <div style={{ padding: '0 4px' }}>
      <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>My Schedule</div>
      {data.classes.map((cls, i) => (
        <MobileCard key={i}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 11, color: C.muted }}>{cls.date}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.dark, fontFamily: 'Sora', marginTop: 2 }}>{cls.time}</div>
            </div>
            <MBadge color={cls.type === 'online' ? C.info : C.primary}>
              {cls.type === 'online' ? '💻 Online' : '🏫 Physical'}
            </MBadge>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{cls.subject}</div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>👨‍🏫 {cls.tutor}</div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>📍 {cls.location}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            {cls.hasZoom && (
              <button style={{ flex: 1, padding: '9px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                🎥 Join Zoom
              </button>
            )}
            {!cls.hasZoom && (
              <button style={{ flex: 1, padding: '9px', borderRadius: 10, background: C.secondary, color: C.primary, border: 'none', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                📍 Directions
              </button>
            )}
            <button style={{ flex: 1, padding: '9px', borderRadius: 10, background: '#f9fafb', color: C.dark, border: `1px solid ${C.border}`, fontSize: 11, cursor: 'pointer' }}>
              🔄 Reschedule
            </button>
          </div>
        </MobileCard>
      ))}
    </div>
  );
}

export function MakeupScreen({ data }) {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ padding: '0 4px' }}>
      <MobileCard style={{ background: '#fef3c7', border: `1px solid #fde68a` }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: '#92400e' }}>MISSED SESSION</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#78350f', marginTop: 4 }}>{data.missedSession}</div>
      </MobileCard>
      <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 12, fontFamily: 'Sora' }}>
        Available Make-up Slots
      </div>
      {data.availableSlots.map((slot, i) => (
        <div key={i} onClick={() => slot.available && setSelected(i)} style={{
          padding: '14px 16px', borderRadius: 14, marginBottom: 10,
          border: `2px solid ${selected === i ? C.primary : slot.available ? C.border : '#e5e7eb'}`,
          background: !slot.available ? '#f9fafb' : selected === i ? C.secondary : '#fff',
          opacity: !slot.available ? 0.6 : 1, cursor: slot.available ? 'pointer' : 'not-allowed',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.dark }}>{slot.date}</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>🕐 {slot.time}</div>
            </div>
            <MBadge color={slot.available ? C.success : C.danger}>
              {slot.capacity}
            </MBadge>
          </div>
        </div>
      ))}
      <button disabled={selected === null} style={{
        width: '100%', padding: '14px', borderRadius: 14, background: selected !== null ? C.primary : '#e5e7eb',
        color: selected !== null ? '#fff' : C.muted, border: 'none', fontWeight: 700, fontSize: 14,
        cursor: selected !== null ? 'pointer' : 'not-allowed', fontFamily: 'Sora',
      }}>
        Confirm Make-up Class
      </button>
    </div>
  );
}

export function VideoVaultScreen({ data }) {
  return (
    <div style={{ padding: '0 4px' }}>
      <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Video Vault</div>
      {data.videos.map((v, i) => (
        <MobileCard key={i} style={{ opacity: v.locked ? 0.7 : 1 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 12, background: v.locked ? '#f3f4f6' : `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0,
            }}>
              {v.locked ? '🔒' : '▶️'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 12, color: C.dark }}>{v.title}</div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 4 }}>
                📅 {v.date} • ⏱️ {v.duration}
              </div>
              {!v.locked ? (
                <div style={{ fontSize: 10, color: C.warning, marginTop: 2 }}>⏰ Expires {v.expires}</div>
              ) : (
                <div style={{ fontSize: 10, color: C.danger, marginTop: 2 }}>🔒 {v.reason}</div>
              )}
            </div>
          </div>
          {!v.locked && (
            <button style={{ width: '100%', marginTop: 10, padding: '8px', borderRadius: 10, background: C.secondary, color: C.primary, border: `1px solid ${C.primary}40`, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
              ▶ Watch Now (Stream Only)
            </button>
          )}
        </MobileCard>
      ))}
      <MobileCard style={{ background: '#fef3c7', border: `1px solid #fde68a` }}>
        <div style={{ fontSize: 11, color: '#78350f' }}>⚠️ Videos are stream-only. No downloads allowed. Access expires 30 days post-class.</div>
      </MobileCard>
    </div>
  );
}

export function ForumScreen({ data }) {
  const [input, setInput] = useState('');
  return (
    <div style={{ padding: '0 4px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, fontFamily: 'Sora' }}>AI Socratic Tutor</div>
        <MBadge color={C.success}>H2 Chemistry</MBadge>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
        {data.messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.from === 'student' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '80%', padding: '10px 14px', borderRadius: m.from === 'student' ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
              background: m.from === 'student' ? C.primary : '#f3f4f6',
              color: m.from === 'student' ? '#fff' : C.dark, fontSize: 12,
            }}>
              {m.from === 'ai' && <div style={{ fontSize: 9, fontWeight: 700, color: C.primaryDark, marginBottom: 4 }}>🤖 AI Socratic Tutor</div>}
              {m.text}
              <div style={{ fontSize: 9, opacity: 0.7, marginTop: 4, textAlign: 'right' }}>{m.time}</div>
            </div>
          </div>
        ))}
        <div style={{ padding: '8px 14px', borderRadius: 10, background: '#f0fdf4', border: `1px solid #86efac`, fontSize: 11, color: '#166534' }}>
          💡 AI asks guiding questions (Socratic method). After 3 unresolved turns, your tutor is notified.
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask a question or upload photo..."
          style={{
            flex: 1, padding: '10px 14px', borderRadius: 12, border: `1px solid ${C.border}`,
            fontSize: 12, outline: 'none', color: C.dark,
          }}
        />
        <button style={{ padding: '10px 16px', borderRadius: 12, background: C.primary, color: '#fff', border: 'none', fontSize: 14, cursor: 'pointer' }}>
          ↑
        </button>
      </div>
    </div>
  );
}

export function ResourceLibraryScreen({ data }) {
  return (
    <div style={{ padding: '0 4px' }}>
      <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Resource Library</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
        {data.folders.map((f, i) => (
          <div key={i} style={{
            padding: '16px 14px', borderRadius: 16, background: '#f9fafb', border: `1px solid ${C.border}`,
            textAlign: 'center', cursor: 'pointer',
          }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{f.icon}</div>
            <div style={{ fontWeight: 600, fontSize: 12, color: C.dark }}>{f.name}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{f.count} files</div>
          </div>
        ))}
      </div>
      <MobileCard>
        <div style={{ fontWeight: 600, fontSize: 12, color: C.dark, marginBottom: 10 }}>Recent Downloads</div>
        {['Organic Chemistry - Mechanisms.pdf', 'Electrostatics Formula Sheet.pdf', 'Mock Paper 3 - 2025.pdf'].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 2 ? `1px solid ${C.border}` : 'none' }}>
            <span style={{ fontSize: 16 }}>📄</span>
            <span style={{ flex: 1, fontSize: 11, color: C.dark }}>{f}</span>
            <span style={{ fontSize: 14, color: C.primary }}>↓</span>
          </div>
        ))}
      </MobileCard>
    </div>
  );
}

export function AIProgressScreen({ data }) {
  const levelColors = { strong: C.success, good: C.primary, 'needs-work': C.warning };
  return (
    <div style={{ padding: '0 4px' }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%', margin: '0 auto 8px',
          background: `conic-gradient(${C.primary} ${data.overallScore * 3.6}deg, #e5e7eb 0deg)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: C.dark, fontFamily: 'Sora' }}>{data.overallScore}%</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: C.muted }}>Overall Performance</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
        {data.topics.map((t, i) => (
          <MobileCard key={i} style={{ padding: '12px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <div style={{ fontWeight: 600, fontSize: 12, color: C.dark }}>{t.name}</div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: t.change > 0 ? C.success : C.danger, fontWeight: 600 }}>
                  {t.change > 0 ? '▲' : '▼'} {Math.abs(t.change)}%
                </span>
                <MBadge color={levelColors[t.level]}>{t.score}%</MBadge>
              </div>
            </div>
            <div style={{ background: '#f3f4f6', borderRadius: 6, height: 6, overflow: 'hidden' }}>
              <div style={{ width: `${t.score}%`, height: '100%', borderRadius: 6, background: levelColors[t.level], transition: 'width 0.8s' }} />
            </div>
          </MobileCard>
        ))}
      </div>

      <MobileCard style={{ background: C.secondary, border: `1px solid ${C.primary}40` }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: C.primary, marginBottom: 6 }}>🤖 AI RECOMMENDATION</div>
        <div style={{ fontSize: 12, color: C.dark }}>{data.aiRecommendation}</div>
        <button style={{ marginTop: 10, width: '100%', padding: '8px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
          Download Targeted Worksheet
        </button>
      </MobileCard>

      <MobileCard style={{ background: '#f9fafb' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: C.dark, marginBottom: 8 }}>📸 Upload Test Paper for Analysis</div>
        <div style={{ padding: '12px', borderRadius: 10, border: `2px dashed ${C.border}`, textAlign: 'center' }}>
          <div style={{ fontSize: 24, marginBottom: 4 }}>📷</div>
          <div style={{ fontSize: 11, color: C.muted }}>Tap to upload your marked test paper</div>
          <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>AI will scan & tag weak topics automatically</div>
        </div>
      </MobileCard>
    </div>
  );
}

// ── PARENT SCREENS ─────────────────────────────────────────────────────────────

export function ParentHomeScreen({ data }) {
  const notifColors = { billing: C.warning, attendance: C.success, survey: C.info };
  const notifIcons = { billing: '💳', attendance: '✅', survey: '📊' };
  return (
    <div style={{ padding: '0 4px' }}>
      <MobileCard style={{ background: 'linear-gradient(135deg, #d4820a, #b06b08)', border: 'none', color: '#fff' }}>
        <div style={{ fontSize: 10, opacity: 0.8, fontWeight: 600, marginBottom: 6 }}>MANAGING</div>
        <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Sora' }}>👧 {data.child.name}</div>
        <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>{data.child.level} • {data.child.subjects.join(', ')}</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <div style={{ flex: 1, padding: '10px', borderRadius: 10, background: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{data.billing.outstanding}</div>
            <div style={{ fontSize: 9, opacity: 0.8 }}>Outstanding</div>
          </div>
          <div style={{ flex: 1, padding: '10px', borderRadius: 10, background: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700 }}>{data.billing.nextDue}</div>
            <div style={{ fontSize: 9, opacity: 0.8 }}>Due Date</div>
          </div>
        </div>
        <button style={{ width: '100%', marginTop: 12, padding: '10px', borderRadius: 12, background: '#fff', border: 'none', color: '#d4820a', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
          💳 Pay Now — {data.billing.outstanding}
        </button>
      </MobileCard>

      <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 10, fontFamily: 'Sora' }}>Notifications</div>
      {data.notifications.map((n, i) => (
        <MobileCard key={i} style={{ padding: '12px 14px', background: notifColors[n.type] + '10', border: `1px solid ${notifColors[n.type]}30` }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 18 }}>{notifIcons[n.type]}</span>
            <div style={{ fontSize: 12, color: C.dark }}>{n.text}</div>
          </div>
        </MobileCard>
      ))}
    </div>
  );
}

export function ParentBillingScreen({ data }) {
  const [activeTab, setActiveTab] = useState('current');
  const statusColors = { Paid: C.success, Outstanding: C.warning, Overdue: C.danger };
  return (
    <div style={{ padding: '0 4px' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {['current', 'history'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            flex: 1, padding: '9px', borderRadius: 10, border: 'none', cursor: 'pointer',
            fontWeight: 600, fontSize: 12,
            background: activeTab === tab ? C.primary : '#f3f4f6',
            color: activeTab === tab ? '#fff' : C.muted,
          }}>
            {tab === 'current' ? 'Current Invoice' : 'History'}
          </button>
        ))}
      </div>

      {activeTab === 'current' && (
        <>
          <MobileCard>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, fontFamily: 'Sora' }}>{data.currentInvoice.month}</div>
              <MBadge color={statusColors[data.currentInvoice.status]}>{data.currentInvoice.status}</MBadge>
            </div>
            {data.currentInvoice.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${C.border}`, fontSize: 12 }}>
                <span style={{ color: C.muted }}>{item.desc}</span>
                <span style={{ fontWeight: 600, color: C.dark }}>{item.amount}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', fontSize: 16, fontWeight: 700 }}>
              <span style={{ color: C.dark }}>Total Due</span>
              <span style={{ color: '#d4820a' }}>{data.currentInvoice.total}</span>
            </div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>Due by {data.currentInvoice.due}</div>
          </MobileCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {data.paymentMethods.map((m, i) => (
              <button key={i} style={{
                width: '100%', padding: '12px', borderRadius: 12, border: `1px solid ${C.border}`,
                background: i === 0 ? C.primary : '#fff',
                color: i === 0 ? '#fff' : C.dark,
                fontWeight: 700, fontSize: 13, cursor: 'pointer',
              }}>
                {m === 'PayNow' ? '⚡' : m === 'Atome' ? '🔄' : '💚'} Pay with {m}
              </button>
            ))}
          </div>
          <button style={{ width: '100%', marginTop: 10, padding: '10px', borderRadius: 12, background: C.secondary, color: C.primary, border: 'none', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
            📄 Download PDF Invoice
          </button>
        </>
      )}

      {activeTab === 'history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data.history.map((inv, i) => (
            <MobileCard key={i} style={{ padding: '12px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{inv.month}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>Paid via {inv.method}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.dark }}>{inv.amount}</div>
                  <MBadge color={statusColors[inv.status]}>{inv.status}</MBadge>
                </div>
              </div>
            </MobileCard>
          ))}
        </div>
      )}
    </div>
  );
}

export function ChildScheduleScreen({ data }) {
  const total = data.attendance;
  return (
    <div style={{ padding: '0 4px' }}>
      <MobileCard>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 12, fontFamily: 'Sora' }}>Attendance Summary</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
          {[
            { label: 'Attended', value: total.attended, color: C.success },
            { label: 'Missed', value: total.missed, color: C.danger },
            { label: 'Make-up', value: total.makeup, color: C.info },
            { label: 'Total', value: total.total, color: C.muted },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '10px 6px', borderRadius: 12, background: s.color + '15' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: s.color, fontFamily: 'Sora' }}>{s.value}</div>
              <div style={{ fontSize: 9, color: C.muted, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </MobileCard>
      <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 10, fontFamily: 'Sora' }}>Upcoming Classes</div>
      {data.upcoming.map((cls, i) => (
        <MobileCard key={i} style={{ padding: '12px 14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, color: C.muted }}>{cls.date}</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, fontFamily: 'Sora', marginTop: 2 }}>{cls.time}</div>
              <div style={{ fontSize: 12, color: C.primaryDark, marginTop: 2 }}>{cls.subject}</div>
            </div>
            <MBadge color={cls.status === 'online' ? C.info : C.primary}>
              {cls.status === 'online' ? '💻 Online' : '🏫 Physical'}
            </MBadge>
          </div>
        </MobileCard>
      ))}
    </div>
  );
}

export function ParentCommsScreen({ data }) {
  const typeColors = { info: C.info, billing: C.warning, nps: C.primary };
  const typeIcons = { info: 'ℹ️', billing: '💳', nps: '📊' };
  return (
    <div style={{ padding: '0 4px' }}>
      <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Messages</div>
      {data.messages.map((m, i) => (
        <MobileCard key={i} style={{ background: typeColors[m.type] + '08', border: `1px solid ${typeColors[m.type]}25` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span>{typeIcons[m.type]}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: C.dark }}>{m.from}</span>
            </div>
            <span style={{ fontSize: 10, color: C.muted }}>{m.time}</span>
          </div>
          <div style={{ fontSize: 12, color: C.dark }}>{m.text}</div>
          {m.type === 'nps' && (
            <button style={{ marginTop: 10, width: '100%', padding: '8px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
              Rate Your Experience →
            </button>
          )}
        </MobileCard>
      ))}

      <MobileCard style={{ background: C.secondary, border: `1px solid ${C.primary}40` }}>
        <div style={{ fontWeight: 700, fontSize: 12, color: C.dark, marginBottom: 8 }}>🎁 Your Referral Code</div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ flex: 1, padding: '10px 14px', borderRadius: 10, background: '#fff', border: `1px solid ${C.border}`, fontWeight: 800, fontSize: 16, color: C.primary, fontFamily: 'Sora', letterSpacing: 2 }}>
            {data.referralCode}
          </div>
          <button style={{ padding: '10px 16px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            Share
          </button>
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>💰 {data.referralCredit}</div>
      </MobileCard>

      <MobileCard>
        <div style={{ fontWeight: 700, fontSize: 12, color: C.dark, marginBottom: 10 }}>🚪 Withdrawal Request</div>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 10 }}>Notice period will be calculated automatically. Final invoice will be prorated.</div>
        <button style={{ width: '100%', padding: '10px', borderRadius: 10, background: '#fef2f2', border: `1px solid #fecaca`, color: C.danger, fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
          Request Withdrawal
        </button>
      </MobileCard>
    </div>
  );
}
