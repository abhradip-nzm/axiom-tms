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

const Badge = ({ children, color = C.primary }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', padding: '2px 10px',
    borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 0.3,
    background: color + '22', color,
  }}>{children}</span>
);

const Card = ({ children, style = {} }) => (
  <div style={{
    background: '#fff', borderRadius: 14, border: `1px solid ${C.border}`,
    padding: 20, ...style,
  }}>{children}</div>
);

// ── ADMIN SCREENS ─────────────────────────────────────────────────────────────

export function AdminDashboardScreen({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {data.stats.map((s, i) => (
          <Card key={i} style={{ textAlign: 'center', padding: '18px 14px' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.dark, fontFamily: 'Sora' }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{s.label}</div>
            <div style={{ fontSize: 11, color: s.up ? C.success : C.danger, marginTop: 6, fontWeight: 600 }}>
              {s.up ? '▲' : '▼'} {s.trend}
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>System Alerts</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {data.alerts.map((a, i) => {
              const colors = { warning: C.warning, info: C.info, success: C.success };
              const icons = { warning: '⚠️', info: 'ℹ️', success: '✅' };
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 14px', borderRadius: 10, fontSize: 12,
                  background: colors[a.type] + '15', borderLeft: `3px solid ${colors[a.type]}`,
                }}>
                  <span>{icons[a.type]}</span>
                  <span style={{ color: C.dark }}>{a.text}</span>
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Quick Actions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {data.actions.map((a, i) => (
              <button key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                borderRadius: 10, border: `1px solid ${C.border}`, background: '#fff',
                cursor: 'pointer', fontSize: 13, fontWeight: 500, color: C.dark,
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = C.secondary}
                onMouseLeave={e => e.currentTarget.style.background = '#fff'}
              >
                <span style={{ fontSize: 16 }}>{a.icon}</span> {a.label}
              </button>
            ))}
          </div>
        </Card>
      </div>
      {/* Mini revenue bar chart */}
      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>
          Revenue Trend (Last 6 Months)
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 80 }}>
          {[32000, 38000, 41000, 37000, 44000, 48200].map((v, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: '100%', height: `${(v / 50000) * 72}px`,
                background: i === 5 ? C.primary : C.secondary,
                borderRadius: 6, transition: 'all 0.3s',
              }} />
              <span style={{ fontSize: 10, color: C.muted }}>
                {['Nov','Dec','Jan','Feb','Mar','Apr'][i]}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function CRMInboxScreen({ data }) {
  const [selected, setSelected] = useState(0);
  const statusColors = { New: C.info, 'Follow-up': C.warning, 'Trial Booked': C.success };
  const sourceIcons = { WhatsApp: '💬', 'Web Form': '🌐', Referral: '🤝', Google: '🔍' };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 16, height: 420 }}>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '14px 16px', borderBottom: `1px solid ${C.border}`, fontWeight: 700, fontSize: 13, color: C.dark, fontFamily: 'Sora' }}>
          Leads ({data.leads.length})
        </div>
        <div style={{ overflowY: 'auto', maxHeight: 360 }}>
          {data.leads.map((lead, i) => (
            <div key={i} onClick={() => setSelected(i)} style={{
              padding: '14px 16px', cursor: 'pointer', borderBottom: `1px solid ${C.border}`,
              background: selected === i ? C.secondary : '#fff',
              borderLeft: selected === i ? `3px solid ${C.primary}` : '3px solid transparent',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ fontSize: 24 }}>{lead.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{lead.name}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{lead.subject}</div>
                  </div>
                </div>
                <Badge color={statusColors[lead.status] || C.primary}>{lead.status}</Badge>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: C.muted }}>
                <span>{sourceIcons[lead.source]} {lead.source}</span>
                <span>{lead.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 14, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>
            {data.leads[selected].avatar} {data.leads[selected].name}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
            {[
              ['Source', data.leads[selected].source],
              ['Subject', data.leads[selected].subject],
              ['Status', data.leads[selected].status],
              ['Time', data.leads[selected].time],
            ].map(([k, v], i) => (
              <div key={i} style={{ padding: '10px 14px', background: C.secondary, borderRadius: 10 }}>
                <div style={{ fontSize: 10, color: C.muted, marginBottom: 2 }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {data.actions.map((a, i) => (
              <button key={i} style={{
                flex: a.primary ? 2 : 1, padding: '10px', borderRadius: 10, fontSize: 12,
                fontWeight: 600, cursor: 'pointer', border: 'none',
                background: a.primary ? C.primary : C.secondary,
                color: a.primary ? '#fff' : C.dark,
              }}>{a.icon} {a.label}</button>
            ))}
          </div>
        </Card>
        <Card style={{ padding: '14px 16px' }}>
          <div style={{ fontWeight: 700, fontSize: 12, color: C.dark, marginBottom: 10 }}>WhatsApp FAQ Bot Preview</div>
          <div style={{ padding: '10px 14px', background: '#f0fdf4', borderRadius: 10, fontSize: 12, color: '#166534' }}>
            🤖 <strong>Axiom Bot:</strong> Welcome! I can help with subjects & fees, tutor profiles, and curriculum. What would you like to know?
          </div>
        </Card>
      </div>
    </div>
  );
}

export function TrialBookingScreen({ data }) {
  const [selected, setSelected] = useState(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {[
          { label: 'Smart Booking Engine', desc: 'Profit-optimal slot selection', icon: '🎯', active: true },
          { label: '1-Trial Enforcement', desc: 'Auto-blocks repeat trial attempts', icon: '🛡️', active: false },
          { label: 'Auto Reminders', desc: '24h + 2h before trial', icon: '🔔', active: false },
        ].map((f, i) => (
          <div key={i} style={{
            padding: '14px 16px', borderRadius: 12, background: f.active ? C.secondary : '#f9fafb',
            border: `1px solid ${f.active ? C.primary : C.border}`,
          }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>{f.icon}</div>
            <div style={{ fontWeight: 600, fontSize: 12, color: C.dark }}>{f.label}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{f.desc}</div>
          </div>
        ))}
      </div>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Available Slots — H2 Chemistry (Trial)</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data.slots.map((slot, i) => (
            <div key={i} onClick={() => setSelected(i)} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 18px', borderRadius: 12, cursor: 'pointer',
              border: `2px solid ${selected === i ? C.primary : C.border}`,
              background: selected === i ? C.secondary : '#fff',
            }}>
              <div style={{ display: 'flex', gap: 20 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{slot.time}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{slot.tutor}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.muted }}>Capacity</div>
                  <div style={{ fontWeight: 600, fontSize: 12, color: C.dark }}>{slot.capacity}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                {slot.recommended && <Badge color={C.success}>⭐ Recommended</Badge>}
                <Badge color={slot.profit === 'High' ? C.success : C.warning}>
                  {slot.profit} Profit
                </Badge>
              </div>
            </div>
          ))}
        </div>
        <button style={{
          width: '100%', marginTop: 16, padding: '14px', borderRadius: 12,
          background: C.primary, color: '#fff', border: 'none', fontWeight: 700,
          fontSize: 14, cursor: 'pointer', fontFamily: 'Sora',
        }}>
          Confirm Trial Booking →
        </button>
      </Card>
    </div>
  );
}

export function EnrollmentScreen({ data }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16 }}>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>Digital Enrollment Form</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {data.fields.map((f, i) => (
            <div key={i}>
              {f.type === 'checkbox' ? (
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13, color: C.dark }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: 5, background: f.value ? C.primary : '#fff',
                    border: `2px solid ${f.value ? C.primary : C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{f.value && <span style={{ color: '#fff', fontSize: 10 }}>✓</span>}</div>
                  {f.label}
                </label>
              ) : (
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{f.label}</div>
                  <div style={{
                    padding: '9px 12px', borderRadius: 8, border: `1px solid ${C.border}`,
                    fontSize: 13, color: C.dark, background: C.secondary,
                  }}>{f.value}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Auto-Generated Invoice</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {data.invoice.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
                <span style={{ color: C.muted }}>{item.desc}</span>
                <span style={{ fontWeight: 600, color: C.dark }}>{item.amount}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, padding: '10px 0', fontWeight: 700, color: C.dark }}>
              <span>Total</span><span style={{ color: C.primary }}>{data.invoice.total}</span>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>Payment Method</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {data.invoice.methods.map((m, i) => (
                <button key={i} style={{
                  flex: 1, padding: '8px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                  background: i === 0 ? C.primary : C.secondary,
                  color: i === 0 ? '#fff' : C.dark,
                  border: 'none', cursor: 'pointer',
                }}>{m}</button>
              ))}
            </div>
          </div>
        </Card>
        <Card style={{ background: '#f0fdf4', border: `1px solid #86efac` }}>
          <div style={{ fontSize: 12, color: '#166534' }}>
            ✅ <strong>PDPA Compliant:</strong> Data stored in AWS ap-southeast-1 (Singapore). Consent recorded with timestamp. Audit log created.
          </div>
        </Card>
      </div>
    </div>
  );
}

export function SchedulingScreen({ data }) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const colors = ['#84cbc5', '#5ba8a2', '#4a9994', '#3d8880', '#2e7068', '#1a5c54'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, color: C.muted }}>Week of 5 May 2026</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ padding: '8px 16px', borderRadius: 8, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', fontSize: 12 }}>◀ Prev</button>
          <button style={{ padding: '8px 16px', borderRadius: 8, background: C.primary, color: '#fff', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Export PDF</button>
          <button style={{ padding: '8px 16px', borderRadius: 8, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', fontSize: 12 }}>Next ▶</button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 10 }}>
        {days.map((day, di) => (
          <div key={day}>
            <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 12, color: C.primary, marginBottom: 8, fontFamily: 'Sora' }}>{day}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {data.events.filter(e => e.day === day).map((ev, ei) => (
                <div key={ei} style={{
                  padding: '10px 12px', borderRadius: 10,
                  background: colors[di] + '22', borderLeft: `3px solid ${colors[di]}`,
                }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: colors[di] }}>{ev.time}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: C.dark, marginTop: 2 }}>{ev.subject}</div>
                  <div style={{ fontSize: 10, color: C.muted }}>{ev.tutor}</div>
                  <div style={{ fontSize: 10, color: C.muted }}>👥 {ev.students} • {ev.room}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BillingScreen({ data }) {
  const statusColors = { Paid: C.success, Pending: C.warning, Overdue: C.danger };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {data.metrics.map((m, i) => (
          <Card key={i} style={{ padding: '16px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: m.color, fontFamily: 'Sora' }}>{m.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>{m.label}</div>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Recent Invoices</div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {['Student', 'Amount', 'Status', 'Method', 'Action'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: C.muted, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.recentInvoices.map((inv, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                <td style={{ padding: '12px', fontSize: 13, color: C.dark, fontWeight: 500 }}>{inv.student}</td>
                <td style={{ padding: '12px', fontSize: 13, color: C.dark }}>{inv.amount}</td>
                <td style={{ padding: '12px' }}><Badge color={statusColors[inv.status]}>{inv.status}</Badge></td>
                <td style={{ padding: '12px', fontSize: 12, color: C.muted }}>{inv.method}</td>
                <td style={{ padding: '12px' }}>
                  <button style={{ fontSize: 11, padding: '4px 12px', borderRadius: 6, border: `1px solid ${C.border}`, cursor: 'pointer', background: '#fff' }}>
                    View PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function CampaignScreen({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16 }}>
        <Card style={{ textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>NPS Score</div>
          <div style={{
            fontSize: 52, fontWeight: 800, color: C.primary, fontFamily: 'Sora',
            lineHeight: 1,
          }}>{data.npsScore}</div>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>/10 avg</div>
          <div style={{ marginTop: 16, padding: '10px', borderRadius: 10, background: C.secondary, fontSize: 12, color: C.primaryDark }}>
            🌟 9+ Responders → Auto Google Review prompt
          </div>
        </Card>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Active Campaigns</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {data.campaigns.map((c, i) => (
              <div key={i} style={{ padding: '12px 14px', borderRadius: 10, background: c.status === 'Active' ? C.secondary : '#f9fafb', border: `1px solid ${C.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 12, color: C.dark }}>{c.name}</span>
                  <Badge color={c.status === 'Active' ? C.success : C.muted}>{c.status}</Badge>
                </div>
                <div style={{ display: 'flex', gap: 16, fontSize: 11, color: C.muted }}>
                  <span>📤 Sent: {c.sent}</span>
                  <span>👁️ Opened: {c.opened}</span>
                  {c.converted && <span>✅ Converted: {c.converted}</span>}
                  {c.referrals && <span>🤝 Referrals: {c.referrals}</span>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Referral Programme</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          {[
            { label: 'Total Referrals', value: data.referralStats.totalReferrals, icon: '🤝' },
            { label: 'Credits Issued', value: data.referralStats.creditsIssued, icon: '💰' },
            { label: 'New Enrollments', value: data.referralStats.newEnrollments, icon: '🎓' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '14px', borderRadius: 10, background: C.secondary, textAlign: 'center' }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.dark, fontFamily: 'Sora' }}>{s.value}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function OffboardingScreen({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 20, fontFamily: 'Sora' }}>
          Withdrawal Workflow — James Lim
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 20, top: 0, bottom: 0, width: 2,
            background: C.border, zIndex: 0,
          }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'relative', zIndex: 1 }}>
            {data.workflow.map((step, i) => {
              const colors = { done: C.success, active: C.primary, pending: C.border };
              const color = colors[step.status];
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%', background: step.status === 'pending' ? '#fff' : color,
                    border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, flexShrink: 0,
                  }}>{step.status === 'done' ? '✓' : step.icon}</div>
                  <div style={{ flex: 1, padding: '10px 14px', borderRadius: 10, background: step.status === 'active' ? C.secondary : '#f9fafb', border: `1px solid ${step.status === 'active' ? C.primary : C.border}` }}>
                    <div style={{ fontSize: 13, fontWeight: step.status === 'active' ? 700 : 400, color: step.status === 'pending' ? C.muted : C.dark }}>
                      {step.step}
                    </div>
                  </div>
                  <Badge color={color}>
                    {step.status === 'done' ? 'Done' : step.status === 'active' ? 'In Progress' : 'Pending'}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ── TUTOR SCREENS ──────────────────────────────────────────────────────────────

export function TutorDashboardScreen({ data }) {
  const { today } = data;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Today's Classes</div>
          {today.classes.map((cls, i) => (
            <div key={i} style={{ padding: '14px', borderRadius: 12, background: C.secondary, marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.dark }}>{cls.time}</div>
                  <div style={{ fontSize: 13, color: C.primaryDark, marginTop: 2 }}>{cls.subject}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
                    {cls.room} • {cls.students} students
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Badge color={cls.type === 'Online' ? C.info : C.primary}>{cls.type}</Badge>
                  <button style={{ padding: '6px 12px', borderRadius: 8, background: C.primary, color: '#fff', border: 'none', fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>
                    {cls.type === 'Online' ? '🎥 Launch Zoom' : '✅ Take Attendance'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 12, fontFamily: 'Sora' }}>Notifications</div>
          {today.notifications.map((n, i) => (
            <div key={i} style={{ padding: '10px 12px', borderRadius: 10, marginBottom: 8, background: n.type === 'success' ? '#f0fdf4' : n.type === 'info' ? '#eff6ff' : '#fef9c3', fontSize: 12, color: C.dark }}>
              {n.type === 'success' ? '✅' : n.type === 'info' ? 'ℹ️' : '⚠️'} {n.text}
            </div>
          ))}
        </Card>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Live Payslip — Apr</div>
          {[
            ['Base Pay', today.payslip.base],
            ['Revenue Share', today.payslip.revShare],
            ['Trial Bonus', today.payslip.trialBonus],
          ].map(([k, v], i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${C.border}`, fontSize: 13 }}>
              <span style={{ color: C.muted }}>{k}</span>
              <span style={{ fontWeight: 600, color: C.dark }}>{v}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', fontSize: 16, fontWeight: 700 }}>
            <span style={{ color: C.dark }}>Total</span>
            <span style={{ color: C.primary }}>{today.payslip.total}</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function AttendanceScreen({ data }) {
  const [students, setStudents] = useState(data.students.map(s => ({ ...s })));
  const statusConfig = {
    present: { color: C.success, label: 'Present', icon: '✅' },
    absent: { color: C.danger, label: 'Absent', icon: '❌' },
    makeup: { color: C.info, label: 'Make-up', icon: '🔄' },
    online: { color: C.warning, label: 'Online', icon: '💻' },
  };
  const cycle = { present: 'absent', absent: 'present', makeup: 'present', online: 'present' };

  const toggle = (i) => {
    const next = [...students];
    next[i] = { ...next[i], status: cycle[next[i].status] };
    setStudents(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card style={{ padding: '14px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.dark, fontFamily: 'Sora' }}>{data.session.subject}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{data.session.date} • {data.session.time} • {data.session.room}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge color={C.success}>{students.filter(s => s.status === 'present').length} Present</Badge>
            <Badge color={C.danger}>{students.filter(s => s.status === 'absent').length} Absent</Badge>
          </div>
        </div>
      </Card>
      <Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {students.map((s, i) => {
            const cfg = statusConfig[s.status];
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 16px', borderRadius: 12, background: '#f9fafb',
                border: `1px solid ${C.border}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: C.secondary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: C.primary }}>
                    {s.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{s.id}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {s.hasNote && <Badge color={C.warning}>Note</Badge>}
                  <button onClick={() => toggle(i)} style={{
                    padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                    background: cfg.color + '20', color: cfg.color, border: `1px solid ${cfg.color}`,
                    cursor: 'pointer',
                  }}>
                    {cfg.icon} {cfg.label}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <button style={{
          width: '100%', marginTop: 16, padding: 12, borderRadius: 12,
          background: C.primary, color: '#fff', border: 'none', fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'Sora',
        }}>
          Submit Attendance
        </button>
      </Card>
    </div>
  );
}

export function ResourceVaultScreen({ data }) {
  const typeColors = { worksheet: C.primary, recording: '#8b5cf6', reference: C.warning, paper: C.info };
  const typeIcons = { worksheet: '📄', recording: '🎥', reference: '🔬', paper: '📋' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, fontFamily: 'Sora' }}>Uploaded Files</div>
          <button style={{ padding: '8px 16px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            + Upload New
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data.files.map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '12px 14px', borderRadius: 12, background: '#f9fafb', border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 24, marginRight: 14 }}>{typeIcons[f.type]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 12, color: C.dark }}>{f.name}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{f.size} • {f.date} • {f.class}</div>
              </div>
              <Badge color={typeColors[f.type]}>{f.type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function CurriculumScreen({ data }) {
  const statusConfig = {
    completed: { color: C.success, label: 'Completed', icon: '✅' },
    current: { color: C.primary, label: 'Current Week', icon: '📌' },
    upcoming: { color: C.muted, label: 'Upcoming', icon: '⏳' },
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {data.weeks.map((w, i) => {
        const cfg = statusConfig[w.status];
        return (
          <Card key={i} style={{
            border: `2px solid ${w.status === 'current' ? C.primary : C.border}`,
            background: w.status === 'current' ? C.secondary : '#fff',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 20 }}>{cfg.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, fontFamily: 'Sora' }}>{w.week}: {w.topic}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{w.resources > 0 ? `${w.resources} resources uploaded` : 'No resources yet'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Badge color={cfg.color}>{cfg.label}</Badge>
                {w.status !== 'upcoming' && (
                  <button style={{ padding: '4px 12px', borderRadius: 8, background: C.secondary, border: `1px solid ${C.border}`, fontSize: 11, cursor: 'pointer' }}>
                    Edit
                  </button>
                )}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export function LeaveScreen({ data }) {
  const { leaveRequest } = data;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>Leave Request Submitted</div>
        <div style={{ padding: '14px', borderRadius: 12, background: '#fef9c3', border: `1px solid #fde047`, marginBottom: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 13, color: '#713f12' }}>📅 {leaveRequest.date}</div>
          <div style={{ marginTop: 8 }}>
            {leaveRequest.classes.map((c, i) => (
              <div key={i} style={{ fontSize: 12, color: '#92400e', marginTop: 4 }}>• {c}</div>
            ))}
          </div>
        </div>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 12 }}>Auto-Matched Relief Tutors</div>
        {leaveRequest.reliefOptions.map((r, i) => (
          <div key={i} style={{ padding: '14px', borderRadius: 12, border: `1px solid ${C.border}`, marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{r.name}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{r.qualification} • ⭐ {r.rating}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Badge color={C.success}>{r.availability}</Badge>
              <button style={{ padding: '6px 14px', borderRadius: 8, background: C.primary, color: '#fff', border: 'none', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                Assign
              </button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ── ADMIN MANAGEMENT SCREENS ──────────────────────────────────────────────────

export function StudentsListScreen({ data }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selected, setSelected] = useState(null);
  const statusColors = { Active: C.success, Trial: C.info, Inactive: C.muted };

  const filtered = data.students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || s.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search by name or ID..."
          style={{ flex: 1, padding: '9px 14px', borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 13, outline: 'none' }}
        />
        {['All', 'Active', 'Trial', 'Inactive'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{
            padding: '8px 14px', borderRadius: 8, border: `1px solid ${filterStatus === s ? C.primary : C.border}`,
            background: filterStatus === s ? C.secondary : '#fff', color: filterStatus === s ? C.primary : C.muted,
            fontWeight: filterStatus === s ? 700 : 400, fontSize: 12, cursor: 'pointer',
          }}>{s}</button>
        ))}
        <button style={{ padding: '9px 18px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          + Add Student
        </button>
      </div>

      {/* Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
        {[
          { label: 'Total Students', value: data.students.length, color: C.dark },
          { label: 'Active', value: data.students.filter(s => s.status === 'Active').length, color: C.success },
          { label: 'Trial', value: data.students.filter(s => s.status === 'Trial').length, color: C.info },
          { label: 'Outstanding', value: data.students.filter(s => s.outstanding !== 'S$0').length, color: C.danger },
        ].map((stat, i) => (
          <Card key={i} style={{ padding: '12px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: stat.color, fontFamily: 'Sora' }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Table */}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${C.border}`, background: '#f9fafb' }}>
              {['ID', 'Student Name', 'Level', 'Subject(s)', 'Attendance', 'Outstanding', 'Parent', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, color: C.muted, fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={i} onClick={() => setSelected(selected === i ? null : i)} style={{
                borderBottom: `1px solid ${C.border}`, cursor: 'pointer',
                background: selected === i ? C.secondary : i % 2 === 0 ? '#fff' : '#fafafa',
              }}>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.muted, fontFamily: 'monospace' }}>{s.id}</td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>Since {s.joinDate}</div>
                </td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.dark }}>{s.level}</td>
                <td style={{ padding: '12px 14px' }}>
                  {s.subjects.map((sub, j) => (
                    <Badge key={j} color={C.primary} style={{ marginRight: 4 }}>{sub}</Badge>
                  ))}
                </td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.dark, fontWeight: 500 }}>{s.attendance}</td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ fontWeight: 600, color: s.outstanding === 'S$0' ? C.success : C.danger }}>{s.outstanding}</span>
                </td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.muted }}>{s.parent}</td>
                <td style={{ padding: '12px 14px' }}><Badge color={statusColors[s.status] || C.muted}>{s.status}</Badge></td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer' }}>View</button>
                    <button style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer' }}>Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: '30px', textAlign: 'center', color: C.muted, fontSize: 13 }}>No students match your search.</div>
        )}
      </Card>
    </div>
  );
}

export function StudentFormScreen({ data }) {
  const [activeSection, setActiveSection] = useState('personal');
  const sections = [
    { key: 'personal', label: '👤 Personal', icon: '👤' },
    { key: 'academic', label: '📚 Academic', icon: '📚' },
    { key: 'contact', label: '📞 Contact', icon: '📞' },
    { key: 'billing', label: '💳 Billing', icon: '💳' },
  ];

  const inputStyle = {
    width: '100%', padding: '9px 12px', borderRadius: 8, border: `1px solid ${C.border}`,
    fontSize: 13, outline: 'none', color: C.dark, background: '#fff',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Section tabs */}
      <div style={{ display: 'flex', gap: 6 }}>
        {sections.map(s => (
          <button key={s.key} onClick={() => setActiveSection(s.key)} style={{
            flex: 1, padding: '10px 8px', borderRadius: 10, border: `1px solid ${activeSection === s.key ? C.primary : C.border}`,
            background: activeSection === s.key ? C.secondary : '#fff',
            color: activeSection === s.key ? C.primary : C.muted,
            fontWeight: activeSection === s.key ? 700 : 400, fontSize: 12, cursor: 'pointer',
          }}>{s.label}</button>
        ))}
      </div>

      <Card>
        <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>
          {sections.find(s => s.key === activeSection)?.label} Information
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {data.fields[activeSection].map((f, i) => (
            <div key={i} style={{ gridColumn: f.type === 'checkbox' || f.type === 'multiselect' ? '1 / -1' : 'auto' }}>
              {f.type === 'checkbox' ? (
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '10px 14px', background: '#f9fafb', borderRadius: 10 }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: 5, background: C.secondary,
                    border: `2px solid ${C.primary}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span style={{ color: C.primary, fontSize: 12 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 13, color: C.dark, fontWeight: 500 }}>{f.label}</span>
                  {f.required && <span style={{ fontSize: 10, color: C.danger }}>*</span>}
                </label>
              ) : f.type === 'select' ? (
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>
                    {f.label} {f.required && <span style={{ color: C.danger }}>*</span>}
                  </div>
                  <select style={{ ...inputStyle, appearance: 'none', backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'%3E%3Cpath fill=\'%236b7280\' d=\'M6 8L1 3h10z\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}>
                    <option value="">Select {f.label}...</option>
                    {(f.options || []).map((opt, j) => <option key={j}>{opt}</option>)}
                  </select>
                </div>
              ) : f.type === 'multiselect' ? (
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>
                    {f.label} {f.required && <span style={{ color: C.danger }}>*</span>}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {(f.options || []).map((opt, j) => (
                      <label key={j} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 20, border: `1px solid ${C.border}`, cursor: 'pointer', fontSize: 12 }}>
                        <input type="checkbox" style={{ accentColor: C.primary }} /> {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>
                    {f.label} {f.required && <span style={{ color: C.danger }}>*</span>}
                  </div>
                  <input type={f.type} placeholder={f.placeholder} style={inputStyle} />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button style={{ padding: '10px 24px', borderRadius: 10, border: `1px solid ${C.border}`, background: '#fff', fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        {activeSection !== 'billing' ? (
          <button onClick={() => {
            const order = ['personal', 'academic', 'contact', 'billing'];
            const next = order[order.indexOf(activeSection) + 1];
            if (next) setActiveSection(next);
          }} style={{ padding: '10px 24px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Next →
          </button>
        ) : (
          <button style={{ padding: '10px 24px', borderRadius: 10, background: C.success, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            ✅ Enroll Student
          </button>
        )}
      </div>
    </div>
  );
}

export function ParentsListScreen({ data }) {
  const [search, setSearch] = useState('');
  const statusColors = { 'Good Standing': C.success, Overdue: C.danger, Trial: C.info };

  const filtered = data.parents.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.children.join(' ').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search by parent name or child..."
          style={{ flex: 1, padding: '9px 14px', borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 13, outline: 'none' }}
        />
        <button style={{ padding: '9px 18px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          + Add Parent
        </button>
        <button style={{ padding: '9px 18px', borderRadius: 10, border: `1px solid ${C.border}`, background: '#fff', fontSize: 13, cursor: 'pointer' }}>
          📤 Export
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        {[
          { label: 'Total Parents', value: data.parents.length, color: C.dark },
          { label: 'Good Standing', value: data.parents.filter(p => p.status === 'Good Standing').length, color: C.success },
          { label: 'Overdue Payments', value: data.parents.filter(p => p.status === 'Overdue').length, color: C.danger },
        ].map((stat, i) => (
          <Card key={i} style={{ padding: '12px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: stat.color, fontFamily: 'Sora' }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{stat.label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map((p, i) => (
          <Card key={i} style={{ padding: '16px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: C.secondary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                  👨‍👩‍👧
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.dark }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: C.primaryDark, marginTop: 2 }}>
                    {p.children.join(' • ')}
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>
                    📱 {p.mobile} &nbsp;•&nbsp; ✉️ {p.email}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                <Badge color={statusColors[p.status] || C.muted}>{p.status}</Badge>
                {p.outstanding !== 'S$0' && (
                  <span style={{ fontSize: 12, fontWeight: 700, color: C.danger }}>⚠️ {p.outstanding} due</span>
                )}
                <span style={{ fontSize: 11, color: C.muted }}>Last contact: {p.lastContact}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
              <button style={{ flex: 1, padding: '7px', borderRadius: 8, background: '#f0fdf4', color: C.success, border: `1px solid ${C.success}30`, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>💬 WhatsApp</button>
              <button style={{ flex: 1, padding: '7px', borderRadius: 8, background: C.secondary, color: C.primary, border: `1px solid ${C.primary}30`, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>✉️ Email</button>
              <button style={{ flex: 1, padding: '7px', borderRadius: 8, background: '#fff', border: `1px solid ${C.border}`, fontSize: 12, cursor: 'pointer' }}>View Profile</button>
              {p.outstanding !== 'S$0' && (
                <button style={{ flex: 1, padding: '7px', borderRadius: 8, background: '#fef2f2', color: C.danger, border: `1px solid ${C.danger}30`, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>💳 Request Payment</button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function TutorsListScreen({ data }) {
  const [selected, setSelected] = useState(null);
  const statusColors = { Active: C.success, Relief: C.info, Inactive: C.muted };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button style={{ padding: '9px 18px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          + Add Tutor
        </button>
        <button style={{ padding: '9px 16px', borderRadius: 10, border: `1px solid ${C.border}`, background: '#fff', fontSize: 13, cursor: 'pointer' }}>
          📤 Export
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {[
          { label: 'Active Tutors', value: data.tutors.filter(t => t.status === 'Active').length, icon: '👩‍🏫', color: C.success },
          { label: 'Total Students', value: data.tutors.reduce((sum, t) => sum + t.students, 0), icon: '🎓', color: C.primary },
          { label: 'Total Classes / Week', value: data.tutors.reduce((sum, t) => sum + t.classes, 0), icon: '📅', color: C.info },
        ].map((stat, i) => (
          <Card key={i} style={{ textAlign: 'center', padding: '16px' }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{stat.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: stat.color, fontFamily: 'Sora' }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{stat.label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.tutors.map((t, i) => (
          <Card key={i} style={{ cursor: 'pointer', border: selected === i ? `2px solid ${C.primary}` : `1px solid ${C.border}` }}
            onClick={() => setSelected(selected === i ? null : i)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: C.secondary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
                  👩‍🏫
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.dark }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{t.qualifications}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>
                    {t.subjects.map((s, j) => <Badge key={j} color={C.primaryDark}>{s}</Badge>)}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                <Badge color={statusColors[t.status]}>{t.status}</Badge>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.dark }}>⭐ {t.rating}</div>
                <div style={{ fontSize: 11, color: C.muted }}>Since {t.since}</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
              {[
                { label: 'Classes/Week', value: t.classes },
                { label: 'Students', value: t.students },
                { label: 'Pay Type', value: t.payType },
                { label: 'Est. Monthly', value: t.monthlyEst },
              ].map((s, j) => (
                <div key={j} style={{ textAlign: 'center', padding: '8px', background: '#f9fafb', borderRadius: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.dark }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>{s.label}</div>
                </div>
              ))}
            </div>
            {selected === i && (
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button style={{ flex: 1, padding: '8px', borderRadius: 8, background: C.secondary, color: C.primary, border: 'none', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>📅 View Schedule</button>
                <button style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#fff', border: `1px solid ${C.border}`, fontSize: 12, cursor: 'pointer' }}>✏️ Edit Profile</button>
                <button style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#fff', border: `1px solid ${C.border}`, fontSize: 12, cursor: 'pointer' }}>💰 View Payroll</button>
                <button style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#fff', border: `1px solid ${C.border}`, fontSize: 12, cursor: 'pointer' }}>💬 Message</button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

export function TutorPayrollScreen({ data }) {
  const statusColors = { 'Pending Approval': C.warning, Approved: C.success };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, fontFamily: 'Sora' }}>Payroll — {data.month}</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ padding: '8px 16px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            ✅ Approve All Pending
          </button>
          <button style={{ padding: '8px 16px', borderRadius: 10, border: `1px solid ${C.border}`, background: '#fff', fontSize: 12, cursor: 'pointer' }}>
            📤 Export CSV
          </button>
        </div>
      </div>

      {/* Totals */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
        {[
          { label: 'Base Pay', value: data.totals.base, color: C.dark },
          { label: 'Rev Share', value: data.totals.revShare, color: C.success },
          { label: 'Bonuses', value: data.totals.bonus, color: C.info },
          { label: 'Deductions', value: data.totals.deductions, color: C.danger },
          { label: 'Grand Total', value: data.totals.grand, color: C.primary },
        ].map((s, i) => (
          <Card key={i} style={{ textAlign: 'center', padding: '12px' }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: s.color, fontFamily: 'Sora' }}>{s.value}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: `2px solid ${C.border}` }}>
              {['Tutor', 'Base Pay', 'Rev Share', 'Trial Bonus', 'Deductions', 'Total', 'Status', 'Action'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, color: C.muted, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.payroll.map((p, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                <td style={{ padding: '12px 14px', fontWeight: 600, fontSize: 13, color: C.dark }}>{p.name}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.dark }}>{p.base}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.success }}>{p.revShare}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.info }}>{p.trialBonus}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: p.deductions === 'S$0' ? C.muted : C.danger }}>{p.deductions}</td>
                <td style={{ padding: '12px 14px', fontWeight: 700, fontSize: 14, color: C.dark }}>{p.total}</td>
                <td style={{ padding: '12px 14px' }}><Badge color={statusColors[p.status] || C.muted}>{p.status}</Badge></td>
                <td style={{ padding: '12px 14px' }}>
                  {p.status === 'Pending Approval' ? (
                    <button style={{ padding: '4px 12px', borderRadius: 6, background: C.success, color: '#fff', border: 'none', fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>Approve</button>
                  ) : (
                    <button style={{ padding: '4px 12px', borderRadius: 6, border: `1px solid ${C.border}`, background: '#fff', fontSize: 11, cursor: 'pointer' }}>Payslip</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function RoutinesScreen({ data }) {
  const [showForm, setShowForm] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, color: C.muted }}>
          {data.routines.filter(r => r.active).length} active routines · {data.routines.filter(r => !r.active).length} inactive
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: '9px 18px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none',
          fontSize: 13, fontWeight: 700, cursor: 'pointer',
        }}>
          {showForm ? '✕ Cancel' : '+ New Routine'}
        </button>
      </div>

      {showForm && (
        <Card style={{ background: C.secondary, border: `1px solid ${C.primary}40` }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>Create New Routine</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: 'Class Name', type: 'text', placeholder: 'e.g. JC2 H2 Chemistry' },
              { label: 'Tutor', type: 'select' },
              { label: 'Time', type: 'text', placeholder: 'e.g. 3:00 PM – 5:00 PM' },
              { label: 'Room', type: 'text', placeholder: 'e.g. A1' },
            ].map((f, i) => (
              <div key={i}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{f.label}</div>
                <input placeholder={f.placeholder || ''} style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>Days of Week</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                <label key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                  <input type="checkbox" style={{ accentColor: C.primary }} />
                  <span style={{ fontSize: 11, color: C.dark }}>{day}</span>
                </label>
              ))}
            </div>
          </div>
          <button style={{ marginTop: 14, padding: '10px 24px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Save Routine
          </button>
        </Card>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {data.routines.map((r, i) => (
          <Card key={i} style={{ opacity: r.active ? 1 : 0.65 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: r.active ? C.secondary : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                  🔁
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.dark }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                    {r.days.join(', ')} &nbsp;•&nbsp; {r.time}
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
                    👩‍🏫 {r.tutor} &nbsp;•&nbsp; 🚪 {r.room} &nbsp;•&nbsp; 👥 {r.students} students
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Badge color={r.active ? C.success : C.muted}>{r.active ? 'Active' : 'Inactive'}</Badge>
                <span style={{ fontSize: 11, color: C.muted }}>{r.frequency}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
              <button style={{ padding: '6px 14px', borderRadius: 8, background: C.secondary, color: C.primary, border: 'none', fontSize: 12, cursor: 'pointer' }}>✏️ Edit</button>
              <button style={{ padding: '6px 14px', borderRadius: 8, border: `1px solid ${C.border}`, background: '#fff', fontSize: 12, cursor: 'pointer' }}>📅 View in Calendar</button>
              <button style={{ padding: '6px 14px', borderRadius: 8, border: `1px solid ${C.border}`, background: '#fff', fontSize: 12, cursor: 'pointer' }}>
                {r.active ? '⏸️ Pause' : '▶️ Activate'}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function MaterialsScreen({ data }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const typeColors = { worksheet: C.primary, recording: '#8b5cf6', reference: C.warning, paper: C.info };
  const typeIcons = { worksheet: '📄', recording: '🎥', reference: '🔬', paper: '📋' };

  const filteredFiles = activeCategory === 'All'
    ? data.recentFiles
    : data.recentFiles.filter(f => {
        const catMap = { Worksheets: 'worksheet', 'Lesson Recordings': 'recording', 'Formula Sheets': 'reference', 'Past Year Papers': 'paper', 'Mock Papers': 'paper' };
        return f.type === catMap[activeCategory];
      });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Category grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 10 }}>
        {data.categories.map((cat, i) => (
          <div key={i} onClick={() => setActiveCategory(activeCategory === cat.name ? 'All' : cat.name)} style={{
            padding: '14px 10px', borderRadius: 14, background: activeCategory === cat.name ? C.secondary : '#f9fafb',
            border: `1px solid ${activeCategory === cat.name ? C.primary : C.border}`,
            textAlign: 'center', cursor: 'pointer',
          }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{cat.icon}</div>
            <div style={{ fontWeight: 600, fontSize: 11, color: C.dark }}>{cat.name}</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{cat.count} files</div>
            <div style={{ fontSize: 10, color: C.muted }}>{cat.size}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10 }}>
        <input placeholder="🔍 Search files..." style={{ flex: 1, padding: '9px 14px', borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 13, outline: 'none' }} />
        <button style={{ padding: '9px 18px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          ⬆️ Upload File
        </button>
      </div>

      {/* File list */}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.border}`, fontWeight: 700, fontSize: 13, color: C.dark, fontFamily: 'Sora' }}>
          {activeCategory === 'All' ? 'Recent Files' : activeCategory} ({filteredFiles.length})
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: `1px solid ${C.border}` }}>
              {['File Name', 'Subject', 'Tutor', 'Uploaded', 'Size', 'Downloads', 'Actions'].map(h => (
                <th key={h} style={{ padding: '9px 14px', textAlign: 'left', fontSize: 11, color: C.muted, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredFiles.map((f, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 18 }}>{typeIcons[f.type] || '📄'}</span>
                    <span style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{f.name}</span>
                  </div>
                </td>
                <td style={{ padding: '12px 14px' }}><Badge color={C.primary}>{f.subject}</Badge></td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.muted }}>{f.tutor}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.muted }}>{f.date}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.muted }}>{f.size}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.dark }}>↓ {f.downloads}</td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer' }}>Preview</button>
                    <button style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer' }}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function ReportsAttendanceScreen({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, fontFamily: 'Sora' }}>Attendance Report — {data.month}</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <select style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13, cursor: 'pointer', outline: 'none' }}>
            <option>April 2026</option><option>March 2026</option><option>February 2026</option>
          </select>
          <button style={{ padding: '8px 16px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>📤 Export PDF</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {[
          { label: 'Total Sessions', value: data.summary.totalClasses, icon: '📅', color: C.dark },
          { label: 'Avg Attendance', value: data.summary.avgAttendance, icon: '📊', color: C.success },
          { label: 'No-Shows', value: data.summary.noShows, icon: '❌', color: C.danger },
          { label: 'Make-ups Done', value: data.summary.makeups, icon: '🔄', color: C.info },
        ].map((s, i) => (
          <Card key={i} style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.color, fontFamily: 'Sora' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: `2px solid ${C.border}` }}>
              {['Class', 'Tutor', 'Sessions', 'Expected', 'Attended', 'Absent', 'Make-up', 'Rate'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, color: C.muted, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.byClass.map((cls, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}`, background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '12px 14px', fontWeight: 600, fontSize: 13, color: C.dark }}>{cls.class}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.muted }}>{cls.tutor}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.dark }}>{cls.sessions}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.dark }}>{cls.expected}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.success, fontWeight: 600 }}>{cls.attended}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.danger }}>{cls.absent}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.info }}>{cls.makeup}</td>
                <td style={{ padding: '12px 14px' }}>
                  <Badge color={parseInt(cls.rate) >= 90 ? C.success : parseInt(cls.rate) >= 80 ? C.warning : C.danger}>
                    {cls.rate}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function ReportsRevenueScreen({ data }) {
  const maxVal = Math.max(...data.monthlyTrend);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, fontFamily: 'Sora' }}>Revenue Report — {data.month}</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <select style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13, cursor: 'pointer', outline: 'none' }}>
            <option>April 2026</option><option>March 2026</option><option>February 2026</option>
          </select>
          <button style={{ padding: '8px 16px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>📤 Export</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {[
          { label: 'Total Revenue', value: data.summary.totalRevenue, color: C.dark },
          { label: 'Collected', value: data.summary.collected, color: C.success },
          { label: 'Outstanding', value: data.summary.outstanding, color: C.danger },
          { label: 'Collection Rate', value: data.summary.collectionRate, color: C.primary },
        ].map((s, i) => (
          <Card key={i} style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: s.color, fontFamily: 'Sora' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 16 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 14, fontFamily: 'Sora' }}>6-Month Revenue Trend</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 100 }}>
            {data.monthlyTrend.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: '100%', height: `${(v / maxVal) * 88}px`, background: i === data.monthlyTrend.length - 1 ? C.primary : C.secondary, borderRadius: 6 }} />
                <span style={{ fontSize: 9, color: C.muted }}>
                  {['Nov','Dec','Jan','Feb','Mar','Apr'][i]}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.border}`, fontWeight: 700, fontSize: 13, color: C.dark, fontFamily: 'Sora' }}>Revenue by Subject</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}`, background: '#f9fafb' }}>
                {['Subject', 'Students', 'Expected', 'Collected', 'Rate'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: C.muted, fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.bySubject.map((s, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: '10px 12px', fontSize: 12, fontWeight: 500, color: C.dark }}>{s.subject}</td>
                  <td style={{ padding: '10px 12px', fontSize: 12, color: C.muted }}>{s.students}</td>
                  <td style={{ padding: '10px 12px', fontSize: 12, color: C.dark }}>{s.monthly}</td>
                  <td style={{ padding: '10px 12px', fontSize: 12, color: C.success, fontWeight: 600 }}>{s.collected}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <Badge color={parseInt(s.rate) >= 95 ? C.success : parseInt(s.rate) >= 85 ? C.warning : C.danger}>{s.rate}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

export function SettingsScreen({ data }) {
  const [activeTab, setActiveTab] = useState('centre');
  const tabs = [
    { key: 'centre', label: '🏢 Centre' },
    { key: 'fees', label: '💰 Fees & Policy' },
    { key: 'notifications', label: '🔔 Notifications' },
    { key: 'integrations', label: '🔗 Integrations' },
  ];
  const inputStyle = {
    width: '100%', padding: '9px 12px', borderRadius: 8, border: `1px solid ${C.border}`,
    fontSize: 13, outline: 'none', color: C.dark, boxSizing: 'border-box',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 6 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
            padding: '9px 16px', borderRadius: 10, border: `1px solid ${activeTab === t.key ? C.primary : C.border}`,
            background: activeTab === t.key ? C.secondary : '#fff',
            color: activeTab === t.key ? C.primary : C.muted,
            fontWeight: activeTab === t.key ? 700 : 400, fontSize: 12, cursor: 'pointer',
          }}>{t.label}</button>
        ))}
      </div>

      {activeTab === 'centre' && (
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>Centre Information</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {data.sections.centre.map((f, i) => (
              <div key={i} style={{ gridColumn: f.label === 'Address' ? '1 / -1' : 'auto' }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{f.label}</div>
                <input defaultValue={f.value} style={inputStyle} />
              </div>
            ))}
          </div>
          <button style={{ marginTop: 16, padding: '10px 24px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Save Changes</button>
        </Card>
      )}

      {activeTab === 'fees' && (
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>Fee Structure & Policies</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.sections.fees.map((f, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderRadius: 10, background: '#f9fafb', border: `1px solid ${C.border}` }}>
                <span style={{ fontSize: 13, color: C.dark }}>{f.label}</span>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input defaultValue={f.value} style={{ padding: '6px 10px', borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12, width: 180, outline: 'none' }} />
                </div>
              </div>
            ))}
          </div>
          <button style={{ marginTop: 16, padding: '10px 24px', borderRadius: 10, background: C.primary, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Save Changes</button>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>Notification Rules</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.sections.notifications.map((n, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 12, background: n.enabled ? C.secondary : '#f9fafb', border: `1px solid ${n.enabled ? C.primary + '40' : C.border}` }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{n.label}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{n.value}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Badge color={n.enabled ? C.success : C.muted}>{n.enabled ? 'Enabled' : 'Disabled'}</Badge>
                  <button style={{ padding: '6px 14px', borderRadius: 8, background: n.enabled ? '#fff' : C.primary, color: n.enabled ? C.muted : '#fff', border: `1px solid ${n.enabled ? C.border : 'transparent'}`, fontSize: 12, cursor: 'pointer' }}>
                    {n.enabled ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'integrations' && (
        <Card>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 16, fontFamily: 'Sora' }}>Integrations & Connections</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {data.sections.integrations.map((intg, i) => (
              <div key={i} style={{ padding: '16px', borderRadius: 12, border: `1px solid ${intg.status === 'Connected' ? C.success + '40' : C.border}`, background: intg.status === 'Connected' ? '#f0fdf4' : '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 24 }}>{intg.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{intg.name}</div>
                      <Badge color={intg.status === 'Connected' ? C.success : C.muted}>{intg.status}</Badge>
                    </div>
                  </div>
                  <button style={{
                    padding: '6px 14px', borderRadius: 8, fontSize: 11, cursor: 'pointer',
                    background: intg.status === 'Connected' ? '#fff' : C.primary,
                    color: intg.status === 'Connected' ? C.danger : '#fff',
                    border: `1px solid ${intg.status === 'Connected' ? C.danger + '40' : 'transparent'}`,
                    fontWeight: 600,
                  }}>
                    {intg.status === 'Connected' ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

// ── TUTOR MANAGEMENT SCREENS ───────────────────────────────────────────────────

export function TutorStudentsScreen({ data }) {
  const [search, setSearch] = useState('');
  const statusColors = { present: C.success, absent: C.danger, makeup: C.info, online: C.warning };
  const statusIcons = { present: '✅', absent: '❌', makeup: '🔄', online: '💻' };
  const trendColors = { up: C.success, down: C.danger, new: C.info };

  const filtered = data.students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.class.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search students or class..."
          style={{ flex: 1, padding: '9px 14px', borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 13, outline: 'none' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
        {[
          { label: 'My Students', value: data.students.length, color: C.dark },
          { label: 'Present Today', value: data.students.filter(s => s.status === 'present').length, color: C.success },
          { label: 'Absent', value: data.students.filter(s => s.status === 'absent').length, color: C.danger },
          { label: 'Online', value: data.students.filter(s => s.status === 'online').length, color: C.info },
        ].map((stat, i) => (
          <Card key={i} style={{ textAlign: 'center', padding: '12px' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: stat.color, fontFamily: 'Sora' }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{stat.label}</div>
          </Card>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: `2px solid ${C.border}` }}>
              {['Student', 'Class', 'Attendance', 'Last Score', 'Trend', "Today's Status", 'Notes'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, color: C.muted, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}`, background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: C.secondary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: C.primary }}>
                      {s.name[0]}
                    </div>
                    <span style={{ fontWeight: 600, fontSize: 13, color: C.dark }}>{s.name}</span>
                  </div>
                </td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: C.muted }}>{s.class}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: C.dark }}>{s.attendance}</td>
                <td style={{ padding: '12px 14px', fontWeight: 700, fontSize: 13, color: s.lastScore >= 75 ? C.success : s.lastScore >= 60 ? C.warning : C.danger }}>
                  {s.lastScore}%
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: trendColors[s.trend] }}>
                    {s.trend === 'up' ? '▲ Improving' : s.trend === 'down' ? '▼ Declining' : '🆕 New'}
                  </span>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <Badge color={statusColors[s.status]}>{statusIcons[s.status]} {s.status}</Badge>
                </td>
                <td style={{ padding: '12px 14px', fontSize: 11, color: s.notes ? C.warning : C.muted }}>
                  {s.notes || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
