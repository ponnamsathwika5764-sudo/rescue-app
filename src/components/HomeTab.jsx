// Home Tab: WhatsApp-familiar 3 Big Emotional Buttons + Live Feed Banner + Missed Call SOS
(function () {
  window.RescueAI = window.RescueAI || {};
  const { useState } = React;

  function HomeTab({
    onSpeak,
    onNavigate,
    onAddLog,
    onTriggerMissedCall,
    missedCallState,
    onSimulateArrival,
    lastTapAction,
    setLastTapAction,
    liveRequests,
    onOpenSosForm,
    sosSavedBanner,
    onDismissSosBanner
  }) {
    const {
      NeedHelpIllustration,
      CanHelpIllustration,
      SuppliesIllustration
    } = window.RescueAI.Illustrations;

    const [selectedRole, setSelectedRole] = useState(null);

    const handleBigButton = (roleKey, titleEn, titleTe, detailMsg) => {
      setSelectedRole(roleKey);
      // Prompt requirement: On tap, button speaks "Meeku sahayam kavala?"
      onSpeak('Meeku sahayam kavala?', { tone: roleKey === 'help' ? 'sos' : 'tap' });
      setLastTapAction({
        roleKey,
        titleEn,
        titleTe,
        spoken: 'Meeku sahayam kavala?',
        detailMsg,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      if (roleKey === 'help') {
        onOpenSosForm();
      } else {
        onAddLog('Mesh Agent', `Broadcasted "${titleEn}" via 4-phone Offline Mesh`);
      }
    };

    return (
      <div className="space-y-3 pb-4">
        {/* Saved Request Confirmation Message */}
        {sosSavedBanner && (
          <div
            role="status"
            className="bg-emerald-600 text-white rounded-2xl p-3.5 shadow-lg border-2 border-emerald-800 flex items-center justify-between gap-2 animate-fadeIn"
          >
            <div>
              <p className="text-base font-black">✅ Request Saved! Volunteer is on the way</p>
              <p className="text-xs font-bold text-emerald-100 mt-0.5">
                అభ్యర్థన సేవ్ అయింది! వాలంటీర్ వస్తున్నారు • Added to LIVE FEED ✓✓
              </p>
            </div>
            <button
              type="button"
              onClick={onDismissSosBanner}
              className="text-xs bg-emerald-800 px-2 py-1 rounded-lg font-bold"
            >
              OK
            </button>
          </div>
        )}

        {/* Live Feed WhatsApp-style Status Strip */}
        <div
          onClick={() => {
            onSpeak('Raju picked up Water, 5 mins away. You will get Vibration and Flash when he arrives');
            onNavigate('live');
          }}
          role="button"
          tabIndex={0}
          className="bg-[#E7F8ED] border-l-4 border-[#25D366] rounded-xl p-3 shadow-sm cursor-pointer active:scale-[0.99] transition"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-3 w-3 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-600"></span>
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  LIVE FEED • రాజు వస్తున్నారు ✓✓
                </p>
                <p className="text-sm font-bold text-slate-900 leading-snug mt-0.5">
                  Raju picked up Water, 5 mins away - You will get Vibration + Flash when he arrives
                </p>
                <p className="text-xs text-emerald-800 mt-0.5">
                  రాజు నీరు తీసుకున్నారు, 5 నిమిషాల్లో వస్తారు
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSimulateArrival();
              }}
              className="shrink-0 bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg shadow"
            >
              Test Arrival
            </button>
          </div>

          {/* Newly Saved User SOS Requests in LIVE FEED on Home */}
          {liveRequests && liveRequests.length > 0 && (
            <div className="mt-2.5 pt-2 border-t border-emerald-300 space-y-1.5">
              {liveRequests.map((req) => (
                <div
                  key={req.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeak(`SOS from ${req.name} at ${req.location}, need ${req.need} for ${req.people} people`);
                  }}
                  className="bg-white/90 border border-red-300 rounded-xl px-2.5 py-2 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black text-red-700">
                      🆘 {req.name} • {req.location} ({req.people} {req.people === 1 ? 'person' : 'people'})
                    </p>
                    <p className="text-xs font-bold text-slate-800">
                      Need: {req.need} • Volunteer Assigned ✓✓
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 shrink-0">{req.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Tap Any Big Button • పెద్ద బటన్ నొక్కండి
            </h2>
            <p className="text-xs text-slate-600">
              Works without internet • ఇంటర్నెట్ లేకుండా పనిచేస్తుంది
            </p>
          </div>
          <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
            🔊 Audio Ready
          </span>
        </div>

        {/* 3 BIG EMOTIONAL BUTTONS */}
        <div className="space-y-3">
          {/* 1. I NEED HELP */}
          <button
            type="button"
            onClick={() =>
              handleBigButton(
                'help',
                'I NEED HELP',
                'నాకు సహాయం కావాలి',
                'SOS Alert sent to nearby village phones & Raju (500m away) without internet.'
              )
            }
            className={`w-full text-left rounded-2xl p-3.5 border-2 shadow-md transition active:scale-[0.98] flex items-center gap-3.5 ${
              selectedRole === 'help'
                ? 'bg-red-600 border-red-800 text-white ring-4 ring-red-200'
                : 'bg-red-50 hover:bg-red-100 border-red-400 text-slate-900'
            }`}
          >
            <div className="shrink-0 bg-white rounded-2xl p-1.5 shadow-sm">
              <NeedHelpIllustration className="w-20 h-20" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    selectedRole === 'help' ? 'bg-red-800 text-red-100' : 'bg-red-200 text-red-900'
                  }`}
                >
                  🆘 Emergency SOS
                </span>
                <span className="text-lg" aria-hidden="true">🔊</span>
              </div>
              <p className="text-xl font-black tracking-tight mt-1">I NEED HELP</p>
              <p className={`text-base font-bold ${selectedRole === 'help' ? 'text-red-100' : 'text-red-800'}`}>
                నాకు సహాయం కావాలి
              </p>
              <p className={`text-xs mt-0.5 ${selectedRole === 'help' ? 'text-red-100' : 'text-slate-600'}`}>
                Tap to speak: "Meeku sahayam kavala?"
              </p>
            </div>
          </button>

          {/* 2. I CAN HELP */}
          <button
            type="button"
            onClick={() =>
              handleBigButton(
                'volunteer',
                'I CAN HELP',
                'నేను సహాయం చేయగలను',
                'You are now visible as a green Hero dot to neighbors within 1 km!'
              )
            }
            className={`w-full text-left rounded-2xl p-3.5 border-2 shadow-md transition active:scale-[0.98] flex items-center gap-3.5 ${
              selectedRole === 'volunteer'
                ? 'bg-emerald-600 border-emerald-800 text-white ring-4 ring-emerald-200'
                : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-400 text-slate-900'
            }`}
          >
            <div className="shrink-0 bg-white rounded-2xl p-1.5 shadow-sm">
              <CanHelpIllustration className="w-20 h-20" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    selectedRole === 'volunteer'
                      ? 'bg-emerald-800 text-emerald-100'
                      : 'bg-emerald-200 text-emerald-900'
                  }`}
                >
                  🤝 Hero Volunteer
                </span>
                <span className="text-lg" aria-hidden="true">🔊</span>
              </div>
              <p className="text-xl font-black tracking-tight mt-1">I CAN HELP</p>
              <p
                className={`text-base font-bold ${
                  selectedRole === 'volunteer' ? 'text-emerald-100' : 'text-emerald-800'
                }`}
              >
                నేను సహాయం చేయగలను
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  selectedRole === 'volunteer' ? 'text-emerald-100' : 'text-slate-600'
                }`}
              >
                Tap to speak: "Meeku sahayam kavala?"
              </p>
            </div>
          </button>

          {/* 3. I HAVE SUPPLIES */}
          <button
            type="button"
            onClick={() =>
              handleBigButton(
                'supplies',
                'I HAVE SUPPLIES',
                'నా దగ్గర సామాను ఉంది',
                'Water, Food & Medicine shared with Kukatpally Mesh Network.'
              )
            }
            className={`w-full text-left rounded-2xl p-3.5 border-2 shadow-md transition active:scale-[0.98] flex items-center gap-3.5 ${
              selectedRole === 'supplies'
                ? 'bg-sky-600 border-sky-800 text-white ring-4 ring-sky-200'
                : 'bg-sky-50 hover:bg-sky-100 border-sky-400 text-slate-900'
            }`}
          >
            <div className="shrink-0 bg-white rounded-2xl p-1.5 shadow-sm">
              <SuppliesIllustration className="w-20 h-20" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    selectedRole === 'supplies' ? 'bg-sky-800 text-sky-100' : 'bg-sky-200 text-sky-900'
                  }`}
                >
                  💧 Water & Relief
                </span>
                <span className="text-lg" aria-hidden="true">🔊</span>
              </div>
              <p className="text-xl font-black tracking-tight mt-1">I HAVE SUPPLIES</p>
              <p className={`text-base font-bold ${selectedRole === 'supplies' ? 'text-sky-100' : 'text-sky-800'}`}>
                నా దగ్గర సామాను ఉంది
              </p>
              <p className={`text-xs mt-0.5 ${selectedRole === 'supplies' ? 'text-sky-100' : 'text-slate-600'}`}>
                Tap to speak: "Meeku sahayam kavala?"
              </p>
            </div>
          </button>
        </div>

        {/* Voice Spoken Confirmation Card */}
        {lastTapAction && (
          <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-3 shadow-sm animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-amber-900 uppercase">
                🔊 Spoken Aloud • వాయిస్ సందేశం
              </span>
              <span className="text-[11px] text-amber-700 font-semibold">{lastTapAction.time}</span>
            </div>
            <p className="text-base font-black text-slate-900 mt-1">
              "{lastTapAction.spoken}" <span className="text-sm font-bold text-amber-800">(మీకు సహాయం కావాలా?)</span>
            </p>
            <p className="text-xs text-slate-700 mt-1">{lastTapAction.detailMsg}</p>
          </div>
        )}

        {/* Quick Inclusive Modes for Blind & Deaf Users */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              onSpeak('Opening Blind Audio Mode. Press and speak or shake phone 3 times.');
              onNavigate('blind');
            }}
            className="bg-indigo-700 hover:bg-indigo-800 text-white rounded-2xl p-3.5 text-left shadow-md active:scale-95 transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl" aria-hidden="true">🎙️</span>
              <span className="text-[10px] font-bold bg-indigo-500 px-2 py-0.5 rounded-full">BLIND</span>
            </div>
            <p className="text-sm font-black mt-1.5">Audio Mode</p>
            <p className="text-xs text-indigo-100 font-semibold">కళ్ళు లేని వారికి</p>
          </button>

          <button
            type="button"
            onClick={() => {
              onSpeak('Opening Deaf Video and Image Mode', { silent: true });
              onNavigate('deaf');
            }}
            className="bg-teal-700 hover:bg-teal-800 text-white rounded-2xl p-3.5 text-left shadow-md active:scale-95 transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl" aria-hidden="true">🤟</span>
              <span className="text-[10px] font-bold bg-teal-500 px-2 py-0.5 rounded-full">DEAF</span>
            </div>
            <p className="text-sm font-black mt-1.5">Sign & Images</p>
            <p className="text-xs text-teal-100 font-semibold">వినికిడి లేని వారికి</p>
          </button>
        </div>

        {/* Missed Call SOS Card (Feature Phone Friendly) */}
        <div className="bg-white border-2 border-emerald-500 rounded-2xl p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold text-emerald-700 uppercase">
                📞 No Smartphone / No Internet Needed
              </span>
              <h3 className="text-base font-black text-slate-900 mt-0.5">
                Give Missed Call to 1800-RESCUE
              </h3>
              <p className="text-xs text-slate-600">
                1800-RESCUE కు మిస్డ్ కాల్ ఇవ్వండి (ఉచితం)
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onSpeak('Dialing 1800 RESCUE. AI Detected: Kukatpally, Need Water');
                onTriggerMissedCall();
              }}
              className="shrink-0 bg-[#25D366] hover:bg-emerald-600 text-white font-black text-xs px-3.5 py-2.5 rounded-xl shadow active:scale-95 transition"
            >
              📞 Call Now
            </button>
          </div>

          {missedCallState === 'calling' && (
            <div className="mt-2.5 bg-amber-50 border border-amber-300 rounded-xl p-2.5 text-xs font-bold text-amber-900 flex items-center gap-2">
              <span className="animate-spin">⏳</span> Ringing 1800-RESCUE... Auto-disconnecting missed call...
            </div>
          )}

          {missedCallState === 'detected' && (
            <div className="mt-2.5 bg-emerald-50 border border-emerald-400 rounded-xl p-2.5">
              <p className="text-sm font-black text-emerald-900">
                🤖 AI Detected: Kukatpally, Need Water
              </p>
              <p className="text-xs text-emerald-800 mt-0.5">
                AI గుర్తించింది: కూకట్‌పల్లి, నీరు కావాలి • Cell-tower location locked ✓✓
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  window.RescueAI.HomeTab = HomeTab;
})();
