import React, { useEffect, useRef } from 'react';
import './Terminal.css';

const Terminal = ({ logs = [] }) => {
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="terminal" ref={terminalRef}>
      {logs.map((log, index) => (
        <div key={index} className="log-entry">
          <span className="log-time">{log.time}</span>
          <span className={log.className}>{log.message}</span>
        </div>
      ))}
    </div>
  );
};

export default Terminal;