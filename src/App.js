import React, { useState } from "react";

function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState(false);

  // New state for both textareas
  const [uploadTextSlack, setUploadTextSlack] = useState("");
  const [uploadTextConversation, setUploadTextConversation] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loaderQuote, setLoaderQuote] = useState("");
  const [summary, setSummary] = useState(""); // New: summary state
  const [showSummaryEditor, setShowSummaryEditor] = useState(false); // New: show summary editor
  const quotes = [
    "“The only way to do great work is to love what you do.” – Steve Jobs",
    "“Success is not the key to happiness. Happiness is the key to success.” – Albert Schweitzer",
    "“Quality means doing it right when no one is looking.” – Henry Ford",
    "“It’s not a bug. It’s an undocumented feature.” – Anonymous",
    "“Simplicity is the soul of efficiency.” – Austin Freeman",
    "“The best way to predict the future is to invent it.” – Alan Kay"
  ];

  // Change quote every 2.5s while loading
  React.useEffect(() => {
    let intervalId;
    if (loading) {
      // Set initial quote immediately
      setLoaderQuote(quotes[Math.floor(Math.random() * quotes.length)]);
      intervalId = setInterval(() => {
        setLoaderQuote(q => {
          let next;
          do {
            next = quotes[Math.floor(Math.random() * quotes.length)];
          } while (next === q && quotes.length > 1);
          return next;
        });
      }, 2500);
    } else {
      setLoaderQuote("");
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
    // eslint-disable-next-line
  }, [loading]);

  // Theme colors
  const theme = darkMode
    ? {
        background: "linear-gradient(120deg, #181c24 0%, #232b3a 100%)",
        cardBg: "#232b3a",
        cardBorder: "#2d3646",
        cardShadow: "0 4px 18px 0 rgba(30,40,60,0.18)",
        accent: "#90caf9",
        accentStrong: "#42a5f5",
        text: "#f5f5f5",
        textSecondary: "#b0b8c1",
        errorBg: "#2d1a1a",
        errorText: "#ffb4a2",
        buttonBg: "#42a5f5",
        buttonBgDisabled: "#374151",
        buttonText: "#fff",
        inputBg: "#232b3a",
        inputBorder: "#374151",
        inputText: "#f5f5f5",
        loaderBg: "rgba(24,28,36,0.7)",
      }
    : {
        background: "linear-gradient(120deg, #f8fafc 0%, #e8f0fe 100%)",
        cardBg: "#f7fafd",
        cardBorder: "#e3e8f0",
        cardShadow: "0 4px 18px 0 rgba(66,133,244,0.08)",
        accent: "#4285f4",
        accentStrong: "#3367d6",
        text: "#202124",
        textSecondary: "#666",
        errorBg: "#fbe9e7",
        errorText: "#d93025",
        buttonBg: "#4285f4",
        buttonBgDisabled: "#b0c4de",
        buttonText: "#fff",
        inputBg: "#f7fafd",
        inputBorder: "#e3e8f0",
        inputText: "#222",
        loaderBg: "rgba(255,255,255,0.7)",
      };

  return (
    <div style={{ position: "relative" }}>
      {/* Loader Overlay */}
      {loading && (
        <div
          style={{
            position: "fixed",
            zIndex: 1000,
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: theme.loaderBg,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s",
          }}
        >
          {/* Google-style spinner */}
          <div style={{
            width: 90,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12
          }}>
            <div className="dot-loader-dot" style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: theme.accent,
              animation: "dot-bounce 1.2s infinite",
              animationDelay: "0s"
            }} />
            <div className="dot-loader-dot" style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: theme.accent,
              animation: "dot-bounce 1.2s infinite",
              animationDelay: "0.2s"
            }} />
            <div className="dot-loader-dot" style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: theme.accent,
              animation: "dot-bounce 1.2s infinite",
              animationDelay: "0.4s"
            }} />
            <style>
              {`
                @keyframes dot-bounce {
                  0%, 80%, 100% { transform: scale(0.7); opacity: 0.6; }
                  40% { transform: scale(1.2); opacity: 1; }
                }
              `}
            </style>
          </div>
          {/* Quote below loader */}
          <div
            style={{
              marginTop: 36,
              fontSize: 20,
              color: theme.textSecondary,
              maxWidth: 480,
              textAlign: "center",
              fontStyle: "italic",
              fontWeight: 500,
              lineHeight: 1.5,
              padding: "0 24px"
            }}
          >
            {loaderQuote}
          </div>
        </div>
      )}
      <div
        style={{
          width: "100vw",
          minHeight: "100vh",
          background: theme.background,
          fontFamily: "'Google Sans', 'Roboto', 'Segoe UI', Arial, sans-serif",
          margin: 0,
          padding: 0,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: loading ? 0.4 : 1,
          pointerEvents: loading ? "none" : "auto",
          transition: "opacity 0.2s",
        }}
      >
        <div
          style={{
            maxWidth: 1300,
            width: "100%",
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 44,
          }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: darkMode
                ? "linear-gradient(135deg, #90caf9 60%, #42a5f5 100%)"
                : "linear-gradient(135deg, #4285f4 60%, #34a853 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: darkMode
                ? "0 2px 8px rgba(66,133,244,0.10)"
                : "0 2px 8px rgba(66,133,244,0.10)",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="12" fill={darkMode ? "#232b3a" : "#fff"} />
                <path d="M7 12.5L11 16.5L17 8.5" stroke={theme.accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1
              style={{
                fontSize: 40,
                fontWeight: 900,
                margin: 0,
                letterSpacing: "-1.5px",
                color: theme.text,
                textAlign: "left",
                lineHeight: 1.1,
                paddingLeft: 2,
              }}
            >
              RCF Generator
            </h1>
            {/* Dark/Light mode toggle */}
            <button
              onClick={() => setDarkMode((d) => !d)}
              style={{
                marginLeft: 24,
                padding: "10px 22px",
                borderRadius: 8,
                border: "none",
                background: darkMode ? theme.buttonBg : "#e3e8f0",
                color: darkMode ? "#fff" : "#222",
                fontWeight: 700,
                fontSize: 16,
                cursor: "pointer",
                boxShadow: "0 1px 4px rgba(66,133,244,0.08)",
                transition: "background 0.18s, color 0.18s",
              }}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 32,
              justifyContent: "flex-start",
              alignItems: "stretch",
              width: "100%",
              minHeight: 440,
              marginBottom: 12,
            }}
          >
            {/* Slack Thread Card */}
            <div style={{
              width: "100%",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              background: theme.cardBg,
              borderRadius: 22,
              boxShadow: theme.cardShadow,
              padding: "40px 32px 32px 32px",
              position: "relative",
              border: `1.5px solid ${theme.cardBorder}`,
              transition: "box-shadow 0.2s, border 0.2s",
              marginBottom: 0,
              marginTop: 0,
              marginRight: 0,
              marginLeft: 0,
              alignItems: "stretch",
              justifyContent: "flex-start",
              cursor: "pointer",
            }}
            onMouseOver={e => {
              e.currentTarget.style.boxShadow = darkMode
                ? "0 8px 32px 0 rgba(144,202,249,0.13)"
                : "0 8px 32px 0 rgba(66,133,244,0.13)";
              e.currentTarget.style.border = `1.5px solid ${theme.accent}`;
            }}
            onMouseOut={e => {
              e.currentTarget.style.boxShadow = theme.cardShadow;
              e.currentTarget.style.border = `1.5px solid ${theme.cardBorder}`;
            }}
            >
              <div style={{
                position: "absolute",
                top: 28,
                left: 36,
                fontSize: 17,
                fontWeight: 700,
                color: theme.accent,
                letterSpacing: "0.1px",
                background: theme.cardBg,
                padding: "12px 32px",
                pointerEvents: "none",
                transform: uploadTextSlack ? "translateY(-28px) scale(0.97)" : "none",
                transition: "transform 0.18s, color 0.18s",
                zIndex: 2,
                opacity: 1,
              }}>
                Slack thread
              </div>
              <textarea
                value={uploadTextSlack}
                onChange={e => setUploadTextSlack(e.target.value)}
                rows={8}
                placeholder="Paste Slack thread here..."
                style={{
                  width: "100%",
                  fontFamily: "inherit",
                  fontSize: 19,
                  borderRadius: 14,
                  border: `2px solid ${theme.inputBorder}`,
                  background: theme.inputBg,
                  padding: "38px 22px 22px 22px",
                  marginTop: 8,
                  outline: "none",
                  boxSizing: "border-box",
                  resize: "vertical",
                  color: theme.inputText,
                  minHeight: 120,
                  boxShadow: darkMode
                    ? "0 1px 4px rgba(144,202,249,0.04)"
                    : "0 1px 4px rgba(66,133,244,0.04)",
                  transition: "border 0.18s, box-shadow 0.18s",
                  fontWeight: 500,
                  marginBottom: 0,
                }}
                onFocus={e => (e.target.style.border = `2px solid ${theme.accent}`)}
                onBlur={e => (e.target.style.border = `2px solid ${theme.inputBorder}`)}
              />
            </div>
            {/* Divider */}
            {/* Conversation Card */}
            <div style={{
              width: "100%",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              background: theme.cardBg,
              borderRadius: 22,
              boxShadow: theme.cardShadow,
              padding: "40px 32px 32px 32px",
              position: "relative",
              border: `1.5px solid ${theme.cardBorder}`,
              transition: "box-shadow 0.2s, border 0.2s",
              marginBottom: 0,
              marginTop: 0,
              marginRight: 0,
              marginLeft: 0,
              alignItems: "stretch",
              justifyContent: "flex-start",
              cursor: "pointer",
            }}
            onMouseOver={e => {
              e.currentTarget.style.boxShadow = darkMode
                ? "0 8px 32px 0 rgba(144,202,249,0.13)"
                : "0 8px 32px 0 rgba(66,133,244,0.13)";
              e.currentTarget.style.border = `1.5px solid ${theme.accent}`;
            }}
            onMouseOut={e => {
              e.currentTarget.style.boxShadow = theme.cardShadow;
              e.currentTarget.style.border = `1.5px solid ${theme.cardBorder}`;
            }}
            >
              <div style={{
                position: "absolute",
                top: 28,
                left: 36,
                fontSize: 17,
                fontWeight: 700,
                color: "#4285f4",
                letterSpacing: "0.1px",
                background: theme.cardBg,
                padding: "12px 32px",
                pointerEvents: "none",
                transition: "transform 0.18s, color 0.18s",
                zIndex: 2,
                opacity: 1,
              }}>
                Google Meet Conversation
              </div>
              <input
                id="conversation-file-input"
                type="file"
                accept=".txt,.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                style={{
                  display: "none"
                }}
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  setSelectedFileName(file.name);
                  const ext = file.name.split('.').pop().toLowerCase();
                  if (ext === "txt") {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      // Try to auto-parse transcript to JSON messages
                      const text = ev.target.result;
                      setUploadTextConversation(text);
                    };
                    reader.readAsText(file);
                  } else if (ext === "pdf") {
                    // TODO: Use pdfjs-dist or similar to extract text from PDF
                    setError("PDF parsing not implemented yet.");
                  } else if (ext === "doc" || ext === "docx") {
                    // TODO: Use mammoth or similar to extract text from DOC/DOCX
                    setError("DOC/DOCX parsing not implemented yet.");
                  } else {
                    setError("Unsupported file type.");
                  }
                }}
              />
              <label
                htmlFor="conversation-file-input"
                style={{
                  display: "inline-block",
                  marginTop: 56,
                  marginBottom: 12,
                  padding: "14px 36px",
                  background: theme.buttonBg,
                  color: theme.buttonText,
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: 17,
                  cursor: "pointer",
                  boxShadow: "0 2px 8px rgba(66,133,244,0.10)",
                  transition: "background 0.18s, box-shadow 0.18s",
                  border: "none",
                  outline: "none",
                  textAlign: "center",
                  letterSpacing: "0.2px"
                }}
                onMouseOver={e => {
                  e.target.style.background = theme.accentStrong;
                }}
                onMouseOut={e => {
                  e.target.style.background = theme.buttonBg;
                }}
              >
                Choose File
              </label>
              <div style={{
                marginTop: 4,
                marginBottom: 8,
                fontSize: 15,
                color: theme.inputText,
                minHeight: 20,
                fontWeight: 500,
                letterSpacing: "0.1px"
              }}>
                {selectedFileName ? selectedFileName : "No file selected."}
              </div>
              <div style={{
                marginTop: 8,
                fontSize: 15,
                color: theme.textSecondary,
                minHeight: 24,
                wordBreak: "break-all",
                background: theme.inputBg,
                borderRadius: 8,
                padding: "8px 12px",
                border: `1px solid ${theme.inputBorder}`,
                maxHeight: 120,
                overflowY: "auto"
              }}>
                {uploadTextConversation
                  ? (uploadTextConversation.length > 300
                      ? uploadTextConversation.slice(0, 300) + "..."
                      : uploadTextConversation)
                  : "No file loaded."}
              </div>
            </div>
          </div>
          <div style={{ height: 32 }} />

          {/* Submit Button and Error */}
          <div style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: 12,
          }}>
            {/* Step 1: Summarize Button */}
            {!showSummaryEditor ? (
              <button
                onClick={async () => {
                  setError("");
                  if (!loading) {
                    setLoaderQuote(quotes[Math.floor(Math.random() * quotes.length)]);
                  }
                  setLoading(true);
            
                  // Helper: Parse Google Meet transcript text to array of messages
                  function parseTranscriptToMessages(text) {
                    const messageRegex = /^\((\d{2}:\d{2}:\d{2})\)\s*([^:]+):\s*(.*)$/;
                    const lines = text.split('\n');
                    const messages = [];
                    for (let line of lines) {
                      const match = line.match(messageRegex);
                      if (match) {
                        messages.push({
                          time: match[1],
                          name: match[2].trim(),
                          body: match[3].trim()
                        });
                      }
                    }
                    return messages;
                  }
            
                  try {
                    // 1. Get Slack thread messages if URL is provided
                    let slackMessages = [];
                    if (uploadTextSlack && uploadTextSlack.trim().length > 0) {
                      const threadUrl = uploadTextSlack.trim();
                      const slackRes = await fetch("http://localhost:4000/slack/thread-messages", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ thread_url: threadUrl }),
                      });
                      if (!slackRes.ok) {
                        throw new Error("Slack thread API error: " + slackRes.statusText);
                      }
                      const slackData = await slackRes.json();
                      if (Array.isArray(slackData.messages)) {
                        slackMessages = slackData.messages;
                      } else if (slackData.messages) {
                        slackMessages = [slackData.messages];
                      }
                    }
            
                    // 2. Parse uploaded file messages (if any)
                    let fileMessages = [];
                    if (uploadTextConversation && uploadTextConversation.trim().length > 0) {
                      const text = uploadTextConversation.trim();
                      let parsed = null;
                      try {
                        parsed = JSON.parse(text);
                      } catch (e) {}
                      if (parsed) {
                        if (Array.isArray(parsed.messages)) {
                          fileMessages = parsed.messages;
                        } else if (Array.isArray(parsed)) {
                          fileMessages = parsed;
                        } else if (parsed) {
                          fileMessages = [parsed];
                        }
                      } else {
                        fileMessages = parseTranscriptToMessages(text);
                      }
                    }
            
                    // 3. Merge both sets of messages
                    const mergedMessages = [...slackMessages, ...fileMessages];
            
                    if (mergedMessages.length === 0) {
                      setError("No messages found from Slack thread or file upload.");
                      setLoading(false);
                      return;
                    }
            
                    // 4. Call summarize API
                    const summarizeRes = await fetch("http://localhost:4000/summarize", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ messages: mergedMessages }),
                    });
                    if (!summarizeRes.ok) {
                      throw new Error("Summarize API error: " + summarizeRes.statusText);
                    }
                    const summarizeData = await summarizeRes.json();
            
                    // Show summary editor with the summary
                    setSummary(
                      typeof summarizeData === "string"
                        ? summarizeData
                        : (summarizeData.summary || JSON.stringify(summarizeData, null, 2))
                    );
                    setShowSummaryEditor(true);
                  } catch (e) {
                    setError("Network or server error: " + e.message);
                  }
                  setLoading(false);
                }}
                disabled={
                  !(
                    (uploadTextSlack && uploadTextSlack.trim().length > 0) ||
                    (uploadTextConversation && uploadTextConversation.trim().length > 0)
                  ) || loading
                }
                style={{
                  background: !(
                    (uploadTextSlack && uploadTextSlack.trim().length > 0) ||
                    (uploadTextConversation && uploadTextConversation.trim().length > 0)
                  )
                    ? "#b0c4de"
                    : "#4285f4",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 20,
                  border: "none",
                  borderRadius: 12,
                  padding: "16px 48px",
                  marginTop: 8,
                  boxShadow: "0 2px 8px rgba(66,133,244,0.10)",
                  cursor: !(
                    (uploadTextSlack && uploadTextSlack.trim().length > 0) ||
                    (uploadTextConversation && uploadTextConversation.trim().length > 0)
                  )
                    ? "not-allowed"
                    : "pointer",
                  letterSpacing: "0.5px",
                  transition: "background 0.18s, box-shadow 0.18s",
                  opacity: !(
                    (uploadTextSlack && uploadTextSlack.trim().length > 0) ||
                    (uploadTextConversation && uploadTextConversation.trim().length > 0)
                  )
                    ? 0.6
                    : 1,
                }}
              >
                Get RCF
              </button>
            ) : (
              <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  width: "100%",
                  maxWidth: 1400,
                  margin: "0 auto",
                  marginBottom: 18,
                  background: theme.inputBg,
                  border: `2px solid ${theme.inputBorder}`,
                  borderRadius: 12,
                  padding: "18px 18px 12px 18px",
                  boxShadow: darkMode
                    ? "0 1px 4px rgba(144,202,249,0.04)"
                    : "0 1px 4px rgba(66,133,244,0.04)",
                  color: theme.inputText,
                  fontWeight: 500,
                  fontSize: 18,
                  minHeight: 120,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}>
                  <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8, color: theme.accent }}>
                    Review and Edit RCF
                  </div>
                  {/* Document-style summary editor */}
                  {
                    (() => {
                      let parsed;
                      try {
                        parsed = JSON.parse(summary);
                      } catch (e) {
                        parsed = null;
                      }

                      // Recursive renderer for summary object/array
                      function renderSummaryEditor(value, path = []) {
                        if (typeof value === "object" && value !== null) {
                          if (Array.isArray(value)) {
                            return (
                              <div style={{ marginLeft: 16, borderLeft: "2px solid " + theme.inputBorder, paddingLeft: 12 }}>
                                {value.map((item, idx) => (
                                  <div key={idx} style={{ marginBottom: 10 }}>
                                    <div style={{
                                      fontWeight: 700,
                                      fontSize: 16,
                                      color: theme.accent,
                                      marginBottom: 2,
                                      letterSpacing: "0.1px"
                                    }}>
                                      [{idx}]
                                    </div>
                                    {renderSummaryEditor(item, [...path, idx])}
                                  </div>
                                ))}
                              </div>
                            );
                          } else {
                            return (
                              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginLeft: path.length ? 16 : 0, borderLeft: path.length ? "2px solid " + theme.inputBorder : undefined, paddingLeft: path.length ? 12 : 0 }}>
                                {Object.entries(value).map(([key, val]) => (
                                  <div key={key} style={{ marginBottom: 6 }}>
                                    <div style={{
                                      fontWeight: 700,
                                      fontSize: 18,
                                      color: theme.accent,
                                      marginBottom: 2,
                                      letterSpacing: "0.1px"
                                    }}>
                                      {key}
                                    </div>
                                    {renderSummaryEditor(val, [...path, key])}
                                  </div>
                                ))}
                              </div>
                            );
                          }
                        } else {
                          // Primitive value: editable textarea
                          return (
                            <textarea
                              value={value}
                              onChange={e => {
                                // Deep update the parsed object at path
                                function setDeep(obj, pathArr, newVal) {
                                  if (pathArr.length === 1) {
                                    obj[pathArr[0]] = newVal;
                                  } else {
                                    setDeep(obj[pathArr[0]], pathArr.slice(1), newVal);
                                  }
                                }
                                let newObj = JSON.parse(JSON.stringify(parsed));
                                setDeep(newObj, path, e.target.value);
                                setSummary(JSON.stringify(newObj, null, 2));
                              }}
                              rows={2}
                              style={{
                                width: "100%",
                                maxWidth: "100%",
                                boxSizing: "border-box",
                                fontFamily: "inherit",
                                fontSize: 16,
                                borderRadius: 7,
                                border: `1.2px solid ${theme.inputBorder}`,
                                background: theme.inputBg,
                                padding: "14px 14px",
                                outline: "none",
                                color: theme.inputText,
                                minHeight: 80,
                                resize: "vertical",
                                marginBottom: 0,
                              }}
                            />
                          );
                        }
                      }

                      // If parsed is an object/array, render recursively
                      if (parsed && typeof parsed === "object") {
                        return renderSummaryEditor(parsed);
                      } else {
                        // fallback: plain textarea
                        return (
                          <textarea
                            value={summary}
                            onChange={e => setSummary(e.target.value)}
                            rows={10}
                            style={{
                              width: "100%",
                              fontFamily: "inherit",
                              fontSize: 17,
                              borderRadius: 8,
                              border: `1.5px solid ${theme.inputBorder}`,
                              background: theme.inputBg,
                              padding: "14px 12px",
                              outline: "none",
                              color: theme.inputText,
                              minHeight: 120,
                              resize: "vertical",
                              marginBottom: 0,
                            }}
                          />
                        );
                      }
                    })()
                  }
                </div>
                <div style={{ display: "flex", gap: 16 }}>
                  <button
                    onClick={async () => {
                      setError("");
                      setLoading(true);
                      try {
                        // Prepare summary payload as JSON if possible
                        let summaryPayload;
                        try {
                          summaryPayload = JSON.parse(summary);
                        } catch (e) {
                          summaryPayload = summary;
                        }
                        // Call download-rca-pdf API with summary
                        const downloadRes = await fetch("http://localhost:4000/download-rca-pdf", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ summary: summaryPayload }),
                        });
            
                        if (!downloadRes.ok) {
                          throw new Error("Download RCA PDF API error: " + downloadRes.statusText);
                        }
            
                        const contentType = downloadRes.headers.get("content-type");
                        if (contentType && contentType.includes("application/pdf")) {
                          const blob = await downloadRes.blob();
                          const url = window.URL.createObjectURL(blob);
                          const a = document.createElement("a");
                          a.href = url;
                          a.download = "rca.pdf";
                          document.body.appendChild(a);
                          a.click();
                          a.remove();
                          window.URL.revokeObjectURL(url);
                        } else {
                          alert("RCF generated successfully.");
                        }
                        setShowSummaryEditor(false);
                        setSummary("");
                      } catch (e) {
                        setError("Network or server error: " + e.message);
                      }
                      setLoading(false);
                    }}
                    style={{
                      background: "#4285f4",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 18,
                      border: "none",
                      borderRadius: 10,
                      padding: "12px 36px",
                      boxShadow: "0 2px 8px rgba(66,133,244,0.10)",
                      cursor: "pointer",
                      letterSpacing: "0.5px",
                      transition: "background 0.18s, box-shadow 0.18s",
                    }}
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={() => {
                      setShowSummaryEditor(false);
                      setSummary("");
                    }}
                    style={{
                      background: "#b0c4de",
                      color: "#222",
                      fontWeight: 600,
                      fontSize: 16,
                      border: "none",
                      borderRadius: 10,
                      padding: "12px 24px",
                      boxShadow: "0 2px 8px rgba(66,133,244,0.08)",
                      cursor: "pointer",
                      letterSpacing: "0.3px",
                      transition: "background 0.18s, box-shadow 0.18s",
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            {error && (
              <div style={{
                color: theme.errorText,
                background: theme.errorBg,
                borderRadius: 8,
                padding: "12px 24px",
                marginTop: 18,
                fontWeight: 600,
                fontSize: 16,
                maxWidth: 480,
                textAlign: "center",
                boxShadow: "0 1px 4px rgba(217,48,37,0.06)",
              }}>
                {error}
              </div>
            )}
          </div>
          <div style={{ height: 24 }} />
        </div>
        <div style={{ height: 64 }} />
      </div>
    </div>
  );
}

// Add error state at the top of App component:


export default App;
