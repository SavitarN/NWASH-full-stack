import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROVINCES } from '../constants.ts';
import { ComplianceStatus } from '../types.ts';
import { 
  CheckCircle2, 
  Info, 
  AlertTriangle, 
  X, 
  Send, 
  RotateCcw,
  Building2,
  MapPin,
  BarChart3,
  ShieldCheck
} from 'lucide-react';

export default function DataEntry() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    licenseId: '',
    province: '',
    district: '',
    kpiScore: '',
    waterQuality: '',
    reliability: '',
    om: '',
    status: ComplianceStatus.Compliant
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    }, 1500);
  };

  return (
    <div className="flex justify-center py-6 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[800px] bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
      >
        <div className="p-10 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-2xl font-bold text-primary mb-2">Update Operator Data</h2>
          <p className="text-sm text-slate-500 font-medium">Record latest performance metrics and compliance standing for DWSSM verified operators.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-12">
          {/* Section: Operator Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 mb-6">
              <Building2 className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Operator Information</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  placeholder=" " 
                  className="peer w-full h-12 bg-transparent border-b-2 border-slate-200 outline-none focus:border-accent transition-all duration-300 text-sm font-medium" 
                />
                <label className="absolute left-0 top-3 text-slate-400 text-sm font-medium transition-all duration-300 peer-focus:-top-4 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-accent peer-[:not(:placeholder-shown)]:text-xs pointer-events-none uppercase tracking-widest">
                  Operator Legal Name
                </label>
              </div>
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  placeholder=" " 
                  className="peer w-full h-12 bg-transparent border-b-2 border-slate-200 outline-none focus:border-accent transition-all duration-300 text-sm font-medium" 
                />
                <label className="absolute left-0 top-3 text-slate-400 text-sm font-medium transition-all duration-300 peer-focus:-top-4 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-accent peer-[:not(:placeholder-shown)]:text-xs pointer-events-none uppercase tracking-widest">
                  License ID
                </label>
              </div>
            </div>
          </div>

          {/* Section: Location Details */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 mb-6">
              <MapPin className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Location Details</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">Province</span>
                <select className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/20 focus:bg-white transition-all">
                  <option disabled defaultValue="" value="">Select region...</option>
                  {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="relative group pt-6">
                <input 
                  type="text" 
                  required
                  placeholder=" " 
                  className="peer w-full h-12 bg-transparent border-b-2 border-slate-200 outline-none focus:border-accent transition-all duration-300 text-sm font-medium" 
                />
                <label className="absolute left-0 top-9 text-slate-400 text-sm font-medium transition-all duration-300 peer-focus:top-2 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-accent peer-[:not(:placeholder-shown)]:text-xs pointer-events-none uppercase tracking-widest">
                  District
                </label>
              </div>
            </div>
          </div>

          {/* Section: KPI Scores */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 mb-6">
              <BarChart3 className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Performance Metrics (0-100)</h3>
            </div>
            
            <div className="grid grid-cols-3 gap-8">
              {['Water Quality', 'Reliability', 'OM Score'].map(label => (
                <div key={label} className="relative group">
                  <input 
                    type="number" 
                    min="0"
                    max="100"
                    required
                    placeholder=" " 
                    className="peer w-full h-12 bg-transparent border-b-2 border-slate-200 outline-none focus:border-accent transition-all duration-300 text-sm font-medium" 
                  />
                  <label className="absolute left-0 top-3 text-slate-400 text-[10px] font-bold transition-all duration-300 peer-focus:-top-4 peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-accent pointer-events-none uppercase tracking-widest">
                    {label}
                  </label>
                  <p className="mt-1 text-[9px] text-slate-400 font-medium italic">Range: 0 - 1.0</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Compliance Status */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 mb-6">
              <ShieldCheck className="w-5 h-5 text-accent" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Operational Status</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: ComplianceStatus.Compliant, color: 'success', icon: CheckCircle2, desc: 'Meeting all regulatory requirements' },
                { id: ComplianceStatus.UnderReview, color: 'warning', icon: Info, desc: 'Temporary evaluation period active' },
                { id: ComplianceStatus.NonCompliant, color: 'danger', icon: AlertTriangle, desc: 'Critical regulatory failures detected' }
              ].map((opt) => (
                <label key={opt.id} className="relative cursor-pointer group">
                  <input 
                    type="radio" 
                    name="status" 
                    className="peer hidden" 
                    defaultChecked={opt.id === ComplianceStatus.Compliant}
                  />
                  <div className={`h-full border-l-4 border-l-${opt.color} bg-white border border-slate-200 p-4 rounded-xl rounded-l-none transition-all duration-200 peer-checked:shadow-lg peer-checked:border-accent/40 peer-checked:bg-slate-50 shadow-sm group-hover:bg-slate-50`}>
                    <div className="flex flex-col h-full">
                      <div className="flex items-center gap-2 mb-2">
                        <opt.icon className={`w-4 h-4 text-${opt.color}`} />
                        <span className="text-xs font-bold text-slate-700 truncate">{opt.id}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium leading-tight">{opt.desc}</p>
                    </div>
                    <div className="absolute top-4 right-4 w-4 h-4 rounded-full border-2 border-slate-200 flex items-center justify-center peer-checked:border-accent">
                      <div className="w-2 h-2 rounded-full bg-accent opacity-0 transition-opacity peer-checked:opacity-100"></div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-10 flex gap-4">
            <button 
              type="reset"
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-white border border-slate-300 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Cancel Entry</span>
            </button>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit to Verification Pipeline</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>

      {/* Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed top-8 right-8 z-[100] bg-white rounded-2xl shadow-2xl border border-slate-100 p-1 pr-6 flex items-center gap-4 min-w-[320px]"
          >
            <div className="w-14 h-14 bg-success/10 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-slate-800">Data Submitted Successfully</h4>
              <p className="text-xs text-slate-500 font-medium">Record is now in queue for verification.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-4 h-4 text-slate-400" />
            </button>
            <div className="absolute bottom-0 left-[70px] right-0 h-1 bg-slate-100 rounded-full overflow-hidden">
               <motion.div 
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 5, ease: 'linear' }}
                className="h-full bg-success"
               />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
