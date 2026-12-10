// Live Feed & AI Agents Logs Tab
(function () {
  window.RescueAI = window.RescueAI || {};

  function LiveAgentsTab({ logs, liveRequests, onSpeak, onSimulateArrival, onAddLog }) {
    return (
      <div className="space-y-3.5 pb-4">
        {/* 1. LIVE FEED (WhatsApp Delivery & Arrival Flash Card) */}
        <div className="bg-white border-2 border-[#25D366] rounded-2xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping"></span>
              LIVE FEED • లైవ్ స్టేటస్
            </span>
            <span className="text-xs font-bold text-emerald-700">✓✓ Offline Sync</span>
          </div>

          <div className="mt-3 bg-[#E7F8ED] rounded-xl p-3 border border-emerald-300">
            <p className="text-base font-black text-slate-900 leading-snug">
              🛺 Raju picked up Water, 5 mins away - You will get Vibration + Flash when he arrives
            </p>
            <p className="text-xs font-bold text-emerald-900 mt-1">
              రాజు నీరు తీసుకున్నారు, 5 నిమిషాల్లో వస్తారు — రాగానే వైబ్రేషన్ + ఫ్లాష్ వస్తుంది
            </p>
          </div>

          {liveRequests && liveRequests.length > 0 && (
            <div className="mt-2.5 space-y-2">
              {liveRequests.map((req) => (
                <div key={req.id} className="bg-red-50 border border-red-300 rounded-xl p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-red-700">
                      🆘 {req.name} • {req.location}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">{req.time}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">
                    Need: {req.need} • People: {req.people} — Volunteer is on the way ✓✓
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Progress route */}
          <div className="mt-3">
            <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
              <span>Warehouse ✓</span>
              <span className="text-emerald-700">Raju (500m) 🛺</span>
              <span>Your Home</span>
            </div>
            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#25D366] h-full w-2/3 rounded-full transition-all duration-500"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3">
            <button
              type="button"
              onClick={() =>
                onSpeak(
                  'Raju picked up Water, 5 mins away. You will get Vibration and Flash when he arrives.'
                )
              }
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs py-2.5 rounded-xl shadow active:scale-95 transition"
            >
              🔊 Read Status Aloud
            </button>
            <button
              type="button"
              onClick={onSimulateArrival}
              className="bg-red-600 hover:bg-red-700 text-white font-black text-xs py-2.5 rounded-xl shadow active:scale-95 transition"
            >
              ⚡ Simulate Arrival Flash
            </button>
          </div>
        </div>

        {/* 2. AI AGENTS LOGS */}
        <div className="bg-slate-950 text-slate-100 rounded-2xl p-4 shadow-md border border-slate-800">
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-wider">
                🤖 AI AGENTS LOGS • AI ఏజెంట్ల లైవ్ లాగ్స్
              </span>
              <h3 className="text-sm font-black text-white">
                Autonomous Offline Coordination
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddLog('Mesh Agent', 'Pinged 4 nearby village phones (0G OK)');
                onSpeak('Mesh Agent found 4 phones. Hero Agent found Raju.');
              }}
              className="bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg"
            >
              + Refresh Agents
            </button>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {logs.map((entry) => {
              const badgeColors = {
                'Mesh Agent': 'bg-sky-900 text-sky-300 border-sky-700',
                'Voice Agent': 'bg-indigo-900 text-indigo-300 border-indigo-700',
                'Sign Agent': 'bg-teal-900 text-teal-300 border-teal-700',
                'Hero Agent': 'bg-emerald-900 text-emerald-300 border-emerald-700'
              };
              const style = badgeColors[entry.agent] || 'bg-slate-800 text-slate-300 border-slate-700';

              return (
                <div
                  key={entry.id}
                  onClick={() => onSpeak(`${entry.agent}: ${entry.message}`)}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 flex items-start justify-between gap-2 cursor-pointer hover:border-slate-600 transition"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${style}`}>
                        {entry.agent}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{entry.time}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-100 mt-1">
                      {entry.agent}: {entry.message}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 shrink-0" aria-hidden="true">🔊</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  window.RescueAI.LiveAgentsTab = LiveAgentsTab;
})();
