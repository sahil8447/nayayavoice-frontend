import { useEffect, useRef, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Courtroom from "./pages/Courtroom";
import Sessions from "./pages/Sessions";
import Constitution from "./pages/Constitution";
import Score from "./pages/Score";
import Settings from "./pages/Settings";
import "./App.css";

const API_URL = "http://localhost:8080/debate";

function App() {
  const [userId, setUserId] = useState("user1");
  const [side, setSide] = useState("defence");
  const [status, setStatus] = useState("Ready");
  const [sessionActive, setSessionActive] = useState(false);

  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const [source, setSource] = useState("-");
  const [score, setScore] = useState("-");
  const [history, setHistory] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [activeSpeaker, setActiveSpeaker] = useState("none");

  const recognitionRef = useRef(null);
  const sessionActiveRef = useRef(false);
  const isSpeakingRef = useRef(false);
  const isProcessingRef = useRef(false);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  useEffect(() => {
    const saved = localStorage.getItem("nyayavoice_sessions");
    if (saved) setSessions(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("nyayavoice_sessions", JSON.stringify(sessions));
  }, [sessions]);

  const startSession = () => {
    if (!SpeechRecognition) {
      setStatus("Use Google Chrome for voice recognition.");
      return;
    }

    setSessionActive(true);
    sessionActiveRef.current = true;
    isSpeakingRef.current = false;
    isProcessingRef.current = false;
    setActiveSpeaker("human");
    setStatus("Listening...");

    startListening();
  };

  const endSession = () => {
    sessionActiveRef.current = false;
    setSessionActive(false);
    isSpeakingRef.current = false;
    isProcessingRef.current = false;
    setActiveSpeaker("none");

    window.speechSynthesis.cancel();

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }

    setStatus("Session ended.");
  };

  const interruptAI = () => {
    window.speechSynthesis.cancel();
    isSpeakingRef.current = false;
    isProcessingRef.current = false;

    if (sessionActiveRef.current) {
      setActiveSpeaker("human");
      setStatus("AI interrupted. Listening again...");
      setTimeout(startListening, 500);
    }
  };

  const startListening = () => {
    if (!sessionActiveRef.current || isSpeakingRef.current || isProcessingRef.current) return;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setStatus("Your turn. Speak your argument.");
      setActiveSpeaker("human");
    };

    recognition.onresult = async (event) => {
      const text = event.results[0][0].transcript;

      if (!text || text.trim() === "") return;

      setUserText(text);
      setStatus("AI lawyer is preparing rebuttal...");
      setActiveSpeaker("judge");
      isProcessingRef.current = true;

      try {
        recognition.stop();
      } catch {}
      recognitionRef.current = null;

      await sendToBackend(text);
    };

    recognition.onerror = (event) => {
      if (!sessionActiveRef.current) return;

      if (event.error === "no-speech") {
        setStatus("No speech detected. Listening again...");
        setTimeout(startListening, 900);
      } else {
        setStatus("Voice error: " + event.error);
      }
    };

    try {
      recognition.start();
    } catch {}
  };

  const sendToBackend = async (text) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId,
          side,
          opponentArgument: text
        })
      });

      const raw = await res.text();

      if (!res.ok) {
        setAiText(raw);
        setStatus("Backend error: " + res.status);
        isProcessingRef.current = false;
        return;
      }

      const data = JSON.parse(raw);

      const response =
        data.argument ||
        data.aiArgument ||
        data.response ||
        data.aiResponse ||
        data.generatedArgument ||
        data.message;

      const responseSource = data.source || "AI";
      const responseScore =
        data.score || data.turnScore || data.argumentScore || data.aiScore || "-";

      if (!response) {
        setAiText(JSON.stringify(data, null, 2));
        setStatus("Response field missing.");
        isProcessingRef.current = false;
        return;
      }

      setAiText(response);
      setSource(responseSource);
      setScore(responseScore);

      setHistory((prev) => [
        ...prev,
        {
          user: text,
          ai: response,
          source: responseSource,
          score: responseScore,
          time: new Date().toLocaleTimeString()
        }
      ]);

      speak(response);
    } catch (err) {
      setStatus("Frontend/backend connection error.");
      isProcessingRef.current = false;
    }
  };

  const speak = (text) => {
    if (!text) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.72;
    utterance.pitch = 0.9;
    utterance.volume = 1;

    isSpeakingRef.current = true;
    isProcessingRef.current = false;
    setActiveSpeaker("ai");
    setStatus("AI lawyer speaking...");

    utterance.onend = () => {
      isSpeakingRef.current = false;

      if (sessionActiveRef.current) {
        setActiveSpeaker("human");
        setStatus("AI finished. Your turn.");
        setTimeout(startListening, 700);
      }
    };

    utterance.onerror = () => {
      isSpeakingRef.current = false;
      if (sessionActiveRef.current) setTimeout(startListening, 700);
    };

    speechSynthesis.speak(utterance);
  };

  const saveSession = () => {
    if (history.length === 0) {
      setStatus("No debate history to save.");
      return;
    }

    const session = {
      id: crypto.randomUUID(),
      userId,
      side,
      createdAt: new Date().toLocaleString(),
      history,
      lastScore: score,
      source
    };

    setSessions((prev) => [session, ...prev]);
    setStatus("Session saved.");
  };

  const newDebate = () => {
    endSession();
    setUserText("");
    setAiText("");
    setScore("-");
    setSource("-");
    setHistory([]);
    setStatus("New debate created.");
  };

  const loadSession = (session) => {
    endSession();
    setUserId(session.userId);
    setSide(session.side);
    setHistory(session.history || []);

    const last = session.history?.[session.history.length - 1];
    setUserText(last?.user || "");
    setAiText(last?.ai || "");
    setScore(last?.score || "-");
    setSource(last?.source || "-");
    setStatus("Saved session loaded.");
  };

  const deleteSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const props = {
    userId,
    setUserId,
    side,
    setSide,
    status,
    sessionActive,
    userText,
    aiText,
    source,
    score,
    history,
    sessions,
    activeSpeaker,
    startSession,
    endSession,
    interruptAI,
    saveSession,
    newDebate,
    loadSession,
    deleteSession
  };

  return (
    <div className="layout">
      <Sidebar newDebate={newDebate} />

      <Routes>
        <Route path="/" element={<Courtroom {...props} />} />
        <Route path="/sessions" element={<Sessions {...props} />} />
        <Route path="/constitution" element={<Constitution />} />
        <Route path="/score" element={<Score {...props} />} />
        <Route path="/settings" element={<Settings {...props} apiUrl={API_URL} />} />
      </Routes>
    </div>
  );
}

export default App;