// Main RescueAI Application Shell
(function () {
  window.RescueAI = window.RescueAI || {};
  const { useState, useEffect, useCallback, useRef } = React;

  const INITIAL_LOGS = [
    { id: 1, agent: 'Mesh Agent', message: 'Found 4 phones', time: 'Just now' },
    { id: 2, agent: 'Voice Agent', message: 'Heard Need Water', time: '1m ago' },
    { id: 3, agent: 'Sign Agent', message: 'Showing Sign Video', time: '2m ago' },
    { id: 4, agent: 'Hero Agent', message: 'Found Raju', time: '3m ago' }
  ];

  const TABS = [
    { id: 'home', icon: '🏠', en: 'Home', te: 'హోమ్' },
    { id: 'blind', icon: '🔊', en: 'Blind', te: 'ఆడియో' },
    { id: 'deaf', icon: '🤟', en: 'Deaf', te: 'వీడియో' },
    { id: 'mesh', icon: '📡', en: 'Mesh', te: 'మెష్' },
    { id: 'live', icon: '🤖', en: 'Live AI', te: 'లైవ్' }
  ];

  function App() {
    const { HomeTab, BlindModeTab, DeafModeTab, MeshHeroTab, LiveAgentsTab } = window.RescueAI;

    const [activeTab, setActiveTab] = useState('home');
    const [voiceEnabled, setVoiceEnabled] = useState(true);
    const [voiceBanner, setVoiceBanner] = useState('Tap any button — Telugu + English Audio Ready');
    const [logs, setLogs] = useState(INITIAL_LOGS);
    const [liveRequests, setLiveRequests] = useState([]);
    const [lastTapAction, setLastTapAction] = useState(null);

    // SOS Modal & Saved Confirmation State (top-level in App.jsx)
    const [showSosModal, setShowSosModal] = useState(false);
    const [sosSavedBanner, setSosSavedBanner] = useState(false);
    const [volunteerSavedBanner, setVolunteerSavedBanner] = useState(false);
    const [sosName, setSosName] = useState('');
    const [sosLocation, setSosLocation] = useState('Kukatpally');
    const [sosNeed, setSosNeed] = useState('Water');
    const [sosPeople, setSosPeople] = useState('2');

    // Offline Mesh Hopping State (0..3)
    const [meshHop, setMeshHop] = useState(3);
    const meshTimerRef = useRef(null);

    // Missed Call SOS State
    const [missedCallState, setMissedCallState] = useState('idle'); // idle | calling | detected

    // Silent Red Flash + Vibrate Overlay State
    const [flashAlert, setFlashAlert] = useState(null); // null | { mode: 'deaf' | 'arrival', title, sub }

    useEffect(() => {
      window.RescueAI.audio.setSpeechListener(({ text, silent }) => {
        if (silent) {
          setVoiceBanner('🔇 Silent Visual Mode Active (No Sound)');
        } else {
          setVoiceBanner(`🔊 "${text}"`);
        }
      });
    }, []);

    const handleSpeak = useCallback(
      (text, opts = {}) => {
        window.RescueAI.audio.speak(text, { ...opts, enabled: voiceEnabled });
      },
      [voiceEnabled]
    );

    const handleAddLog = useCallback((agent, message) => {
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLogs((prev) => [{ id: Date.now() + Math.random(), agent, message, time }, ...prev]);
    }, []);

    const handleSaveSosRequest = useCallback(
      ({ name, location, need, people }) => {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const newReq = {
          id: Date.now(),
          kind: 'sos',
          name,
          location,
          need,
          people,
          time
        };
        setLiveRequests((prev) => [newReq, ...prev]);
        handleAddLog('Mesh Agent', `SOS Saved: ${name} at ${location} needs ${need} (${people} people)`);
        handleAddLog('Hero Agent', `Dispatched volunteer to ${location} for ${name}`);
      },
      [handleAddLog]
    );

    const handleSaveVolunteer = useCallback(
      ({ name, phone, location, skill }) => {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const newEntry = {
          id: Date.now(),
          kind: 'volunteer',
          name,
          phone,
          location,
          skill,
          time
        };
        setLiveRequests((prev) => [newEntry, ...prev]);
        setVolunteerSavedBanner(true);
        handleAddLog('Hero Agent', `Volunteer Registered: ${name} (${phone}) at ${location} - ${skill}`);
        handleSpeak('Thank you! You are registered as Volunteer.');
      },
      [handleAddLog, handleSpeak]
    );

    const handleSaveSupplies = useCallback(
      ({ name, location, supply, quantity }) => {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const newEntry = {
          id: Date.now(),
          kind: 'supplies',
          name,
          location,
          supply,
          quantity,
          time
        };
        setLiveRequests((prev) => [newEntry, ...prev]);
        setVolunteerSavedBanner(true);
        handleAddLog('Mesh Agent', `Supplies Shared: ${name} at ${location} - ${supply} (${quantity})`);
        handleSpeak('Thank you! You are registered as Volunteer.');
      },
      [handleAddLog, handleSpeak]
    );

    const handleOpenSosForm = useCallback(() => {
      setSosSavedBanner(false);
      setShowSosModal(true);
    }, []);

    const handleSosFormSubmit = useCallback(
      (e) => {
        e.preventDefault();
        const cleanName = sosName.trim() || 'Village Resident';
        const cleanLocation = sosLocation.trim() || 'Kukatpally';
        const cleanPeople = Math.max(1, parseInt(sosPeople, 10) || 1);

        handleSaveSosRequest({
          name: cleanName,
          location: cleanLocation,
          need: sosNeed,
          people: cleanPeople
        });

        setShowSosModal(false);
        setSosSavedBanner(true);
        setSosName('');
        setSosPeople('2');
        handleSpeak('Request Saved! Volunteer is on the way.');
      },
      [sosName, sosLocation, sosNeed, sosPeople, handleSaveSosRequest, handleSpeak]
    );

    const NEED_OPTIONS = [
      { id: 'Food', icon: '🍚', te: 'ఆహారం' },
      { id: 'Water', icon: '💧', te: 'నీరు' },
      { id: 'Doctor', icon: '🩺', te: 'డాక్టర్' },
      { id: 'Shelter', icon: '🏠', te: 'ఆశ్రయం' }
    ];

    const handleTriggerMeshHop = useCallback(() => {
      if (meshTimerRef.current) clearInterval(meshTimerRef.current);
      setMeshHop(0);
      window.RescueAI.audio.playTone('hop');
      let step = 0;
      meshTimerRef.current = setInterval(() => {
        step += 1;
        setMeshHop(step);
        window.RescueAI.audio.playTone('hop');
        if (step >= 3) {
          clearInterval(meshTimerRef.current);
          handleAddLog('Mesh Agent', 'SOS hopped Phone 1 -> Phone 2 -> Phone 3 -> Reached Warehouse');
        }
      }, 700);
    }, [handleAddLog]);

    const handleTriggerMissedCall = useCallback(() => {
      setMissedCallState('calling');
      setTimeout(() => {
        setMissedCallState('detected');
        window.RescueAI.audio.vibrate([150, 80, 150]);
        handleAddLog('Voice Agent', 'Missed Call 1800-RESCUE -> AI Detected: Kukatpally, Need Water');
      }, 1100);
    }, [handleAddLog]);

    const triggerSilentFlash = useCallback(
      (mode = 'deaf') => {
        // Strictly NO sound for Deaf Flash Alert!
        window.RescueAI.audio.vibrate([350, 150, 350, 150, 500]);
        setFlashAlert(
          mode === 'arrival'
            ? {
                mode: 'arrival',
                title: 'RAJU ARRIVED WITH WATER!',
                sub: 'రాజు నీటితో మీ ఇంటికి చేరుకున్నారు • Vibration + Red Flash Alert'
              }
            : {
                mode: 'deaf',
                title: 'SILENT RED FLASH ALERT',
                sub: '🔇 NO SOUND • Screen Flashing RED + Vibrating for Deaf Safety'
              }
        );
        handleAddLog(
          'Sign Agent',
          mode === 'arrival'
            ? 'Triggered Arrival Vibration + Red Flash (Raju outside)'
            : 'Tested Silent Red Flash Alert + Vibration (No Sound)'
        );
      },
      [handleAddLog]
    );

    useEffect(() => {
      if (!flashAlert) return;
      const t = setTimeout(() => setFlashAlert(null), 3200);
      return () => clearTimeout(t);
    }, [flashAlert]);

    const handleTabChange = (tab) => {
      setActiveTab(tab.id);
      if (tab.id === 'mesh') {
        handleTriggerMeshHop();
      }
      if (tab.id !== 'deaf') {
        handleSpeak(`${tab.en} mode`);
      } else {
        setVoiceBanner('🤟 Deaf Visual Mode — Video, Flash & Images');
      }
    };

    return (
      <div className={`min-h-screen bg-slate-900 flex justify-center ${flashAlert ? 'animate-vibrate' : ''}`}>
        {/* Full-screen Red Flash Overlay (Zero Sound) */}
        {flashAlert && (
          <div
            onClick={() => setFlashAlert(null)}
            role="alert"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center text-white animate-red-strobe cursor-pointer"
          >
            <div className="bg-black/75 border-4 border-white rounded-3xl p-6 max-w-sm shadow-2xl">
              <p className="text-5xl mb-3">{flashAlert.mode === 'arrival' ? '🛺💧' : '🚨🔇'}</p>
              <h2 className="text-2xl font-black tracking-tight">{flashAlert.title}</h2>
              <p className="text-sm font-bold text-amber-300 mt-2">{flashAlert.sub}</p>
              <p className="text-xs text-slate-300 mt-4">Tap anywhere to dismiss • ఆపడానికి నొక్కండి</p>
            </div>
          </div>
        )}

        {/* SOS Popup Form Modal (Top-Level in App.jsx) */}
        {showSosModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sos-modal-title"
            className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3"
          >
            <div className="bg-white w-full max-w-[400px] rounded-3xl shadow-2xl border-4 border-red-500 overflow-hidden animate-fadeIn">
              <div className="bg-red-600 text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-red-100">
                    🆘 Emergency SOS Form • అత్యవసర ఫారమ్
                  </p>
                  <h2 id="sos-modal-title" className="text-lg font-black leading-tight">
                    I NEED HELP • నాకు సహాయం కావాలి
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close SOS Form"
                  onClick={() => setShowSosModal(false)}
                  className="w-8 h-8 rounded-full bg-red-800 hover:bg-red-900 text-white font-black flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSosFormSubmit} className="p-4 space-y-3">
                <div>
                  <label htmlFor="sos-name" className="block text-xs font-extrabold text-slate-800 mb-1">
                    Name • పేరు
                  </label>
                  <input
                    id="sos-name"
                    type="text"
                    required
                    value={sosName}
                    onChange={(e) => setSosName(e.target.value)}
                    placeholder="Enter your name (e.g. Lakshmi)"
                    className="w-full rounded-xl border-2 border-slate-300 focus:border-red-500 focus:outline-none px-3 py-2.5 text-sm font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="sos-location" className="block text-xs font-extrabold text-slate-800 mb-1">
                    Location • ప్రాంతం
                  </label>
                  <input
                    id="sos-location"
                    type="text"
                    required
                    value={sosLocation}
                    onChange={(e) => setSosLocation(e.target.value)}
                    placeholder="Village / Area (e.g. Kukatpally)"
                    className="w-full rounded-xl border-2 border-slate-300 focus:border-red-500 focus:outline-none px-3 py-2.5 text-sm font-bold text-slate-900"
                  />
                </div>

                <div>
                  <span className="block text-xs font-extrabold text-slate-800 mb-1.5">
                    Need • ఏమి కావాలి?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {NEED_OPTIONS.map((opt) => {
                      const active = sosNeed === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSosNeed(opt.id);
                            handleSpeak(opt.id);
                          }}
                          className={`rounded-xl py-2 px-2.5 border-2 font-black text-xs flex items-center gap-2 transition ${
                            active
                              ? 'bg-red-600 text-white border-red-800 shadow'
                              : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-lg">{opt.icon}</span>
                          <span className="text-left leading-tight">
                            {opt.id}
                            <span className="block text-[10px] font-bold opacity-85">{opt.te}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="sos-people" className="block text-xs font-extrabold text-slate-800 mb-1">
                    How many people • ఎంత మంది?
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="sos-people"
                      type="number"
                      min="1"
                      max="100"
                      required
                      value={sosPeople}
                      onChange={(e) => setSosPeople(e.target.value)}
                      className="w-24 rounded-xl border-2 border-slate-300 focus:border-red-500 focus:outline-none px-3 py-2 text-sm font-black text-slate-900"
                    />
                    <div className="flex gap-1.5 flex-1">
                      {['1', '2', '4', '6'].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSosPeople(num)}
                          className={`flex-1 py-2 rounded-xl text-xs font-black border ${
                            String(sosPeople) === num
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-100 text-slate-800 border-slate-300'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-base py-3 rounded-2xl shadow-lg active:scale-[0.98] transition"
                >
                  🆘 Submit SOS Request • పంపండి
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Mobile-first WhatsApp Frame */}
        <div className="w-full max-w-[440px] min-h-screen bg-[#EFEAE2] flex flex-col shadow-2xl relative">
          {/* WhatsApp Top Bar */}
          <header className="bg-[#075E54] text-white px-3.5 pt-3 pb-2.5 shadow-md sticky top-0 z-30">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-xl shadow-inner shrink-0">
                  🛟
                </div>
                <div className="min-w-0">
                  <h1 className="text-base font-black leading-tight truncate">
                    RescueAI <span className="font-semibold text-emerald-200 text-xs">• For Everyone</span>
                  </h1>
                  <p className="text-[11px] text-emerald-100 font-semibold truncate">
                    అందరి కోసం • Kukatpally Flood Mesh
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="bg-emerald-950/60 border border-emerald-400/50 text-emerald-200 text-[10px] font-extrabold px-2 py-1 rounded-full">
                  ● 0G OFFLINE
                </span>
                <button
                  type="button"
                  aria-label="Toggle Voice Audio"
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className={`px-2.5 py-1 rounded-full text-xs font-black transition ${
                    voiceEnabled ? 'bg-[#25D366] text-slate-950' : 'bg-slate-700 text-slate-200'
                  }`}
                >
                  {voiceEnabled ? '🔊' : '🔇'}
                </button>
              </div>
            </div>

            {/* Live Spoken Caption Strip */}
            <div className="mt-2 bg-[#054D44] rounded-lg px-2.5 py-1 text-[11px] font-semibold text-amber-200 truncate">
              {voiceBanner}
            </div>
          </header>

          {/* Main Scrollable Content */}
          <main className="flex-1 p-3 overflow-y-auto">
            {activeTab === 'home' && (
              <HomeTab
                onSpeak={handleSpeak}
                onNavigate={setActiveTab}
                onAddLog={handleAddLog}
                onTriggerMissedCall={handleTriggerMissedCall}
                missedCallState={missedCallState}
                onSimulateArrival={() => triggerSilentFlash('arrival')}
                lastTapAction={lastTapAction}
                setLastTapAction={setLastTapAction}
                liveRequests={liveRequests}
                onOpenSosForm={handleOpenSosForm}
                sosSavedBanner={sosSavedBanner}
                onDismissSosBanner={() => setSosSavedBanner(false)}
                volunteerSavedBanner={volunteerSavedBanner}
                onDismissVolunteerBanner={() => setVolunteerSavedBanner(false)}
                onSaveVolunteer={handleSaveVolunteer}
                onSaveSupplies={handleSaveSupplies}
              />
            )}

            {activeTab === 'blind' && (
              <BlindModeTab
                onSpeak={handleSpeak}
                onAddLog={handleAddLog}
                onTriggerMeshHop={handleTriggerMeshHop}
              />
            )}

            {activeTab === 'deaf' && (
              <DeafModeTab
                onAddLog={handleAddLog}
                onTriggerSilentFlash={() => triggerSilentFlash('deaf')}
              />
            )}

            {activeTab === 'mesh' && (
              <MeshHeroTab
                onSpeak={handleSpeak}
                meshHop={meshHop}
                onTriggerMeshHop={handleTriggerMeshHop}
                missedCallState={missedCallState}
                onTriggerMissedCall={handleTriggerMissedCall}
                onAddLog={handleAddLog}
              />
            )}

            {activeTab === 'live' && (
              <LiveAgentsTab
                logs={logs}
                liveRequests={liveRequests}
                onSpeak={handleSpeak}
                onSimulateArrival={() => triggerSilentFlash('arrival')}
                onAddLog={handleAddLog}
              />
            )}
          </main>

          {/* Bottom WhatsApp-style Big Inclusive Navigation */}
          <nav
            aria-label="Primary Emergency Modes"
            className="sticky bottom-0 z-30 bg-white border-t-2 border-emerald-200 grid grid-cols-5 shadow-lg"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`py-2 px-1 flex flex-col items-center justify-center transition ${
                    active
                      ? 'bg-emerald-50 text-[#075E54] border-t-4 border-[#075E54]'
                      : 'text-slate-600 hover:bg-slate-50 border-t-4 border-transparent'
                  }`}
                >
                  <span className="text-xl leading-none">{tab.icon}</span>
                  <span className="text-[11px] font-black mt-1 leading-none">{tab.en}</span>
                  <span className="text-[9px] font-bold opacity-80 mt-0.5 leading-none">{tab.te}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    );
  }

  const rootEl = document.getElementById('root');
  if (ReactDOM.createRoot) {
    ReactDOM.createRoot(rootEl).render(<App />);
  } else {
    ReactDOM.render(<App />, rootEl);
  }
})();
