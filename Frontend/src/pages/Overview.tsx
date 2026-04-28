import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  TrendingUp, 
  TrendingDown,
  Map as MapIcon
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { ROADMAP_PHASES } from '../constants.ts';

const kpis = [
  { label: 'Total Operators', value: '87', change: '+3', trend: 'up', icon: Building2, color: 'primary' },
  { label: 'Compliant Operators', value: '54', change: '+12%', trend: 'up', icon: CheckCircle2, color: 'success', border: 'border-l-4 border-success' },
  { label: 'Under Review', value: '21', change: '-5%', trend: 'down', icon: AlertCircle, color: 'warning', border: 'border-l-4 border-warning' },
  { label: 'Non Compliant', value: '12', change: '+2', trend: 'up', icon: XCircle, color: 'danger', border: 'border-l-4 border-danger' },
];

const complianceData = [
  { name: 'Compliant', value: 62, color: '#1E8449' },
  { name: 'Under Review', value: 24, color: '#F39C12' },
  { name: 'Non Compliant', value: 14, color: '#C0392B' },
];

const provinceData = [
  { name: 'Koshi', score: 75 },
  { name: 'Madhesh', score: 42 },
  { name: 'Bagmati', score: 88 },
  { name: 'Gandaki', score: 65 },
  { name: 'Lumbini', score: 92 },
  { name: 'Karnali', score: 35 },
  { name: 'Sudurpashchim', score: 58 },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function Overview() {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* Hero Banner */}
      <motion.div 
        variants={item}
        className="relative h-48 bg-gradient-to-r from-primary to-accent rounded-2xl overflow-hidden shadow-xl"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="grid grid-cols-12 h-full">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border border-white/20"></div>
            ))}
          </div>
        </div>
        <div className="relative z-10 px-12 h-full flex items-center justify-between">
          <div className="max-w-xl text-white">
            <h2 className="text-3xl font-bold mb-2">Regulatory Monitoring Dashboard</h2>
            <p className="text-white/80 font-medium">DWSSM Real-time performance tracking and compliance roadmap for Nepal's water sector operators.</p>
          </div>
          <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <MapIcon className="w-16 h-16 text-white opacity-40" />
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <motion.div 
            key={idx}
            variants={item}
            className={`bg-white p-6 rounded-xl shadow-sm card-hover ${kpi.border || ''}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-100 rounded-lg">
                <kpi.icon className={`w-6 h-6 text-${kpi.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${kpi.trend === 'up' ? 'text-success' : 'text-danger'}`}>
                {kpi.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpi.change}
              </div>
            </div>
            <h3 className="text-3xl font-bold text-primary mb-1">{kpi.value}</h3>
            <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Roadmap and Compliance Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Roadmap Timeline */}
        <motion.div variants={item} className="lg:col-span-7 bg-white p-8 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold text-primary mb-12">Regulatory Roadmap Timeline</h3>
          <div className="relative flex justify-between items-center px-4">
            {/* Connecting Line */}
            <div className="absolute left-0 right-0 top-[18px] h-1 bg-slate-100 z-0 mx-8"></div>
            <div className="absolute left-0 top-[18px] h-1 bg-primary z-1 mx-8 transition-all duration-1000" style={{ width: '70%' }}></div>

            {ROADMAP_PHASES.map((phase, idx) => {
              const states = ['completed', 'completed', 'completed', 'active', 'future'];
              const state = states[idx];
              
              return (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center max-w-[120px]">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    state === 'completed' ? 'bg-primary text-white' :
                    state === 'active' ? 'bg-white border-4 border-accent shadow-[0_0_0_4px_rgba(46,134,193,0.2)]' :
                    'bg-slate-200 text-slate-400'
                  }`}>
                    {state === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <div className={`w-3 h-3 rounded-full ${state === 'active' ? 'bg-accent animate-pulse' : 'bg-transparent'}`}></div>
                    )}
                    {state === 'active' && (
                      <div className="absolute inset-0 rounded-full border-2 border-accent animate-pulse-ring"></div>
                    )}
                  </div>
                  <div className="mt-4">
                    <p className={`text-xs font-bold leading-tight mb-1 ${state === 'future' ? 'text-slate-400' : 'text-primary'}`}>
                      {phase.title}
                    </p>
                    <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">{phase.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Compliance Donut */}
        <motion.div variants={item} className="lg:col-span-5 bg-white p-8 rounded-xl shadow-sm flex flex-col items-center">
          <h3 className="text-lg font-bold text-primary mb-6 w-full text-left">Compliance Breakdown</h3>
          <div className="relative w-full h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={complianceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {complianceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-2">
              <span className="text-3xl font-bold text-primary">87</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Operators</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-8 mt-4">
            {complianceData.map((d, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{d.name}</span>
                </div>
                <span className="text-lg font-bold text-primary">{d.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Provincial Performance Chart */}
      <motion.div variants={item} className="bg-white p-8 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-lg font-bold text-primary">KPI Performance by Province</h3>
            <p className="text-sm text-slate-500 font-medium">Aggregate score based on weighted performance indicators across 7 provinces.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-success"></div>
              <span className="text-xs font-semibold text-slate-600">Excellent {'>'} 70</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-warning"></div>
              <span className="text-xs font-semibold text-slate-600">Standard 40-70</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-danger"></div>
              <span className="text-xs font-semibold text-slate-600">Action Required {'<'} 40</span>
            </div>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={provinceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fontWeight: 500, fill: '#64748B' }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fontWeight: 500, fill: '#64748B' }} 
                domain={[0, 100]}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(240, 243, 247, 0.4)' }}
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                }}
              />
              <Bar 
                dataKey="score" 
                radius={[6, 6, 0, 0]} 
                barSize={40}
              >
                {provinceData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.score > 70 ? '#1E8449' : entry.score > 40 ? '#F39C12' : '#C0392B'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>
  );
}
