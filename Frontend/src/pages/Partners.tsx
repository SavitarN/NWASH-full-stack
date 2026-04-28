import React from 'react';
import { motion } from 'motion/react';
import { PARTNERS, ROADMAP_PHASES } from '../constants.ts';
import { Check, Info, ExternalLink, ShieldCheck } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function Partners() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      <motion.div variants={item} className="max-w-3xl">
        <h2 className="text-2xl font-bold text-primary mb-2">Development Partner Coordination</h2>
        <p className="text-slate-500 font-medium">Monitoring international engagement and financial commitments across the national water strategy roadmap.</p>
      </motion.div>

      {/* Partner Cards Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {PARTNERS.map((partner) => (
          <motion.div 
            key={partner.id}
            variants={item}
            className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 card-hover"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl font-bold text-accent border border-slate-100 uppercase">
                  {partner.name.substring(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-primary">{partner.name}</h3>
                    <span className="text-xl">{partner.countryFlag}</span>
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{partner.country}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-success/10 text-success rounded-full">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-tight">Technical: {partner.technicalSupport}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Engagement Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {partner.areas.map(area => (
                    <span key={area} className="px-3 py-1 bg-accent/5 text-accent text-[11px] font-bold rounded-full border border-accent/10">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Fixed Commitment</h4>
                  <p className="text-2xl font-bold text-success">${(partner.commitment / 1000000).toFixed(1)}M</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-50 border border-slate-200 text-primary text-xs font-bold rounded-lg hover:bg-slate-100 transition-colors">
                  <span>View Contract</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Gantt Matrix Table */}
      <motion.div variants={item} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-primary">Strategic Alignment Matrix</h3>
            <p className="text-sm text-slate-500 font-medium">Tracking partner involvement across regulatory roadmap phases.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-accent rounded-sm"></div>
              <span className="text-xs font-semibold text-slate-500 italic">Active Involvement</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-accent/20 rounded-sm"></div>
              <span className="text-xs font-semibold text-slate-500 italic">Future Pipeline</span>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-8 py-5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200">Partner Organization</th>
                {ROADMAP_PHASES.map((phase, i) => (
                  <th key={i} className="px-6 py-5 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200">
                    <div className="max-w-[120px] mx-auto leading-tight">{phase.title}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PARTNERS.map((partner, i) => (
                <tr key={partner.id} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="px-8 py-6 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-[10px] font-bold text-primary">
                         {partner.name.substring(0, 2)}
                      </div>
                      <span className="text-sm font-bold text-slate-700">{partner.name}</span>
                    </div>
                  </td>
                  {ROADMAP_PHASES.map((_, phaseIdx) => {
                    const isActive = partner.activePhases.includes(phaseIdx);
                    return (
                      <td key={phaseIdx} className="px-6 py-6 border-b border-slate-100">
                        <div className="relative group">
                          {isActive ? (
                            <div className="h-8 bg-accent rounded-lg shadow-sm flex items-center justify-center text-white scale-100 hover:scale-105 transition-transform duration-200">
                              <Check className="w-4 h-4" />
                            </div>
                          ) : (
                            <div className="h-8 w-8 mx-auto rounded-lg bg-slate-100/50 flex items-center justify-center text-slate-200 group-hover:bg-accent/10 group-hover:text-accent/30 transition-all duration-200 cursor-help">
                              <Info className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
