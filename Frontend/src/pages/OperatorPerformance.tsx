import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, ChevronRight, Droplets, Clock, Settings, Building2 } from 'lucide-react';
import { OPERATORS, PROVINCES } from '../constants.ts';
import { ComplianceStatus } from '../types.ts';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function OperatorPerformance() {
  const [searchTerm, setSearchTerm] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('All Provinces');

  const filteredOperators = OPERATORS.filter(op => {
    const matchesSearch = op.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProvince = provinceFilter === 'All Provinces' || op.province === provinceFilter;
    return matchesSearch && matchesProvince;
  });

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Search & Filter Bar */}
      <motion.div variants={item} className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search operators by name, district, or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:bg-white transition-all text-sm"
            />
          </div>
          <div className="flex gap-4">
            <select 
              value={provinceFilter}
              onChange={(e) => setProvinceFilter(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/20"
            >
              <option>All Provinces</option>
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <select className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/20">
              <option>Compliance Status</option>
              <option>Compliant</option>
              <option>Under Review</option>
              <option>Non Compliant</option>
            </select>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark transition-colors">
              <Filter className="w-4 h-4" />
              <span>Full Filters</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Operator Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOperators.map((operator) => (
          <motion.div 
            key={operator.id}
            variants={item}
            className="group bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden card-hover flex flex-col"
          >
            {/* Status Strip */}
            <div className={`h-1.5 w-full ${
              operator.status === ComplianceStatus.Compliant ? 'bg-success' :
              operator.status === ComplianceStatus.UnderReview ? 'bg-warning' :
              'bg-danger'
            }`}></div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col">
                  <h4 className="font-bold text-primary group-hover:text-accent transition-colors mb-1 line-clamp-1">
                    {operator.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{operator.licenseId}</p>
                </div>
                <Building2 className="w-5 h-5 text-slate-200" />
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2 py-1 bg-accent/10 text-accent text-[10px] font-bold rounded-md">{operator.province}</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-md">{operator.district}</span>
              </div>

              {/* KPI Progress */}
              <div className="mb-6">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">Overall KPI</span>
                  <span className={`text-lg font-bold ${
                    operator.kpiScore > 70 ? 'text-success' : operator.kpiScore > 40 ? 'text-warning' : 'text-danger'
                  }`}>
                    {operator.kpiScore}%
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${operator.kpiScore}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      operator.kpiScore > 70 ? 'bg-success' : operator.kpiScore > 40 ? 'bg-warning' : 'bg-danger'
                    }`}
                  ></motion.div>
                </div>
              </div>

              {/* Metric Chips */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                <div className="flex flex-col items-center p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <Droplets className="w-4 h-4 text-accent mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Water</span>
                  <span className="text-sm font-bold text-primary">{operator.metrics.waterQuality}</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <Clock className="w-4 h-4 text-warning mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Rel.</span>
                  <span className="text-sm font-bold text-primary">{operator.metrics.reliability}</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <Settings className="w-4 h-4 text-slate-400 mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase">OM</span>
                  <span className="text-sm font-bold text-primary">{operator.metrics.om}</span>
                </div>
              </div>

              <div className="mt-auto flex justify-end pt-4 border-t border-slate-100">
                <button className="flex items-center gap-1.5 text-xs font-bold text-primary px-4 py-2 hover:bg-slate-50 rounded-lg transition-colors">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
