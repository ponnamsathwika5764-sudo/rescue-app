// Mesh & Hero Tab: Offline Mesh Hop Animation + Missed Call SOS + Hero Network Map (Green Dots)
(function () {
  window.RescueAI = window.RescueAI || {};
  const { useState } = React;

  const MESH_NODES = [
    { id: 1, title: 'Phone 1', sub: 'Your Phone (SOS)', te: 'మీ ఫోన్', dist: '0m' },
    { id: 2, title: 'Phone 2', sub: 'Ramesh Relay', te: 'రమేష్ ఫోన్', dist: '120m' },
    { id: 3, title: 'Phone 3', sub: 'Lakshmi Relay', te: 'లక్ష్మి ఫోన్', dist: '280m' },
    { id: 4, title: 'Reached Warehouse', sub: 'Kukatpally Hub', te: 'గిడ్డంగి చేరింది', dist: '450m' }
  ];

  const HEROES = [
    {
      id: 'raju',
      name: 'Auto Driver Raju',
      distance: '500m away',
      status: 'Accepted to deliver Medicine for Rs.150',
      te: 'ఆటో డ్రైవర్ రాజు - 500మీ దూరంలో - రూ.150 కి మందులు తెస్తున్నారు',
      badge: '🛺 Auto Rickshaw • Active',
      x: 68,
      y: 38
    },
    {
      id: 'padma',
      name: 'Nurse Padma',
      distance: '320m away',
      status: 'Ready with First-Aid Kit (Free)',
      te: 'నర్స్ పద్మ - 320మీ దూరంలో - ప్రథమ చికిత్స కిట్ సిద్ధంగా ఉంది',
      badge: '🩺 Medical Hero',
      x: 34,
      y: 62
    },
    {
      id: 'suresh',
      name: 'Boatman Suresh',
      distance: '750m away',
      status: 'Inflatable Rescue Boat • 4 seats',
      te: 'సురేష్ - 750మీ దూరంలో - రెస్క్యూ బోట్ సిద్ధం',
      badge: '🚤 Flood Boat',
      x: 78,
      y: 72
    }
  ];

  function MeshHeroTab({
    onSpeak,
    meshHop,
    onTriggerMeshHop,
    missedCallState,
    onTriggerMissedCall,
    onAddLog
  }) {
    const [selectedHero, setSelectedHero] = useState(HEROES[0]);
    const [acceptedDelivery, setAcceptedDelivery] = useState(false);

    return (
      <div className="space-y-3.5 pb-4">
        {/* 1. OFFLINE MESH HOPPING ANIMATION */}
        <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-md border border-slate-700">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white px-2.5 py-0.5 rounded-full">
                📡 NO INTERNET • 0G MESH ACTIVE
              </span>
              <h2 className="text-base font-black mt-1.5">
                Offline Mesh Hopping • ఇంటర్నెట్ లేని మెష్
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onSpeak('SOS hopping Phone 1 to Phone 2 to Phone 3 to Reached Warehouse without internet');
                onTriggerMeshHop();
              }}
              className="shrink-0 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-3 py-2 rounded-xl shadow active:scale-95 transition"
            >
              🔄 Replay Hop
            </button>
          </div>

          {/* Chain status label */}
          <div className="mt-2.5 bg-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-amber-300">
            SOS hopping Phone 1 → Phone 2 → Phone 3 → Reached Warehouse
          </div>

          {/* Animated 4-node chain */}
          <div className="mt-4 relative">
            <div className="grid grid-cols-4 gap-1.5 relative z-10">
              {MESH_NODES.map((node, idx) => {
                const reached = meshHop >= idx;
                const active = meshHop === idx;
                return (
                  <div key={node.id} className="flex flex-col items-center text-center">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black border-2 transition-all duration-300 ${
                        active
                          ? 'bg-emerald-400 text-slate-950 border-white scale-110 ring-4 ring-emerald-400/40'
                          : reached
                          ? 'bg-emerald-700 text-white border-emerald-400'
                          : 'bg-slate-800 text-slate-400 border-slate-600'
                      }`}
                    >
                      {idx === 3 ? '🏠' : '📱'}
                    </div>
                    <p className="text-[11px] font-black mt-1.5 leading-tight">{node.title}</p>
                    <p className="text-[9px] text-slate-300 leading-tight">{node.te}</p>
                    <span className="text-[9px] text-emerald-300 font-bold mt-0.5">{node.dist}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs bg-emerald-950/80 border border-emerald-700 rounded-xl px-3 py-2">
            <span className="font-bold text-emerald-300">
              {meshHop === 3
                ? '✅ Reached Warehouse without Internet!'
                : `📡 Hopping packet: Step ${meshHop + 1} of 4...`}
            </span>
            <span className="text-slate-300 font-semibold">Bluetooth + Wi-Fi Direct</span>
          </div>
        </div>

        {/* 2. MISSED CALL SOS */}
        <div className="bg-white border-2 border-emerald-500 rounded-2xl p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold text-emerald-700 uppercase">
                📞 Feature Phone SOS • మిస్డ్ కాల్ SOS
              </span>
              <h3 className="text-base font-black text-slate-900 mt-0.5">
                Give Missed Call to 1800-RESCUE
              </h3>
              <p className="text-xs text-slate-600">
                1800-RESCUE కు మిస్డ్ కాల్ ఇవ్వండి — AI గుర్తిస్తుంది
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onSpeak('Give Missed Call to 1800 RESCUE. AI Detected: Kukatpally, Need Water');
                onTriggerMissedCall();
              }}
              className="shrink-0 bg-[#25D366] hover:bg-emerald-600 text-white font-black text-xs px-3.5 py-2.5 rounded-xl shadow active:scale-95 transition"
            >
              📞 Missed Call
            </button>
          </div>

          {missedCallState === 'calling' && (
            <div className="mt-2.5 bg-amber-50 border border-amber-300 rounded-xl p-2.5 text-xs font-bold text-amber-900">
              ⏳ Ringing 1800-RESCUE... Hanging up automatically (Zero balance needed)...
            </div>
          )}

          {missedCallState === 'detected' && (
            <div className="mt-2.5 bg-emerald-50 border border-emerald-400 rounded-xl p-2.5">
              <p className="text-sm font-black text-emerald-900">
                🤖 AI Detected: Kukatpally, Need Water
              </p>
              <p className="text-xs text-emerald-800">
                AI గుర్తించింది: కూకట్‌పల్లి, నీరు కావాలి ✓✓
              </p>
            </div>
          )}
        </div>

        {/* 3. HERO NETWORK MAP WITH GREEN DOTS */}
        <div className="bg-white border-2 border-emerald-600 rounded-2xl p-3.5 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-[11px] font-extrabold text-emerald-700 uppercase">
                🟢 Hero Network • స్థానిక హీరోల మ్యాప్
              </span>
              <h3 className="text-base font-black text-slate-900">
                Kukatpally Flood Zone Helpers
              </h3>
            </div>
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
              3 Green Dots
            </span>
          </div>

          {/* Interactive SVG Map */}
          <div className="relative rounded-2xl overflow-hidden border border-emerald-200 bg-[#ECFDF5]">
            <svg viewBox="0 0 320 180" className="w-full h-44" role="img" aria-label="Kukatpally Hero Network Map">
              {/* Flooded blue areas */}
              <path d="M0 115 Q80 95 150 130 T320 120 L320 180 L0 180 Z" fill="#BAE6FD" opacity="0.7" />
              <path d="M180 0 Q220 55 320 45 L320 0 Z" fill="#BAE6FD" opacity="0.55" />
              {/* Roads */}
              <path d="M15 90 L305 55" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
              <path d="M120 15 L145 168" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
              {/* Route from Raju to User */}
              <path
                d="M128 82 L218 68"
                stroke="#16A34A"
                strokeWidth="3.5"
                strokeDasharray="6 4"
                strokeLinecap="round"
              />
              {/* Relief Warehouse */}
              <g transform="translate(262, 18)">
                <rect x="-14" y="-10" width="28" height="20" rx="5" fill="#0F172A" />
                <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">HUB</text>
              </g>
              {/* Your SOS Pin */}
              <g transform="translate(128, 82)">
                <circle r="14" fill="#EF4444" opacity="0.22" />
                <circle r="7" fill="#DC2626" stroke="#ffffff" strokeWidth="2.5" />
                <text x="0" y="21" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="bold">YOU</text>
              </g>
              {/* Green Dots for Heroes */}
              {HEROES.map((hero) => {
                const cx = (hero.x / 100) * 320;
                const cy = (hero.y / 100) * 180;
                const active = selectedHero.id === hero.id;
                return (
                  <g
                    key={hero.id}
                    transform={`translate(${cx}, ${cy})`}
                    onClick={() => {
                      setSelectedHero(hero);
                      onSpeak(`${hero.name}, ${hero.distance}. ${hero.status}`);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle r={active ? 18 : 12} fill="#22C55E" opacity="0.28" />
                    <circle
                      r={active ? 9 : 7}
                      fill="#16A34A"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                    <text
                      x="0"
                      y="-12"
                      textAnchor="middle"
                      fill="#065F46"
                      fontSize="9"
                      fontWeight="bold"
                    >
                      {hero.name.split(' ').slice(-1)[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Highlighted Hero Card (Raju featured) */}
          <div className="mt-3 bg-emerald-50 border-2 border-emerald-400 rounded-xl p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-200 px-2 py-0.5 rounded-full">
                {selectedHero.badge}
              </span>
              <span className="text-xs font-black text-emerald-700">🟢 {selectedHero.distance}</span>
            </div>
            <p className="text-sm font-black text-slate-900 mt-1.5">
              {selectedHero.name} - {selectedHero.distance} - {selectedHero.status}
            </p>
            <p className="text-xs text-emerald-900 mt-0.5 font-semibold">{selectedHero.te}</p>

            <div className="mt-2.5 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setAcceptedDelivery(true);
                  onSpeak(`Confirmed ${selectedHero.name}. Help is on the way.`);
                  onAddLog('Hero Agent', `Confirmed ${selectedHero.name} (${selectedHero.distance})`);
                }}
                className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs py-2.5 rounded-xl shadow active:scale-95 transition"
              >
                {acceptedDelivery ? '✅ Delivery Confirmed ✓✓' : '✓ Confirm Hero Delivery'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedHero(HEROES[0])}
                className="bg-white border border-emerald-400 text-emerald-900 font-bold text-xs px-3 py-2.5 rounded-xl"
              >
                Raju
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  window.RescueAI.MeshHeroTab = MeshHeroTab;
})();
