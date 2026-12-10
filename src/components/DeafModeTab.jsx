// Deaf Mode Tab: Sign Language Video, Silent Red Flash + Vibrate Alert, 4 Image Cards, Helper Video Call
(function () {
  window.RescueAI = window.RescueAI || {};
  const { useState, useEffect } = React;

  const SIGN_STEPS = [
    { label: '1. HELP', te: 'సహాయం' },
    { label: '2. IS COMING', te: 'వస్తోంది' },
    { label: '3. STAY SAFE', te: 'సురక్షితంగా ఉండండి' }
  ];

  function DeafModeTab({ onAddLog, onTriggerSilentFlash }) {
    const {
      SignLanguageAvatar,
      WaterIllustration,
      FoodIllustration,
      MedicineIllustration,
      DoctorIllustration
    } = window.RescueAI.Illustrations;

    const [playingSign, setPlayingSign] = useState(false);
    const [signStep, setSignStep] = useState(0);
    const [selectedImageNeed, setSelectedImageNeed] = useState(null);
    const [videoCallState, setVideoCallState] = useState('idle'); // idle | connecting | joined

    useEffect(() => {
      if (!playingSign) return;
      const interval = setInterval(() => {
        setSignStep((s) => (s + 1) % 3);
      }, 950);
      return () => clearInterval(interval);
    }, [playingSign]);

    const handlePlaySignVideo = () => {
      const next = !playingSign;
      setPlayingSign(next);
      if (next) {
        onAddLog('Sign Agent', 'Showing Sign Video: "Help is Coming, Stay Safe"');
      }
    };

    const handleImageSelect = (need) => {
      setSelectedImageNeed(need);
      window.RescueAI.audio.vibrate([120]);
      onAddLog('Sign Agent', `Visual Card Selected: Need ${need.name} (No typing/speaking needed)`);
    };

    const handleConnectHelper = () => {
      if (videoCallState !== 'idle') return;
      setVideoCallState('connecting');
      window.RescueAI.audio.vibrate([100, 80, 100]);
      onAddLog('Sign Agent', 'Connecting to ISL Sign Language Helper...');
      setTimeout(() => {
        setVideoCallState('joined');
        window.RescueAI.audio.vibrate([200]);
        onAddLog('Sign Agent', 'Sign Language Helper Joined live video call');
      }, 1400);
    };

    const imageCards = [
      {
        id: 'Water',
        name: 'Water',
        te: 'నీరు',
        Illustration: WaterIllustration,
        border: 'border-sky-400',
        bg: 'bg-sky-50'
      },
      {
        id: 'Food',
        name: 'Food',
        te: 'ఆహారం',
        Illustration: FoodIllustration,
        border: 'border-amber-400',
        bg: 'bg-amber-50'
      },
      {
        id: 'Medicine',
        name: 'Medicine',
        te: 'మందులు',
        Illustration: MedicineIllustration,
        border: 'border-pink-400',
        bg: 'bg-pink-50'
      },
      {
        id: 'Doctor',
        name: 'Doctor',
        te: 'డాక్టర్',
        Illustration: DoctorIllustration,
        border: 'border-emerald-400',
        bg: 'bg-emerald-50'
      }
    ];

    return (
      <div className="space-y-3.5 pb-4">
        {/* Header Banner */}
        <div className="bg-teal-900 text-white rounded-2xl p-3.5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider bg-teal-700 px-2.5 py-1 rounded-full">
              🤟 Deaf Visual Mode • వీడియో + చిత్రాలు
            </span>
            <span className="text-xs font-bold text-teal-200">🔇 100% Visual</span>
          </div>
          <p className="text-sm font-bold mt-2">
            Sign Language Video, Red Flash Alerts & 1-Tap Picture Cards
          </p>
          <p className="text-xs text-teal-200">
            టైప్ చేయడం లేదా వినడం అవసరం లేదు — చిత్రం నొక్కండి చాలు
          </p>
        </div>

        {/* 1. SIGN LANGUAGE VIDEO CARD */}
        <div className="bg-white border-2 border-teal-500 rounded-2xl p-3.5 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-teal-800 uppercase">
              🤟 Sign Language Video • సైగ భాష వీడియో
            </span>
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                playingSign ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {playingSign ? '● PLAYING ISL' : 'OFFLINE READY'}
            </span>
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-slate-900">
            <SignLanguageAvatar playing={playingSign} step={signStep} />

            {/* Live Sign Caption Overlay */}
            <div className="absolute bottom-2 left-2 right-2 bg-black/80 backdrop-blur-sm text-white rounded-xl px-3 py-2 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-black text-amber-300">
                  {playingSign ? SIGN_STEPS[signStep].label : 'ISL MESSAGE'}
                </p>
                <p className="text-sm font-extrabold leading-tight">
                  "Help is Coming, Stay Safe"
                </p>
                <p className="text-[11px] text-teal-200">
                  "సహాయం వస్తోంది, సురక్షితంగా ఉండండి"
                </p>
              </div>
              {playingSign && (
                <span className="text-xs font-bold bg-teal-600 px-2 py-1 rounded-lg">
                  {SIGN_STEPS[signStep].te}
                </span>
              )}
            </div>
          </div>

          {/* Progress indicator */}
          <div className="grid grid-cols-3 gap-1.5 my-2.5">
            {SIGN_STEPS.map((st, idx) => (
              <div
                key={st.label}
                className={`text-center py-1 rounded-lg text-[11px] font-bold transition ${
                  playingSign && signStep === idx
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {st.label}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handlePlaySignVideo}
            className={`w-full py-3 rounded-xl font-black text-sm text-white shadow transition active:scale-95 ${
              playingSign ? 'bg-slate-800 hover:bg-slate-900' : 'bg-teal-600 hover:bg-teal-700'
            }`}
          >
            {playingSign ? '⏸ Pause Sign Video' : '▶ Play Sign Video'}
          </button>
        </div>

        {/* 2. SILENT FLASH ALERT */}
        <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-extrabold text-red-700 uppercase">
                🚨 Silent Visual Alert • శబ్దం లేని ఫ్లాష్ అలర్ట్
              </span>
              <h3 className="text-base font-black text-slate-900 mt-0.5">
                Red Screen Flash + Vibration (No Sound)
              </h3>
              <p className="text-xs text-slate-600">
                శబ్దం లేకుండా స్క్రీన్ ఎరుపు రంగులో మెరుస్తుంది + వైబ్రేషన్ వస్తుంది
              </p>
            </div>
            <button
              type="button"
              onClick={onTriggerSilentFlash}
              className="shrink-0 bg-red-600 hover:bg-red-700 text-white font-black text-xs px-3.5 py-3 rounded-xl shadow-md active:scale-95 transition"
            >
              ⚡ Test Flash Alert
            </button>
          </div>
        </div>

        {/* 3. IMAGE COMMUNICATION (4 Big Cards) */}
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-3.5 shadow-sm">
          <div className="mb-2.5">
            <h3 className="text-sm font-black text-slate-900">
              Tap Picture to Ask for Help • చిత్రం నొక్కండి
            </h3>
            <p className="text-xs text-slate-600">
              No typing or speaking needed • టైప్ లేదా మాట్లాడటం అవసరం లేదు
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {imageCards.map((card) => {
              const CardIllustration = card.Illustration;
              const isSelected = selectedImageNeed && selectedImageNeed.id === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleImageSelect(card)}
                  className={`rounded-2xl p-3 border-2 flex flex-col items-center text-center transition active:scale-95 ${
                    isSelected
                      ? 'bg-emerald-600 border-emerald-800 text-white ring-4 ring-emerald-200 shadow-lg'
                      : `${card.bg} ${card.border} text-slate-900 hover:brightness-95 shadow-sm`
                  }`}
                >
                  <div className="bg-white rounded-2xl p-1.5 shadow-sm mb-2">
                    <CardIllustration className="w-16 h-16" />
                  </div>
                  <p className="text-base font-black">{card.name}</p>
                  <p className={`text-xs font-bold ${isSelected ? 'text-emerald-100' : 'text-slate-700'}`}>
                    {card.te}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedImageNeed && (
            <div className="mt-3 bg-emerald-50 border-2 border-emerald-500 rounded-xl p-3">
              <p className="text-sm font-black text-emerald-900">
                ✅ Selected: Need {selectedImageNeed.name}, No typing or speaking needed
              </p>
              <p className="text-xs font-bold text-emerald-800 mt-0.5">
                ఎంచుకున్నారు: {selectedImageNeed.te} కావాలి • Mesh నెట్‌వర్క్‌కు పంపబడింది ✓✓
              </p>
            </div>
          )}
        </div>

        {/* 4. VIDEO CALL CARD: Connect to Sign Language Helper */}
        <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold text-emerald-400 uppercase">
                📹 Live ISL Interpreter • సైన్ లాంగ్వేజ్ సహాయకుడు
              </span>
              <h3 className="text-base font-black mt-0.5">
                Connect to Sign Language Helper
              </h3>
              <p className="text-xs text-slate-300">
                సైగ భాష తెలిసిన వాలంటీర్‌తో వీడియో కాల్
              </p>
            </div>
            {videoCallState === 'idle' && (
              <button
                type="button"
                onClick={handleConnectHelper}
                className="shrink-0 bg-[#25D366] hover:bg-emerald-600 text-slate-950 font-black text-xs px-3.5 py-3 rounded-xl shadow active:scale-95 transition"
              >
                📹 Connect
              </button>
            )}
          </div>

          {videoCallState === 'connecting' && (
            <div className="mt-3 bg-slate-800 border border-amber-400 rounded-xl p-3 flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-amber-400 animate-ping"></span>
              <div>
                <p className="text-sm font-black text-amber-300">Connecting...</p>
                <p className="text-xs text-slate-300">Matching nearest offline-relay ISL helper...</p>
              </div>
            </div>
          )}

          {videoCallState === 'joined' && (
            <div className="mt-3 bg-slate-800 border-2 border-emerald-500 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-emerald-400">
                  ✅ Connecting... Helper Joined
                </span>
                <button
                  type="button"
                  onClick={() => setVideoCallState('idle')}
                  className="text-xs bg-red-600 hover:bg-red-700 text-white font-bold px-2.5 py-1 rounded-lg"
                >
                  End Call
                </button>
              </div>
              <div className="rounded-xl overflow-hidden">
                <SignLanguageAvatar playing={true} step={1} compact={true} />
              </div>
              <p className="text-xs font-semibold text-emerald-100 bg-slate-900/90 p-2 rounded-lg">
                🤟 Ananya (ISL Helper): "I can see you clearly! Help & Water are on the way to Kukatpally."
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  window.RescueAI.DeafModeTab = DeafModeTab;
})();
