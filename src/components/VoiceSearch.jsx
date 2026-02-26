import React, { useState } from "react";

function VoiceSearch({ onResult }) {
  const [listening, setListening] = useState(false);

  const startVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();
    setListening(true);

    recognition.onresult = (event) => {
      const voiceText = event.results[0][0].transcript;
      onResult(voiceText); // send result to App.jsx
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
      alert("Voice error");
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  return (
    <button onClick={startVoiceSearch}>
      {listening ? "🎤 Listening..." : "🎤 Voice"}
    </button>
  );
}

export default VoiceSearch;