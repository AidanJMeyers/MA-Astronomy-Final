import React, { useState } from 'react';
import { UNITS } from '../data/chapters.js';

// Every chapter's high-yield list (and, optionally, its mnemonics and key
// numbers) on one page: the night-before / morning-of cram sheet.
export default function CramSheetView({ chapters, onNavigate }) {
  const [showMnem, setShowMnem] = useState(true);
  const [showLaws, setShowLaws] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white rounded-xl p-6 shadow-lg">
        <div className="text-xs uppercase tracking-wider font-bold text-amber-100">AST 1002 · Final Exam</div>
        <h1 className="text-3xl font-bold mt-1">⚡ Cumulative Cram Sheet</h1>
        <p className="text-amber-50 mt-2 max-w-3xl text-sm">
          The “if you remember nothing else” list from all {chapters.length} chapters on one page, in exam order. Read it the night
          before and again the morning of. Click a chapter title to jump to its full study guide.
        </p>
        <div className="flex flex-wrap gap-2 mt-4 print:hidden">
          <button onClick={() => setShowMnem(!showMnem)} className={`px-3 py-1.5 rounded text-xs font-semibold ${showMnem ? 'bg-white text-rose-600' : 'bg-white/20 text-white'}`}>
            🔞 Mnemonics {showMnem ? 'on' : 'off'}
          </button>
          <button onClick={() => setShowLaws(!showLaws)} className={`px-3 py-1.5 rounded text-xs font-semibold ${showLaws ? 'bg-white text-rose-600' : 'bg-white/20 text-white'}`}>
            🔢 Key numbers & laws {showLaws ? 'on' : 'off'}
          </button>
          <button onClick={() => window.print()} className="px-3 py-1.5 rounded text-xs font-semibold bg-white/20 text-white hover:bg-white/30">
            🖨️ Print
          </button>
        </div>
      </div>

      {UNITS.map((u) => (
        <section key={u.name} className="space-y-4">
          <h2 className="text-lg font-bold text-slate-800 border-b-2 border-slate-300 pb-1">{u.name}</h2>
          {chapters.filter((c) => u.ids.includes(c.id)).map((ch) => {
            const kr = ch.keyReview || {};
            return (
              <div key={ch.id} className="bg-white border border-slate-200 rounded-lg shadow-sm break-inside-avoid">
                <button onClick={() => onNavigate(`ch${ch.id}`)} className="w-full text-left px-4 py-2 border-b border-slate-100 hover:bg-sky-50">
                  <span className="text-[11px] font-bold text-sky-700 uppercase mr-2">{ch.label}</span>
                  <span className="font-semibold text-slate-900">{ch.title}</span>
                </button>
                <div className="p-4 space-y-3">
                  <ol className="list-decimal ml-5 space-y-1.5 text-sm text-slate-800">
                    {(kr.highYield || []).map((h, i) => <li key={i} className="pl-1 leading-relaxed">{h}</li>)}
                  </ol>
                  {showLaws && (kr.laws || []).length > 0 && (
                    <div className="grid md:grid-cols-2 gap-x-4 gap-y-1 text-xs border-t border-slate-100 pt-3">
                      {kr.laws.map((l, i) => (
                        <div key={i}><span className="font-semibold text-violet-800">{l.name}:</span> <span className="text-slate-700">{l.desc}</span></div>
                      ))}
                    </div>
                  )}
                  {showMnem && (kr.mnemonics || []).length > 0 && (
                    <div className="grid md:grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                      {kr.mnemonics.map((m, i) => (
                        <div key={i} className="text-xs bg-fuchsia-50 border border-fuchsia-200 rounded p-2">
                          <span className="font-bold text-fuchsia-800 uppercase text-[10px] tracking-wide">{m.name}</span>
                          <div className="text-slate-900">“{m.mnemonic}”</div>
                          {m.means && <div className="text-slate-600 mt-0.5">→ {m.means}</div>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
