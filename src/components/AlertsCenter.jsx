import React from 'react';
import { AlertCircle, ShieldAlert, AlertTriangle, Info, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const AlertOctagon = AlertCircle;

const AlertsCenter = ({ alerts, setAlerts }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL': return 'text-accentDanger border-accentDanger bg-accentDanger/10';
      case 'HIGH': return 'text-orange-500 border-orange-500/50 bg-orange-500/10';
      case 'MEDIUM': return 'text-accentWarning border-accentWarning/50 bg-accentWarning/10';
      default: return 'text-blue-400 border-blue-400/50 bg-blue-400/10';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'CRITICAL': return <ShieldAlert size={20} />;
      case 'HIGH': return <AlertOctagon size={20} />;
      case 'MEDIUM': return <AlertTriangle size={20} />;
      default: return <Info size={20} />;
    }
  };

  const handleAcknowledge = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'acknowledged' } : a));
  };

  const handleResolve = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'resolved' } : a));
  };

  const criticalCount = alerts.filter(a => a.severity === 'CRITICAL' && a.status !== 'resolved').length;
  const newCount = alerts.filter(a => a.status === 'new').length;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-6"
    >
      <div className="flex items-center gap-3 border-b border-gray-800/80 pb-4">
        <div className="h-8 w-2 bg-accentPrimary rounded-full cyber-glow" />
        <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-white">Alerts Center</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.1} initial={{ rotate: -1 }} whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }} className="glass-panel classified-stamp p-4 rounded border border-accentPrimary/40 flex justify-between items-center cursor-grab active:cursor-grabbing bg-black/80 shadow-[0_0_20px_rgba(255,0,0,0.1)]">
          <div>
            <div className="text-gray-400 font-mono text-xs uppercase">Total Active Alerts</div>
            <div className="text-3xl font-display font-bold mt-1 text-white">{alerts.filter(a => a.status !== 'resolved').length}</div>
          </div>
          <AlertCircle size={32} className="text-gray-600" />
        </motion.div>
        <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.1} initial={{ rotate: 1 }} whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }} className="glass-panel classified-stamp p-4 rounded border border-accentDanger/50 flex justify-between items-center cyber-glow-danger cursor-grab active:cursor-grabbing bg-black/80 shadow-[0_0_30px_rgba(255,0,0,0.2)]">
          <div>
            <div className="text-accentDanger font-mono text-xs uppercase">Critical Threats</div>
            <div className="text-3xl font-display font-bold mt-1 text-accentDanger">{criticalCount}</div>
          </div>
          <ShieldAlert size={32} className="text-accentDanger" />
        </motion.div>
        <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.1} initial={{ rotate: -0.5 }} whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }} className="glass-panel classified-stamp p-4 rounded border border-accentPrimary/30 flex justify-between items-center cursor-grab active:cursor-grabbing bg-black/80 shadow-[0_0_20px_rgba(255,0,0,0.1)]">
          <div>
            <div className="text-accentPrimary font-mono text-xs uppercase">Resolved Today</div>
            <div className="text-3xl font-display font-bold mt-1 text-accentPrimary">{alerts.filter(a => a.status === 'resolved').length}</div>
          </div>
          <CheckCircle2 size={32} className="text-accentPrimary" />
        </motion.div>
      </div>

      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="glass-panel classified-stamp p-12 rounded border border-accentPrimary/40 flex flex-col items-center justify-center text-gray-500 font-mono bg-black/80">
            <ShieldCheck size={48} className="mb-4 text-accentPrimary opacity-50" />
            <p>No alerts detected.</p>
            <p className="text-xs mt-2">System is operating normally.</p>
          </div>
        ) : (
          alerts.map(alert => (
            <motion.div 
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
              initial={{ rotate: Math.random() * 2 - 1 }}
              whileHover={{ scale: 1.01, rotate: 0, zIndex: 50 }}
              key={alert.id}
              className={`glass-panel classified-stamp p-4 rounded border flex flex-col md:flex-row gap-4 justify-between items-start md:items-center transition-all cursor-grab active:cursor-grabbing ${getSeverityColor(alert.severity)} ${alert.status === 'resolved' ? 'opacity-50 grayscale' : 'bg-black/90 shadow-[0_0_15px_rgba(255,0,0,0.1)]'}`}
            >
              <div className="flex gap-4 items-start">
                <div className="mt-1">{getSeverityIcon(alert.severity)}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold font-display tracking-wider">{alert.attackType}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full border bg-black/40 font-mono">CONF: {alert.confidence}%</span>
                    {alert.status === 'new' && (
                      <span className="text-[9px] bg-red-600 text-white px-1.5 py-0.5 rounded font-bold animate-pulse">NEW</span>
                    )}
                  </div>
                  <div className="font-mono text-xs opacity-80 grid gap-1">
                    <div><span className="text-black/50 dark:text-white/40">TIME:</span> {alert.timestamp}</div>
                    <div><span className="text-black/50 dark:text-white/40">SRC:</span> {alert.srcIP} &rarr; <span className="text-black/50 dark:text-white/40">DST:</span> {alert.dstIP}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 w-full md:w-auto">
                {alert.status !== 'resolved' && (
                  <>
                    {alert.status === 'new' && (
                      <button 
                        onClick={() => handleAcknowledge(alert.id)}
                        className="flex-1 md:flex-none px-4 py-2 bg-black/40 border hover:bg-black/60 rounded text-xs font-mono font-bold transition-colors"
                      >
                        ACKNOWLEDGE
                      </button>
                    )}
                    <button 
                      onClick={() => handleResolve(alert.id)}
                      className="flex-1 md:flex-none px-4 py-2 bg-accentPrimary text-black border border-accentPrimary hover:bg-accentPrimary/90 rounded text-xs font-mono font-bold transition-colors"
                    >
                      RESOLVE
                    </button>
                  </>
                )}
                {alert.status === 'resolved' && (
                  <span className="px-4 py-2 text-xs font-mono flex items-center gap-2">
                    <CheckCircle2 size={14} /> Resolved
                  </span>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default AlertsCenter;
