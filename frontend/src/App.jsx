import React, { useState } from "react";
import blueGhost from "./assets/blue_ghost.jpg";
import redGhost from "./assets/red_ghost.jpg";
import dashboardHeader from "./assets/logo.png";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [history, setHistory] = useState([]);
  const [hover, setHover] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [isLoading, setIsLoading] = useState(false);

  const handleDetect = async () => {
    if (input.trim() === "") return;

    const API_URL = "http://127.0.0.1:5000/predict";
    const payload = { text: input.trim() };
    const currentInput = input.trim();

    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // ✅ Debug: check backend response
      console.log("Backend response:", data);
      const label = data.label;
      const displayResult = label === "REAL" ? "Reliable" : "Unreliable";
      const confidenceScore = parseFloat((data.confidence / 100).toFixed(4));

      setResult({
        result: displayResult,
        score: confidenceScore,
        verified: data.verified_by_newsapi,
        explanation: data.explanation || [], 
      });

      setConfidence(confidenceScore);
      setHistory([
        { title: currentInput, result: displayResult, score: confidenceScore },
        ...history,
      ]);
    } catch (error) {
      console.error("Detection failed:", error);
      alert("Error connecting to the API. Is the backend running on port 5000?");
      setResult({ result: "Error", score: 0 });
    }

    setIsLoading(false);
    setInput("");
  };

  const tabs = ["Home", "Feature", "Dataset", "About", "Contact"];
  const tabHeadingColors = {
    Home: "#66fcf1",
    Feature: "#ff6b6b",
    Dataset: "#f39c12",
    About: "#9b59b6",
    Contact: "#2ecc71",
  };

  const footerStudents = [
    { name: "Amrutha", role: "Frontend Developer" },
    { name: "Spoorthi", role: "Frontend Developer" },
    { name: "Shwetha", role: "Backend Developer" },
    { name: "Shrusti", role: "Backend Developer" },
  ];

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background:
        "linear-gradient(to bottom right, #0b0c10, #1f2833, #1b4b47)",
      color: "#f0f0f0",
      fontFamily: "'Inter', sans-serif",
    },
    header: { width: "100%", height: "250px", overflow: "hidden", borderBottom: "2px solid #333" },
    headerImg: { width: "100%", height: "100%", objectFit: "cover" },
    nav: {
      display: "flex",
      justifyContent: "center",
      gap: "2rem",
      backgroundColor: "#1c1c1c",
      padding: "1rem 0",
      borderBottom: "2px solid #333",
    },
    tab: (active) => ({
      cursor: "pointer",
      padding: "0.5rem 1rem",
      fontWeight: active ? "bold" : "500",
      color: active ? "#66fcf1" : "#f0f0f0",
      borderBottom: active ? "3px solid #66fcf1" : "3px solid transparent",
      transition: "all 0.3s",
    }),
    main: { flex: 1, padding: "2rem", maxWidth: "900px", margin: "0 auto" },
    section: { padding: "2rem", backgroundColor: "#1c1c1c", borderRadius: "1rem", marginTop: "2rem" },
    title: { fontSize: "2.2rem", fontWeight: "bold", textAlign: "center", marginBottom: "2rem" },
    inputBase: {
      width: "100%",
      border: "1px solid #333",
      borderRadius: "0.75rem",
      padding: "1rem",
      color: "#f0f0f0",
      backgroundColor: "#0b0c10",
      boxSizing: "border-box",
      marginBottom: "1rem",
      outline: "none",
      fontSize: "1rem",
    },
    detectButton: {
      padding: "0.75rem 2.5rem",
      backgroundColor: "#45a29e",
      color: "#1c1c1c",
      fontWeight: "600",
      borderRadius: "0.75rem",
      cursor: "pointer",
      border: "none",
      display: "block",
      margin: "0 auto",
      transition: "all 0.3s",
      minWidth: "150px",
    },
    detectButtonHover: { backgroundColor: "#66fcf1", transform: "scale(1.05)" },
    resultBox: {
      marginTop: "3rem",
      borderRadius: "1rem",
      padding: "2rem",
      textAlign: "center",
      backgroundColor: "#0b0c10",
      boxShadow: "0 0 20px rgba(102, 252, 241,0.4)",
    },
    ghost: {
      width: "250px",
      height: "250px",
      margin: "1rem auto",
      display: "block",
      animation: "float 3s ease-in-out infinite",
      background: "transparent",
    },
    confidenceBarContainer: {
      width: "100%",
      height: "20px",
      backgroundColor: "#333",
      borderRadius: "10px",
      overflow: "hidden",
      marginTop: "1rem",
    },
    confidenceBar: (score, reliable) => ({
      width: `${score * 100}%`,
      height: "100%",
      backgroundColor: reliable ? "#66fcf1" : "#ff6b6b",
      borderRadius: "10px",
      transition: "width 0.5s ease-in-out",
    }),
    historyItem: {
      backgroundColor: "#1c1c1c",
      padding: "0.5rem 1rem",
      borderRadius: "0.5rem",
      marginTop: "0.5rem",
      border: "1px solid #333",
    },
  };

  const renderTabContent = () => {
    const headingStyle = { ...styles.title, color: tabHeadingColors[activeTab] || "#66fcf1" };
    switch (activeTab) {
      case "Home":
        return (
          <>
            <h1 style={headingStyle}>📰 Fake News Detection</h1>
            <input
              type="text"
              style={styles.inputBase}
              placeholder="Enter the news title..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !isLoading) handleDetect(); }}
              disabled={isLoading}
            />
            <button
              style={{
                ...styles.detectButton,
                ...(hover && !isLoading ? styles.detectButtonHover : {}),
                opacity: isLoading ? 0.6 : 1,
                cursor: isLoading ? "not-allowed" : "pointer",
              }}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onClick={handleDetect}
              disabled={isLoading}
            >
              {isLoading ? "Detecting..." : "Detect"}
            </button>

            {result && (
              <div style={styles.resultBox}>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem", color: result.result === "Reliable" ? "#66fcf1" : "#ff6b6b" }}>
                  Result: {result.result}
                </h2>
                <img src={result.result === "Reliable" ? blueGhost : redGhost} alt={result.result} style={styles.ghost} />
                <div style={styles.confidenceBarContainer}>
                  <div style={styles.confidenceBar(confidence, result.result === "Reliable")}></div>
                </div>
                <p style={{ fontSize: "1.2rem", marginTop: "0.5rem" }}>
                  Confidence: {(confidence * 100).toFixed(1)}%
                </p>
                

                {result.result === "Reliable" && result.verified && (
                  <p style={{ fontSize: "1rem", marginTop: "1rem", color: "#45a29e", fontWeight: "bold" }}>✓ Verified by NewsAPI</p>
                )}
                {result.result === "Reliable" && !result.verified && (
                  <p style={{ fontSize: "1rem", marginTop: "1rem", color: "#f39c12" }}>⚠ Model predicted REAL, but could not be verified by NewsAPI.</p>
                )}
              </div>
            )}

            {history.length > 0 && (
              <div style={{ marginTop: "2rem" }}>
                <h3>History:</h3>
                {history.map((h, idx) => (
                  <div key={idx} style={styles.historyItem}>
                    "{h.title}" → <span style={{ color: h.result === "Reliable" ? "#66fcf1" : "#ff6b6b", fontWeight: "bold" }}>{h.result}</span> ({(h.score * 100).toFixed(1)}%)
                  </div>
                ))}
              </div>
            )}
          </>
        );
      // Keep the other tabs ("Feature", "Dataset", "About", "Contact") the same
      case "Feature":
        return (
          <div style={styles.section}>
            <h1 style={{ ...styles.title, color: "#66fcf1" }}>Key Features</h1>
            <div style={{ backgroundColor: "#0b0c10", borderRadius: "1rem", padding: "2rem", lineHeight: "1.8", fontSize: "1.1rem", boxShadow: "0 0 20px rgba(102, 252, 241, 0.1)" }}>
              <p><span style={{ color: "#66fcf1", fontWeight: "bold" }}>Instant Classification:</span> Uses a pre-trained NLP model for real-time headline analysis.</p>
              <hr style={{ border: "0.5px solid #333", margin: "1rem 0" }} />
              <p><span style={{ color: "#66fcf1", fontWeight: "bold" }}>Confidence Score:</span> Receive a percentage score indicating the model's certainty.</p>
              <hr style={{ border: "0.5px solid #333", margin: "1rem 0" }} />
              <p><span style={{ color: "#66fcf1", fontWeight: "bold" }}>Spirited UI:</span> Dynamic ghost visualizer glows blue for truth and red for a lie.</p>
              <hr style={{ border: "0.5px solid #333", margin: "1rem 0" }} />
              <p><span style={{ color: "#66fcf1", fontWeight: "bold" }}>Query History:</span> Keeps track of your previous checks for comparison.</p>
            </div>
          </div>
        );

      case "Dataset":
        return (
          <div style={styles.section}>
            <h1 style={headingStyle}>Dataset</h1>
            <p>The model was trained using a combination of real and fake news headlines from multiple open-source datasets like Kaggle Fake News Dataset and LIAR dataset.</p>
          </div>
        );

      case "About":
        return (
          <div style={styles.section}>
            <h1 style={headingStyle}>About</h1>
            <p>Phantom Prediction is a fake news detection web app that uses NLP to analyze news headlines in real-time, visually represented with interactive ghost animations.</p>
          </div>
        );

      case "Contact":
        return (
          <div style={styles.section}>
            <h1 style={headingStyle}>Contact</h1>
            <p>For queries or collaborations, reach out via our GitHub or institutional email.<br />
              <a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer">GitHub</a> | <a href="mailto:your-email@example.com">Email</a>
            </p>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div style={styles.page}>
      <style>{`@keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0px); } }`}</style>
      <header style={styles.header}><img src={dashboardHeader} alt="Header" style={styles.headerImg} /></header>
      <nav style={styles.nav}>{tabs.map((tab) => (<div key={tab} style={styles.tab(activeTab === tab)} onClick={() => setActiveTab(tab)}>{tab}</div>))}</nav>
      <main style={styles.main}>{renderTabContent()}</main>
      <footer style={{ backgroundColor: "#1c1c1c", borderTop: "2px solid #333", color: "#f0f0f0", padding: "2rem", marginTop: "3rem" }}>
        <h2 style={{ textAlign: "center", fontSize: "1.5rem", marginBottom: "1.5rem", color: "#66fcf1" }}>Hackoholics Team</h2>
        <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap" }}>
          {footerStudents.map((student) => (
            <div key={student.name} style={{ textAlign: "center", margin: "1rem", minWidth: "150px" }}>
              <div style={{ fontWeight: "bold", fontSize: "1.2rem", color: "#66fcf1" }}>{student.name}</div>
              <div style={{ fontSize: "0.9rem", margin: "0.2rem 0", color: "#f0f0f0" }}>{student.role}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.9rem", color: "#ff6b6b" }}>Phantom Prediction © All rights reserved</div>
      </footer>
    </div>
  );
}
  

