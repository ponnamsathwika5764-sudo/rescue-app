// Blind Mode Tab: Press & Speak Mic, Touch-to-Speak Every Button, Audio Instructions, Shake 3x SOS
(function () {
  window.RescueAI = window.RescueAI || {};
  const { useState, useEffect, useRef } = React;

  function BlindModeTab({ onSpeak, onAddLog, onTriggerMeshHop }) {
    const [listening, setListening] = useState(false);
    const [heardResult, setHeardResult] = useState('');
    const [audioPlaying, setAudioPlaying] = useState(false);
    const [shakeCount, setShakeCount] = useState(0);
    const [shakeSosSent, setShakeSosSent] = useState(false);
    const [lastSpokenBtn, setLastSpokenBtn] = useState('Every button speaks its name when touched');
    const lastAccelRef = useRef({ x: 0, y: 0, z: 0, lastTime: 0 });

    const shakeStepRef = useRef(null);

    const handleShakeStep = () => {
      setShakeCount((prev) => {
        const next = prev >= 3 ? 1 : prev + 1;
        if (next === 3) {
          setShakeSosSent(true);
          window.RescueAI.audio.vibrate([400, 150, 400, 150, 500]);
          onSpeak('SOS Sent by Shake! Stay inside, help is coming.', { tone: 'sos' });
          onAddLog('Mesh Agent', 'SOS Sent by Shake (3 shakes detected) -> Hopping to Warehouse');
          onTriggerMeshHop();
        } else {
          window.RescueAI.audio.vibrate([120]);
          onSpeak(`Shake ${next} of 3 detected`);
        }
        return next;
      });
    };

    shakeStepRef.current = handleShakeStep;

    // Real mobile accelerometer Shake Phone 3x listener
    useEffect(() => {
      const handleMotion = (event) => {
        const acc = event.accelerationIncludingGravity;
        if (!acc) return;
        const now = Date.now();
        if (now - lastAccelRef.current.lastTime < 350) return;

        const delta =
          Math.abs((acc.x || 0) - lastAccelRef.current.x) +
          Math.abs((acc.y || 0) - lastAccelRef.current.y) +
          Math.abs((acc.z || 0) - lastAccelRef.current.z);

        lastAccelRef.current = { x: acc.x || 0, y: acc.y || 0, z: acc.z || 0, lastTime: now };

        if (delta > 26 && shakeStepRef.current) {
          shakeStepRef.current();
        }
      };

      window.addEventListener('devicemotion', handleMotion);
      return () => window.removeEventListener('devicemotion', handleMotion);
    }, []);

    const handlePressAndSpeak = () => {
      setListening(true);
      setHeardResult('');
      onSpeak('Listening. Please speak your need.', { tone: 'tap' });

      setTimeout(() => {
        setListening(false);
        const msg = 'Listening... Heard: Naku Water Kavali - Location: Kukatpally';
        setHeardResult(msg);
        onSpeak('Heard: Naku Water Kavali. Location: Kukatpally. Sending help now.');
        onAddLog('Voice Agent', 'Heard Need Water (Naku Water Kavali - Kukatpally)');
      }, 650);
    };

    const handlePlayInstructions = () => {
      setAudioPlaying(true);
      onSpeak('Stay inside, Help is coming in 10 mins. Lopale undandi, padi nimishallo sahayam vastundi.', {
        tone: 'tap'
      });
      setTimeout(() => setAudioPlaying(false), 3800);
    };

    const speakButtonName = (nameEn, nameTe) => {
      const label = `${nameEn} — ${nameTe}`;
      setLastSpokenBtn(label);
      onSpeak(`${nameEn}. ${nameTe}`);
      onAddLog('Voice Agent', `Button spoken for Blind user: ${nameEn}`);
    };

    return (
      <div className="space-y-3.5 pb-4">
        {/* Header Card */}
        <div className="bg-indigo-900 text-white rounded-2xl p-3.5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider bg-indigo-700 px-2.5 py-1 rounded-full">
              🔊 Blind Accessibility • ఆడియో మోడ్
            </span>
            <span className="text-xs font-bold text-indigo-200">Touch-to-Speak ON</span>
          </div>
          <p className="text-sm font-bold mt-2">
            Every button speaks its name when touched • ప్రతి బటన్ నొక్కితే దాని పేరు వినిపిస్తుంది
          </p>
          <div className="mt-2 bg-indigo-950/70 rounded-xl px-3 py-1.5 text-xs text-amber-300 font-semibold">
            🔊 Last spoken: {lastSpokenBtn}
          </div>
        </div>

        {/* 1. BIG MIC BUTTON: Press & Speak */}
        <div className="bg-white border-2 border-indigo-400 rounded-2xl p-4 shadow-md text-center">
          <button
            type="button"
            onClick={handlePressAndSpeak}
            onFocus={() => setLastSpokenBtn('Press and Speak Microphone Button')}
            className={`w-full py-6 px-4 rounded-2xl text-white font-black shadow-lg transition active:scale-95 flex flex-col items-center justify-center gap-2 ${
              listening
                ? 'bg-red-600 animate-pulse ring-4 ring-red-200'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            <span className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-5xl shadow-inner">
              🎙️
            </span>
            <span className="text-2xl tracking-tight">
              {listening ? 'LISTENING...' : 'Press & Speak'}
            </span>
            <span className="text-base font-bold text-indigo-100">
              నొక్కి మాట్లాడండి (Telugu / English)
            </span>
          </button>

          {(listening || heardResult) && (
            <div className="mt-3 bg-emerald-50 border-2 border-emerald-400 rounded-xl p-3 text-left">
              <p className="text-xs font-extrabold text-emerald-700 uppercase">
                🎙️ Voice AI Result
              </p>
              <p className="text-sm font-black text-slate-900 mt-1">
                {listening
                  ? 'Listening... Speak in Telugu or English...'
                  : heardResult}
              </p>
              {!listening && (
                <p className="text-xs text-emerald-800 mt-1 font-semibold">
                  విన్నది: నాకు నీరు కావాలి • ప్రాంతం: కూకట్‌పల్లి ✓✓
                </p>
              )}
            </div>
          )}
        </div>

        {/* 2. AUDIO INSTRUCTIONS */}
        <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold text-amber-800 uppercase">
                📢 Audio Instructions • ఆడియో సూచనలు
              </p>
              <p className="text-base font-black text-slate-900 mt-0.5">
                "Stay inside, Help is coming in 10 mins"
              </p>
              <p className="text-xs font-bold text-amber-900 mt-0.5">
                "లోపలే ఉండండి, 10 నిమిషాల్లో సహాయం వస్తుంది"
              </p>
            </div>
            <button
              type="button"
              onClick={handlePlayInstructions}
              className={`shrink-0 px-4 py-3 rounded-xl font-black text-xs text-white shadow transition active:scale-95 ${
                audioPlaying ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {audioPlaying ? '🔊 Playing...' : '▶ Play Audio'}
            </button>
          </div>
          {/* Soundwave visualizer */}
          <div className="flex items-end gap-1 h-5 mt-2.5 px-1" aria-hidden="true">
            {[40, 80, 55, 95, 65, 90, 45, 75, 60, 85, 50, 70].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-full transition-all duration-300 ${
                  audioPlaying ? 'bg-amber-600 animate-bounce' : 'bg-amber-300'
                }`}
                style={{
                  height: audioPlaying ? `${h}%` : '30%',
                  animationDelay: `${i * 60}ms`
                }}
              />
            ))}
          </div>
        </div>

        {/* 3. SHAKE PHONE SOS (3x) */}
        <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold text-red-700 uppercase">
                📳 Shake Phone SOS • ఫోన్ 3 సార్లు ఊపండి
              </p>
              <p className="text-sm font-black text-slate-900 mt-0.5">
                Shake 3 times = Automatic SOS Sent
              </p>
              <p className="text-xs text-slate-600">
                Shakes detected: <span className="font-black text-red-700">{shakeCount} / 3</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleShakeStep}
              className="shrink-0 bg-red-600 hover:bg-red-700 text-white font-black text-xs px-3.5 py-3 rounded-xl shadow active:scale-90 transition"
            >
              📳 Shake ({shakeCount}/3)
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-2.5">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-2.5 rounded-full transition-all ${
                  shakeCount >= step ? 'bg-red-600' : 'bg-red-200'
                }`}
              />
            ))}
          </div>

          {shakeSosSent && (
            <div className="mt-2.5 bg-red-600 text-white rounded-xl p-2.5 font-black text-sm flex items-center justify-between shadow">
              <span>🚨 SOS Sent by Shake!</span>
              <span className="text-xs font-semibold">ఫోన్ ఊపి SOS పంపబడింది ✓✓</span>
            </div>
          )}
        </div>

        {/* 4. Every Button Speaks Its Name When Touched */}
        <div>
          <p className="text-xs font-extrabold text-slate-700 uppercase mb-2 px-1">
            Touch Any Tactile Button to Hear Name • తాకితే పేరు చెబుతుంది
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { icon: '💧', en: 'Need Water', te: 'నీరు కావాలి', bg: 'bg-sky-700' },
              { icon: '🍚', en: 'Need Food', te: 'ఆహారం కావాలి', bg: 'bg-orange-600' },
              { icon: '💊', en: 'Need Medicine', te: 'మందులు కావాలి', bg: 'bg-pink-700' },
              { icon: '🚤', en: 'Need Rescue Boat', te: 'పడవ సహాయం కావాలి', bg: 'bg-emerald-700' }
            ].map((item) => (
              <button
                key={item.en}
                type="button"
                onClick={() => speakButtonName(item.en, item.te)}
                onMouseEnter={() => setLastSpokenBtn(`${item.en} (${item.te})`)}
                className={`${item.bg} text-white rounded-2xl p-3.5 text-left shadow-md active:scale-95 transition`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-sm">🔊</span>
                </div>
                <p className="text-sm font-black mt-1.5">{item.en}</p>
                <p className="text-xs font-semibold opacity-90">{item.te}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  window.RescueAI.BlindModeTab = BlindModeTab;
})();
