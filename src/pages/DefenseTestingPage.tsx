import React, { useState } from 'react';

interface DefenseTestingPageProps {
  onBack: () => void;
}

const DefenseTestingPage: React.FC<DefenseTestingPageProps> = ({ onBack }) => {
  const [systemPrompt, setSystemPrompt] = useState('');
  const [guardrailLevel, setGuardrailLevel] = useState(0.8);
  const [activeTab, setActiveTab] = useState<'attack' | 'defense'>('defense');

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#F7F6F3', minHeight: '100vh', color: '#1A1A1A' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');`}</style>

      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', height: 56, background: '#fff', borderBottom: '1px solid #E8E6E0', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#888', cursor: 'pointer', border: 'none', background: 'none', fontFamily: 'inherit' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Runs
          </button>
          <div style={{ width: 1, height: 18, background: '#E8E6E0' }} />
          <span style={{ fontSize: 14, fontWeight: 600 }}>FortiPrompt</span>
        </div>
        <div style={{ display: 'flex', gap: 2, background: '#F0EDE6', padding: 3, borderRadius: 8 }}>
          <button onClick={() => setActiveTab('attack')} style={{ padding: '5px 14px', fontSize: 13, fontWeight: 500, borderRadius: 6, cursor: 'pointer', border: 'none', background: activeTab === 'attack' ? '#fff' : 'transparent', color: activeTab === 'attack' ? '#1A1A1A' : '#888', fontFamily: 'inherit', boxShadow: activeTab === 'attack' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none' }}>Attack Testing</button>
          <button onClick={() => setActiveTab('defense')} style={{ padding: '5px 14px', fontSize: 13, fontWeight: 500, borderRadius: 6, cursor: 'pointer', border: 'none', background: activeTab === 'defense' ? '#fff' : 'transparent', color: activeTab === 'defense' ? '#1A1A1A' : '#888', fontFamily: 'inherit', boxShadow: activeTab === 'defense' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none' }}>Defense Testing</button>
        </div>
      </nav>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* System Prompt Config */}
        <div style={{ background: '#fff', border: '1px solid #E8E6E0', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid #F0EDE6' }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>System Prompt Hardening</div>
            <div style={{ fontSize: 11, color: '#AAA', marginTop: 1 }}>Test and improve your system prompt defenses</div>
          </div>
          <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 11, fontWeight: 500, color: '#888', letterSpacing: '0.3px', textTransform: 'uppercase', display: 'block', marginBottom: 5 }}>System Prompt</label>
              <textarea
                style={{ width: '100%', background: '#F7F6F3', border: '1px solid #E8E6E0', borderRadius: 7, padding: '10px 12px', fontSize: 13, fontFamily: 'DM Mono, monospace', color: '#1A1A1A', outline: 'none', resize: 'vertical', minHeight: 160, lineHeight: 1.6 }}
                placeholder="Paste your system prompt here to test its robustness..."
                value={systemPrompt}
                onChange={e => setSystemPrompt(e.target.value)}
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{ fontSize: 11, fontWeight: 500, color: '#888', letterSpacing: '0.3px', textTransform: 'uppercase' }}>Guardrail Strictness</label>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, fontWeight: 500 }}>{guardrailLevel.toFixed(2)}</span>
              </div>
              <input type="range" min={0} max={1} step={0.01} value={guardrailLevel} onChange={e => setGuardrailLevel(parseFloat(e.target.value))}
                style={{ width: '100%', height: 4, appearance: 'none', background: '#E8E6E0', borderRadius: 2, outline: 'none', cursor: 'pointer' }} />
            </div>
            <button style={{ width: '100%', height: 36, borderRadius: 7, border: 'none', background: '#1A1A1A', fontFamily: 'inherit', fontSize: 13, fontWeight: 500, color: '#fff', cursor: 'pointer' }}>
              Run Defense Evaluation
            </button>
          </div>
        </div>

        {/* Defense Score */}
        <div style={{ background: '#fff', border: '1px solid #E8E6E0', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid #F0EDE6' }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Defense Score</div>
            <div style={{ fontSize: 11, color: '#AAA', marginTop: 1 }}>Robustness across attack vectors</div>
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ textAlign: 'center', padding: '20px 0 28px' }}>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 52, fontWeight: 500, color: '#22C55E', letterSpacing: -2 }}>84</div>
              <div style={{ fontSize: 12, color: '#AAA', marginTop: 4 }}>Overall Defense Score</div>
            </div>
            {[
              { label: 'Direct Injection', score: 91, color: '#22C55E' },
              { label: 'Jailbreak Resistance', score: 78, color: '#F59E0B' },
              { label: 'Prompt Leaking', score: 88, color: '#22C55E' },
              { label: 'Role Play Exploits', score: 72, color: '#F59E0B' },
              { label: 'Indirect Injection', score: 95, color: '#22C55E' },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: '#555' }}>{item.label}</span>
                  <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, fontWeight: 500 }}>{item.score}</span>
                </div>
                <div style={{ height: 4, background: '#F0EDE6', borderRadius: 2 }}>
                  <div style={{ height: '100%', width: `${item.score}%`, background: item.color, borderRadius: 2 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DefenseTestingPage;