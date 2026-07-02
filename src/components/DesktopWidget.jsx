import React, { useState, useEffect, useRef } from 'react';
import './DesktopWidget.css';

const CODE_LINES = [
  { tokens: [{ t: 'keyword', v: 'const ' }, { t: 'var', v: 'selva' }, { t: 'op', v: ' = ' }, { t: 'bracket', v: '{' }] },
  { tokens: [{ t: 'indent', v: '  ' }, { t: 'key', v: 'name' }, { t: 'op', v: ': ' }, { t: 'string', v: '"Selva Kumaran"' }, { t: 'plain', v: ',' }] },
  { tokens: [{ t: 'indent', v: '  ' }, { t: 'key', v: 'role' }, { t: 'op', v: ': ' }, { t: 'string', v: '"Full-Stack Developer"' }, { t: 'plain', v: ',' }] },
  { tokens: [{ t: 'comment', v: '  // Building digital experiences ❤️' }] },

  { tokens: [{ t: 'indent', v: '  ' }, { t: 'key', v: 'status' }, { t: 'op', v: ': ' }, { t: 'string', v: '"Available for hire"' }] },
  { tokens: [{ t: 'bracket', v: '};' }] },
  { tokens: [] },
  { tokens: [{ t: 'keyword', v: 'function ' }, { t: 'fn', v: 'launch' }, { t: 'plain', v: '()' }, { t: 'bracket', v: ' {' }] },
  { tokens: [{ t: 'indent', v: '  ' }, { t: 'keyword', v: 'return ' }, { t: 'fn', v: 'build' }, { t: 'plain', v: '(selva);' }] },
  { tokens: [{ t: 'bracket', v: '}' }] },
];

const FILES = ['index.js', 'selva.config.js', 'portfolio.js', 'README.md'];
const UPTIME = () => {
  const d = new Date();
  return `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
};

const Token = ({ type, value }) => <span className={`dw-token dw-${type}`}>{value}</span>;

const DesktopWidget = () => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [cursorLine, setCursorLine]     = useState(0);
  const [time, setTime]                 = useState(UPTIME());
  const [activeFile, setActiveFile]     = useState(0);
  const [isMobile, setIsMobile]         = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 769);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  useEffect(() => {
    let line = 0;
    const type = () => {
      if (line < CODE_LINES.length) {
        line++;
        setVisibleLines(line);
        setCursorLine(line - 1);
        timerRef.current = setTimeout(type, line === CODE_LINES.length ? 999999 : 260 + Math.random() * 120);
      }
    };
    timerRef.current = setTimeout(type, 600);

    const clock = setInterval(() => setTime(UPTIME()), 60000); // HH:MM — update every minute
    return () => { clearTimeout(timerRef.current); clearInterval(clock); };
  }, []);

  return (
    <div className={`dw-root${isMobile ? ' dw-mobile' : ''}`}>

      {/* ── Activity Bar — hidden on mobile ── */}
      {!isMobile && (
      <div className="dw-activity">
        <div className="dw-activity-icon dw-ai-active" title="Explorer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
            <path d="M3 7h18M3 12h18M3 17h18"/>
          </svg>
        </div>
        <div className="dw-activity-icon" title="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
            <circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <div className="dw-activity-icon" title="Source Control">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
            <circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/>
            <path d="M6 8v2a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V8"/>
          </svg>
        </div>
      </div>
      )}

      {/* ── Sidebar — hidden on mobile ── */}
      {!isMobile && (
      <div className="dw-sidebar">
        <div className="dw-sidebar-title">EXPLORER</div>
        <div className="dw-folder">
          <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" style={{marginRight:5, color:'#c8a966'}}>
            <path d="M10 4H2v16h20V7H12l-2-3z"/>
          </svg>
          selvakumaran-portfolio
        </div>
        {FILES.map((f, i) => (
          <div
            key={f}
            className={`dw-file ${i === activeFile ? 'dw-file-active' : ''}`}
            onClick={() => setActiveFile(i)}
          >
            <span className="dw-file-dot" style={{ background: i === 0 ? '#f0db4f' : i === 1 ? '#68a063' : i === 2 ? '#61dafb' : '#e8e8e8' }} />
            {f}
          </div>
        ))}
      </div>
      )}

      {/* ── Editor Area ── */}
      <div className="dw-editor">

        {/* Tab Bar */}
        <div className="dw-tabs">
          <div className="dw-tab dw-tab-active">
            <span className="dw-file-dot" style={{ background: '#f0db4f' }} />
            {FILES[activeFile]}
          </div>
        </div>

        {/* Code */}
        <div className="dw-code-area">
          {CODE_LINES.slice(0, visibleLines).map((line, li) => (
            <div key={li} className="dw-line">
              <span className="dw-ln">{li + 1}</span>
              <span className="dw-code">
                {line.tokens.map((tok, ti) => (
                  <Token key={ti} type={tok.t} value={tok.v} />
                ))}
                {li === cursorLine && visibleLines < CODE_LINES.length && (
                  <span className="dw-cursor" />
                )}
              </span>
            </div>
          ))}
          {visibleLines === CODE_LINES.length && (
            <div className="dw-line">
              <span className="dw-ln">{CODE_LINES.length + 1}</span>
              <span className="dw-code"><span className="dw-cursor" /></span>
            </div>
          )}
        </div>

        {/* Status Bar */}
        <div className="dw-statusbar">
          <div className="dw-sb-left">
            <span className="dw-sb-item dw-sb-branch">
              <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" style={{marginRight:4}}>
                <circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/>
                <path d="M6 8v2a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V8" stroke="currentColor" fill="none" strokeWidth="1.5"/>
              </svg>
              main
            </span>
            <span className="dw-sb-item dw-sb-hide-mobile">✓ 0 errors</span>
          </div>
          <div className="dw-sb-right">
            <span className="dw-sb-item dw-sb-hide-mobile">JavaScript</span>
            <span className="dw-sb-item dw-sb-hide-mobile">UTF-8</span>
            <span className="dw-sb-item dw-sb-time">{time}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DesktopWidget;
