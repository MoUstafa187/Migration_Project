"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pipelineSteps } from "@/lib/data";

export default function PipelineTimeline() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-emerald-500 to-amber-500 opacity-30" />

      <div className="space-y-8">
        {pipelineSteps.map((step, i) => {
          const isExpanded = expandedStep === step.step_id;
          const hasRoutes = step.conditional_routes && step.conditional_routes.length > 0;
          const hasOffices = step.regional_offices && step.regional_offices.length > 0;

          return (
            <motion.div
              key={step.step_id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="relative pl-16"
            >
              {/* Step number */}
              <div className="absolute left-0 top-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-lg border border-blue-500/30 shadow-lg shadow-blue-500/10">
                {step.icon || step.step_id}
              </div>

              <div className="glass-card overflow-hidden">
                {/* Main content - clickable if has routes */}
                <button
                  onClick={() => setExpandedStep(isExpanded ? null : step.step_id)}
                  className="w-full p-6 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2">
                        {step.step_name}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    {(hasRoutes || hasOffices) && (
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        className="text-slate-400 text-lg ml-3 shrink-0 mt-1"
                      >
                        ▾
                      </motion.span>
                    )}
                  </div>

                  {/* Key stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                    <div className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5 text-sm">📍</span>
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 tracking-wider">Location</p>
                        <p className="text-xs text-slate-300">{step.location}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5 text-sm">💰</span>
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 tracking-wider">Est. Cost</p>
                        <p className="text-xs text-emerald-400 font-semibold">
                          EGP {step.estimated_cost_egp.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 mt-0.5 text-sm">⏱️</span>
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 tracking-wider">Processing</p>
                        <p className="text-xs text-slate-300">{step.processing_time_days} days</p>
                      </div>
                    </div>
                  </div>

                  {/* Dependencies & Post Actions */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {step.dependencies.map((dep) => (
                      <span key={dep} className="badge text-[10px]">Requires: {dep}</span>
                    ))}
                    {step.post_actions.map((action) => (
                      <span key={action} className="badge-success text-[10px]">→ {action}</span>
                    ))}
                  </div>

                  {/* Warnings */}
                  {step.warnings && step.warnings.length > 0 && (
                    <div className="mt-3 space-y-1">
                      {step.warnings.map((w, wi) => (
                        <div key={wi} className="flex items-start gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                          <span className="text-red-400 text-xs">⚠️</span>
                          <span className="text-xs text-red-300">{w}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </button>

                {/* Expanded: conditional routes */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t" style={{ borderColor: "var(--glass-border)" }}>
                        {/* Conditional Routes */}
                        {hasRoutes && (
                          <div className="mt-4">
                            <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-semibold">
                              Conditional Routes
                            </p>
                            <div className="space-y-3">
                              {step.conditional_routes!.map((route, ri) => (
                                <div
                                  key={ri}
                                  className="rounded-xl p-4 border"
                                  style={{
                                    background: "rgba(15, 23, 42, 0.5)",
                                    borderColor: "var(--glass-border)",
                                  }}
                                >
                                  <div className="flex items-start gap-2 mb-2">
                                    <span className="badge-warning text-[10px] shrink-0 mt-0.5">IF</span>
                                    <p className="text-xs text-amber-300 font-medium">{route.condition}</p>
                                  </div>
                                  <p className="text-xs text-slate-300 mb-2 pl-8">
                                    <span className="text-emerald-400 font-semibold">→ </span>
                                    {route.action}
                                  </p>
                                  {route.location && (
                                    <p className="text-[10px] text-slate-500 pl-8">📍 {route.location}</p>
                                  )}
                                  {route.portal && (
                                    <a
                                      href={route.portal}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[10px] text-blue-400 hover:text-blue-300 pl-8 mt-1 inline-block"
                                    >
                                      🔗 {route.portal} ↗
                                    </a>
                                  )}
                                  {route.note && (
                                    <p className="text-[10px] text-slate-500 pl-8 mt-1 italic">{route.note}</p>
                                  )}
                                  {route.required_documents && route.required_documents.length > 0 && (
                                    <div className="pl-8 mt-2 flex flex-wrap gap-1">
                                      {route.required_documents.map((doc) => (
                                        <span key={doc} className="badge text-[9px]">{doc}</span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Regional Offices */}
                        {hasOffices && (
                          <div className="mt-4">
                            <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-semibold">
                              Regional Offices
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {step.regional_offices!.map((office, oi) => (
                                <div key={oi} className="flex items-start gap-2">
                                  <span className="text-blue-400 text-xs mt-0.5">📍</span>
                                  <span className="text-xs text-slate-300">{office}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* UAE Digital Route */}
                        {step.uae_digital_route && (
                          <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                            <p className="text-xs text-emerald-400 font-semibold mb-1">🌐 UAE Digital Fast-Track</p>
                            <p className="text-xs text-slate-300">{step.uae_digital_route.description}</p>
                            <p className="text-[10px] text-emerald-400 mt-1">Portal: {step.uae_digital_route.portal}</p>
                          </div>
                        )}

                        {/* Notes */}
                        {step.notes && step.notes.length > 0 && (
                          <div className="mt-4">
                            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-semibold">Notes</p>
                            {step.notes.map((note, ni) => (
                              <p key={ni} className="text-xs text-slate-400 mb-1">• {note}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Total cost summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 glass-card p-6 text-center"
      >
        <p className="text-sm text-slate-400 mb-2">Estimated Total Document Preparation Cost</p>
        <p className="text-4xl font-bold text-emerald-400">
          EGP {pipelineSteps.reduce((sum, s) => sum + s.estimated_cost_egp, 0).toLocaleString()}
        </p>
        <p className="text-xs text-slate-500 mt-2">Excludes visa fees, travel, accommodation, and settlement fees</p>
        <p className="text-xs text-amber-400 mt-1">⚠️ Male diaspora military settlement: additional $5,000 via Banque Misr</p>
      </motion.div>
    </div>
  );
}
