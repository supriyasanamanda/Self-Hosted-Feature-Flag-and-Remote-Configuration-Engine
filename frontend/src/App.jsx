import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [flags, setFlags] = useState({});
  const [configs, setConfigs] = useState({});

  const [newFlagName, setNewFlagName] = useState("");

  const [configKey, setConfigKey] = useState("");
  const [configValue, setConfigValue] = useState("");
  const [configRollout, setConfigRollout] = useState(100);
  const [configSegment, setConfigSegment] = useState("all");

  // simulated user
  const user = {
    id: "user_123",
    segment: "beta"
  };

  // ---------------- FLAGS ----------------
  const loadFlags = async () => {
    const res = await axios.get("http://127.0.0.1:8000/flags/");
    setFlags(res.data);
  };

  // ---------------- CONFIGS ----------------
  const loadConfigs = async () => {
    const res = await axios.get("http://127.0.0.1:8000/configs/");
    setConfigs(res.data);
  };

  // ---------------- INIT + WEBSOCKET ----------------
  useEffect(() => {
    loadFlags();
    loadConfigs();

    const socket = new WebSocket("ws://127.0.0.1:8000/ws");

    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (msg.type === "flag_update") {
        setFlags(msg.data);
      }

      if (msg.type === "config_update") {
        setConfigs(msg.data);
      }
    };

    return () => socket.close();
  }, []);

  // ---------------- FLAGS ----------------
  const createFlag = async () => {
    if (!newFlagName.trim()) return;

    await axios.post("http://127.0.0.1:8000/flags/", {
      name: newFlagName,
      enabled: false,
    });

    setNewFlagName("");
    loadFlags();
  };

  const toggleFlag = async (name, value) => {
    await axios.post("http://127.0.0.1:8000/flags/", {
      name,
      enabled: !value,
    });

    loadFlags();
  };

  // ---------------- CONFIG SAVE ----------------
  const saveConfig = async () => {
    if (!configKey.trim() || !configValue.trim()) return;

    await axios.post("http://127.0.0.1:8000/configs/", {
      key: configKey,
      value: configValue,
      rollout: Number(configRollout),
      segment: configSegment
    });

    setConfigKey("");
    setConfigValue("");
    setConfigRollout(100);
    setConfigSegment("all");

    loadConfigs();
  };

  // ---------------- ROLLOUT + SEGMENT LOGIC ----------------
  const isFeatureEnabled = (config) => {
    if (
      config.segment &&
      config.segment !== "all" &&
      config.segment !== user.segment
    ) {
      return false;
    }

    const hash = user.id
      .split("")
      .reduce((acc, c) => acc + c.charCodeAt(0), 0);

    return (hash % 100) < config.rollout;
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", fontFamily: "Arial" }}>

      {/* ✅ FIXED HEADER */}
      <h1>🚀 Feature Flag Dashboard</h1>

      {/* ---------------- FLAGS ---------------- */}
      <h2>Feature Flags</h2>

      <input
        placeholder="Enter new flag name"
        value={newFlagName}
        onChange={(e) => setNewFlagName(e.target.value)}
      />
      <button onClick={createFlag}>Create Flag</button>

      <div style={{ marginTop: 20 }}>
        {Object.entries(flags).length === 0 ? (
          <p>No flags available</p>
        ) : (
          Object.entries(flags).map(([name, value]) => (
            <div key={name} style={{ marginBottom: 8 }}>
              <b>{name}</b>{" "}
              <button onClick={() => toggleFlag(name, value)}>
                {value ? "ON" : "OFF"}
              </button>
            </div>
          ))
        )}
      </div>

      <hr />

      {/* ---------------- CONFIGS ---------------- */}
      <h2>Remote Configurations</h2>

      <input
        placeholder="Config Key"
        value={configKey}
        onChange={(e) => setConfigKey(e.target.value)}
      />

      <input
        placeholder="Config Value"
        value={configValue}
        onChange={(e) => setConfigValue(e.target.value)}
      />

      <input
        type="number"
        placeholder="Rollout %"
        value={configRollout}
        onChange={(e) => setConfigRollout(e.target.value)}
      />

      <input
        placeholder="Segment (all / beta / admin)"
        value={configSegment}
        onChange={(e) => setConfigSegment(e.target.value)}
      />

      <button onClick={saveConfig}>Save Config</button>

      {/* CONFIG LIST */}
      <div style={{ marginTop: 20 }}>
        {Object.entries(configs).length === 0 ? (
          <p>No configs available</p>
        ) : (
          Object.entries(configs).map(([key, obj]) => (
            <div key={key} style={{ marginBottom: 8 }}>
              <b>{key}</b>:{" "}
              {isFeatureEnabled(obj)
                ? obj.value
                : "🚫 Not available for this user"}{" "}
              <small>
                ({obj.rollout}% | {obj.segment})
              </small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;