import React from 'react';
import './StatusBar.css';
import { Activity, CheckCircle, AlertCircle, Info } from 'lucide-react';

function StatusBar({ status, isScraing }) {
  const getIcon = () => {
    switch (status.type) {
      case 'success':
        return <CheckCircle size={20} />;
      case 'error':
        return <AlertCircle size={20} />;
      case 'info':
        return <Info size={20} />;
      default:
        return <Activity size={20} />;
    }
  };

  return (
    <div className={`status-bar ${status.type} ${isScraing ? 'pulsing' : ''}`}>
      <div className="status-content">
        <div className="status-icon">
          {getIcon()}
        </div>
        <span className="status-message">{status.message}</span>
        {isScraing && (
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatusBar;
