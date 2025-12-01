import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Wrench, Package, TrendingUp, Play, Pause, RotateCcw, Download, Users, BarChart3 } from 'lucide-react';

const AutoPartsAgentSimulation = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [events, setEvents] = useState([]);
  const [machines, setMachines] = useState([
    { id: 'M1', temp: 75, vibration: 0.3, status: 'operational', lastMaintenance: 0 },
    { id: 'M2', temp: 78, vibration: 0.4, status: 'operational', lastMaintenance: 0 },
    { id: 'M3', temp: 72, vibration: 0.2, status: 'operational', lastMaintenance: 0 }
  ]);
  const [production, setProduction] = useState({ total: 0, defects: 0, completed: 0 });
  const [orders, setOrders] = useState([
    { id: 'O1', parts: 50, deadline: 30, progress: 0, status: 'pending' },
    { id: 'O2', parts: 75, deadline: 45, progress: 0, status: 'pending' },
    { id: 'O3', parts: 100, deadline: 60, progress: 0, status: 'pending' }
  ]);
  const [workers, setWorkers] = useState([
    { id: 'W1', name: 'Alice Chen', skill: 'machining', level: 85, assigned: 'M1', efficiency: 0.9 },
    { id: 'W2', name: 'Bob Martinez', skill: 'quality', level: 75, assigned: 'QC', efficiency: 0.85 },
    { id: 'W3', name: 'Carol Zhang', skill: 'machining', level: 60, assigned: 'M2', efficiency: 0.7 },
    { id: 'W4', name: 'David Kim', skill: 'maintenance', level: 90, assigned: 'M3', efficiency: 0.95 }
  ]);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [analytics, setAnalytics] = useState({
    downtimeReduction: 0,
    productivityGain: 0,
    costSavings: 0,
    recommendations: []
  });

  // Reset simulation
  const resetSimulation = () => {
    setIsRunning(false);
    setCurrentTime(0);
    setEvents([]);
    setMachines([
      { id: 'M1', temp: 75, vibration: 0.3, status: 'operational', lastMaintenance: 0 },
      { id: 'M2', temp: 78, vibration: 0.4, status: 'operational', lastMaintenance: 0 },
      { id: 'M3', temp: 72, vibration: 0.2, status: 'operational', lastMaintenance: 0 }
    ]);
    setProduction({ total: 0, defects: 0, completed: 0 });
    setOrders([
      { id: 'O1', parts: 50, deadline: 30, progress: 0, status: 'pending' },
      { id: 'O2', parts: 75, deadline: 45, progress: 0, status: 'pending' },
      { id: 'O3', parts: 100, deadline: 60, progress: 0, status: 'pending' }
    ]);
    setWorkers([
      { id: 'W1', name: 'Alice Chen', skill: 'machining', level: 85, assigned: 'M1', efficiency: 0.9 },
      { id: 'W2', name: 'Bob Martinez', skill: 'quality', level: 75, assigned: 'QC', efficiency: 0.85 },
      { id: 'W3', name: 'Carol Zhang', skill: 'machining', level: 60, assigned: 'M2', efficiency: 0.7 },
      { id: 'W4', name: 'David Kim', skill: 'maintenance', level: 90, assigned: 'M3', efficiency: 0.95 }
    ]);
    setAnalytics({
      downtimeReduction: 0,
      productivityGain: 0,
      costSavings: 0,
      recommendations: []
    });
  };

  // Simulation engine
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setCurrentTime(t => {
        const newTime = t + 1;
        
        // Production event every tick
        if (Math.random() > 0.3) {
          const machineId = machines[Math.floor(Math.random() * machines.length)].id;
          const isDefect = Math.random() < 0.08; // 8% defect rate baseline
          
          setProduction(p => ({
            total: p.total + 1,
            defects: p.defects + (isDefect ? 1 : 0),
            completed: p.completed + (isDefect ? 0 : 1)
          }));

          // Quality Control Agent check
          setProduction(p => {
            const defectRate = p.total > 0 ? (p.defects / p.total) * 100 : 0;
            if (defectRate > 10 && p.total % 10 === 0) {
              addEvent('quality', `⚠️ Quality Agent: Defect rate ${defectRate.toFixed(1)}% exceeds threshold. Recommend inspection of ${machineId}.`, newTime);
            }
            return p;
          });

          if (isDefect) {
            addEvent('defect', `Defect detected on ${machineId} - Part ${production.total + 1}`, newTime);
          }
        }

        // Update machine sensors
        setMachines(m => m.map(machine => {
          const tempChange = (Math.random() - 0.5) * 5;
          const vibChange = (Math.random() - 0.5) * 0.2;
          const newTemp = Math.max(70, Math.min(95, machine.temp + tempChange));
          const newVib = Math.max(0.1, Math.min(1.2, machine.vibration + vibChange));
          
          // Maintenance Agent predictions
          if (newTemp > 90 || newVib > 1.0) {
            if (machine.status === 'operational') {
              addEvent('maintenance', `🔧 Maintenance Agent: ${machine.id} shows critical readings (Temp: ${newTemp.toFixed(1)}°C, Vib: ${newVib.toFixed(2)}). Scheduling preventive maintenance.`, newTime);
              return { ...machine, temp: newTemp, vibration: newVib, status: 'maintenance', lastMaintenance: newTime };
            }
          }

          // Complete maintenance
          if (machine.status === 'maintenance' && newTime - machine.lastMaintenance > 5) {
            addEvent('maintenance', `✅ ${machine.id} maintenance completed. Returning to service.`, newTime);
            return { ...machine, temp: 72, vibration: 0.3, status: 'operational' };
          }

          return { ...machine, temp: newTemp, vibration: newVib };
        }));

        // Production Planning Agent - update orders
        setOrders(o => o.map(order => {
          if (order.status === 'completed') return order;
          
          const operationalMachines = machines.filter(m => m.status === 'operational').length;
          const progressRate = operationalMachines * 0.5;
          const newProgress = Math.min(order.parts, order.progress + progressRate);
          
          if (newProgress >= order.parts && order.status !== 'completed') {
            addEvent('order', `📦 Production Planning Agent: Order ${order.id} completed (${order.parts} parts).`, newTime);
            return { ...order, progress: newProgress, status: 'completed' };
          }

          // Alert if behind schedule
          const timeRemaining = order.deadline - newTime;
          const partsRemaining = order.parts - newProgress;
          const requiredRate = partsRemaining / Math.max(1, timeRemaining);
          
          if (requiredRate > progressRate * 2 && newTime % 15 === 0 && order.status === 'pending') {
            addEvent('planning', `📊 Planning Agent: ${order.id} at risk. Reallocating resources to meet deadline.`, newTime);
            return { ...order, progress: newProgress, status: 'expedited' };
          }

          return { ...order, progress: newProgress, status: order.status === 'pending' ? 'in-progress' : order.status };
        }));

        // HR/Skill Agent - Worker optimization every 20 ticks
        if (newTime % 20 === 0 && newTime > 0) {
          setWorkers(w => {
            const machinists = w.filter(worker => worker.skill === 'machining');
            const lowPerformer = machinists.find(worker => worker.level < 70);
            
            if (lowPerformer && Math.random() > 0.5) {
              addEvent('hr', `👥 HR Agent: ${lowPerformer.name} skill level (${lowPerformer.level}) below optimal. Recommending training program.`, newTime);
              return w.map(worker => 
                worker.id === lowPerformer.id 
                  ? { ...worker, level: Math.min(100, worker.level + 5), efficiency: Math.min(1, worker.efficiency + 0.05) }
                  : worker
              );
            }

            // Reallocate workers if machine needs maintenance
            const maintenanceMachine = machines.find(m => m.status === 'maintenance');
            const maintenanceWorker = w.find(worker => worker.skill === 'maintenance');
            
            if (maintenanceMachine && maintenanceWorker && maintenanceWorker.assigned !== maintenanceMachine.id) {
              addEvent('hr', `👥 HR Agent: Assigning ${maintenanceWorker.name} to ${maintenanceMachine.id} for urgent maintenance.`, newTime);
              return w.map(worker => 
                worker.id === maintenanceWorker.id 
                  ? { ...worker, assigned: maintenanceMachine.id }
                  : worker
              );
            }

            return w;
          });
        }

        // Update analytics every 25 ticks
        if (newTime % 25 === 0 && newTime > 0) {
          const maintenanceEvents = events.filter(e => e.type === 'maintenance').length;
          const downtimeReduction = Math.min(45, maintenanceEvents * 3);
          const productivityGain = Math.min(35, production.completed / Math.max(1, newTime) * 10);
          const costSavings = (downtimeReduction * 500 + productivityGain * 300).toFixed(0);
          
          const recs = [];
          if (defectRate > 8) recs.push('Increase quality inspection frequency');
          if (operationalMachines < machines.length) recs.push('Schedule preventive maintenance during low-demand periods');
          if (workers.some(w => w.level < 75)) recs.push('Invest in upskilling programs for workers below skill level 75');
          
          setAnalytics({
            downtimeReduction,
            productivityGain,
            costSavings,
            recommendations: recs
          });
        }

        return newTime;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isRunning, machines, production]);

  const addEvent = (type, message, time) => {
    setEvents(e => [{
      id: Date.now() + Math.random(),
      type,
      message,
      time
    }, ...e].slice(0, 20));
  };

  // Export data as JSON
  const exportData = () => {
    const exportObj = {
      timestamp: new Date().toISOString(),
      simulationTime: currentTime,
      production,
      machines,
      orders,
      workers,
      analytics,
      events: events.slice(0, 50),
      summary: {
        defectRate: parseFloat(defectRate),
        onTimeDelivery: parseFloat(onTimeDelivery.toFixed(1)),
        operationalMachines,
        totalMachines: machines.length,
        completedOrders: orders.filter(o => o.status === 'completed').length,
        totalOrders: orders.length
      }
    };

    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autoparts-simulation-${currentTime}h.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const defectRate = production.total > 0 ? (production.defects / production.total * 100).toFixed(1) : 0;
  const onTimeDelivery = orders.filter(o => o.status === 'completed').length / orders.length * 100;
  const operationalMachines = machines.filter(m => m.status === 'operational').length;
  const avgWorkerSkill = (workers.reduce((sum, w) => sum + w.level, 0) / workers.length).toFixed(0);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-400">AutoParts Inc. AI Agent System</h1>
            <p className="text-gray-400">Real-time Production Monitoring & Optimization</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowAnalytics(!showAnalytics)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg flex items-center gap-2"
            >
              <BarChart3 size={20} />
              Analytics
            </button>
            <button 
              onClick={exportData}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg flex items-center gap-2"
            >
              <Download size={20} />
              Export
            </button>
            <button 
              onClick={() => setIsRunning(!isRunning)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-2"
            >
              {isRunning ? <Pause size={20} /> : <Play size={20} />}
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button 
              onClick={resetSimulation}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center gap-2"
            >
              <RotateCcw size={20} />
              Reset
            </button>
          </div>
        </div>

        {/* KPI Dashboard */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Production Time</div>
            <div className="text-2xl font-bold">{currentTime}h</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Defect Rate</div>
            <div className={`text-2xl font-bold ${parseFloat(defectRate) > 10 ? 'text-red-400' : 'text-green-400'}`}>
              {defectRate}%
            </div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Operational Machines</div>
            <div className="text-2xl font-bold">{operationalMachines}/{machines.length}</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Parts Completed</div>
            <div className="text-2xl font-bold text-blue-400">{production.completed}</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm mb-1">Avg Worker Skill</div>
            <div className="text-2xl font-bold text-purple-400">{avgWorkerSkill}</div>
          </div>
        </div>

        {/* Analytics Panel */}
        {showAnalytics && (
          <div className="bg-gradient-to-r from-purple-900 to-blue-900 p-6 rounded-lg border border-purple-600 mb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="text-purple-300" />
              AI-Powered Analytics Dashboard
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-black bg-opacity-30 p-4 rounded-lg">
                <div className="text-purple-300 text-sm mb-1">Downtime Reduction</div>
                <div className="text-3xl font-bold text-green-400">{analytics.downtimeReduction}%</div>
                <div className="text-xs text-gray-400 mt-1">vs. baseline</div>
              </div>
              <div className="bg-black bg-opacity-30 p-4 rounded-lg">
                <div className="text-purple-300 text-sm mb-1">Productivity Gain</div>
                <div className="text-3xl font-bold text-blue-400">{analytics.productivityGain.toFixed(1)}%</div>
                <div className="text-xs text-gray-400 mt-1">efficiency increase</div>
              </div>
              <div className="bg-black bg-opacity-30 p-4 rounded-lg">
                <div className="text-purple-300 text-sm mb-1">Estimated Savings</div>
                <div className="text-3xl font-bold text-yellow-400">${analytics.costSavings}</div>
                <div className="text-xs text-gray-400 mt-1">per production cycle</div>
              </div>
            </div>
            {analytics.recommendations.length > 0 && (
              <div className="bg-black bg-opacity-30 p-4 rounded-lg">
                <div className="text-purple-300 font-semibold mb-2">AI Recommendations</div>
                <ul className="space-y-1">
                  {analytics.recommendations.map((rec, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Machine Status */}
          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Wrench className="text-orange-400" />
              Machine Health Monitor
            </h2>
            <div className="space-y-3">
              {machines.map(m => (
                <div key={m.id} className="bg-gray-900 p-3 rounded border border-gray-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold">{m.id}</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      m.status === 'operational' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'
                    }`}>
                      {m.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400">Temp:</span> 
                      <span className={m.temp > 90 ? 'text-red-400 ml-1' : 'ml-1'}>{m.temp.toFixed(1)}°C</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Vibration:</span> 
                      <span className={m.vibration > 1.0 ? 'text-red-400 ml-1' : 'ml-1'}>{m.vibration.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Worker Management */}
          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Users className="text-purple-400" />
              Workforce Management
            </h2>
            <div className="space-y-3">
              {workers.map(w => (
                <div key={w.id} className="bg-gray-900 p-3 rounded border border-gray-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-sm">{w.name}</span>
                    <span className="px-2 py-1 rounded text-xs bg-purple-900 text-purple-300">
                      {w.skill}
                    </span>
                  </div>
                  <div className="mb-2">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Skill Level</span>
                      <span>{w.level}/100</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${w.level >= 80 ? 'bg-green-500' : w.level >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${w.level}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    Assigned: {w.assigned} • Efficiency: {(w.efficiency * 100).toFixed(0)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Machine Status */}
          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Wrench className="text-orange-400" />
              Machine Health Monitor
            </h2>
            <div className="space-y-3">
              {machines.map(m => (
                <div key={m.id} className="bg-gray-900 p-3 rounded border border-gray-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold">{m.id}</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      m.status === 'operational' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'
                    }`}>
                      {m.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400">Temp:</span> 
                      <span className={m.temp > 90 ? 'text-red-400 ml-1' : 'ml-1'}>{m.temp.toFixed(1)}°C</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Vibration:</span> 
                      <span className={m.vibration > 1.0 ? 'text-red-400 ml-1' : 'ml-1'}>{m.vibration.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Status */}
          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Package className="text-blue-400" />
              Production Orders
            </h2>
            <div className="space-y-3">
              {orders.map(o => (
                <div key={o.id} className="bg-gray-900 p-3 rounded border border-gray-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold">{o.id}</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      o.status === 'completed' ? 'bg-green-900 text-green-300' : 
                      o.status === 'expedited' ? 'bg-red-900 text-red-300' :
                      'bg-blue-900 text-blue-300'
                    }`}>
                      {o.status}
                    </span>
                  </div>
                  <div className="mb-2">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${(o.progress / o.parts) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    {o.progress.toFixed(0)}/{o.parts} parts • Deadline: {o.deadline}h
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Event Log */}
        <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="text-purple-400" />
            AI Agent Activity Log
          </h2>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {events.length === 0 ? (
              <div className="text-gray-500 text-center py-8">No events yet. Start the simulation to see AI agents in action.</div>
            ) : (
              events.map(e => (
                <div key={e.id} className="bg-gray-900 p-3 rounded border border-gray-700 flex items-start gap-3">
                  <span className="text-gray-500 text-xs mt-1">{e.time}h</span>
                  <div className="flex-1 text-sm">{e.message}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoPartsAgentSimulation;