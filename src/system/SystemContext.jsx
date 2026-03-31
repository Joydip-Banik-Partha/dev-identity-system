import { createContext, useContext, useState } from "react";

const SystemContext = createContext(null);

export function SystemProvider({ children }) {
  // Core system state
  const [status, setStatus] = useState("ONLINE");
  const [requests, setRequests] = useState(0);
  const [alerts, setAlerts] = useState([]);

  // Security feature flags
  const [features, setFeatures] = useState({
    telemetry: true,
    rateLimitSimulation: true,
    inputValidationDemo: true,
  });

  // Toggle security features on/off
  function toggleFeature(name) {
    setFeatures((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  }

  // Raise a security alert (deduplicated)
function raiseAlert(message, severity = "MEDIUM") {
  setAlerts((prev) => {
    // Prevent duplicate alerts with same message & severity
    if (prev.some(
      (alert) => alert.message === message && alert.severity === severity
    )) {
      return prev;
    }

    return [
      ...prev,
      {
        message,
        severity,
        time: new Date().toISOString(),
      },
    ];
  });

  // Degrade system based on severity
  if (severity === "HIGH") {
    setStatus("DEGRADED");
  }
}

  // Simulate incoming requests (telemetry)
function logRequest() {
  if (!features.telemetry) return;

  setRequests((prev) => {
    const next = prev + 1;

    if (features.rateLimitSimulation && next > 20) {
      raiseAlert("Rate threshold exceeded", "HIGH");
    }

    return next;
  });
}


  // System recovery / incident reset
  function resetSystem() {
    setRequests(0);
    setAlerts([]);
    setStatus("ONLINE");
  }

  return (
    <SystemContext.Provider
      value={{
        status,
        requests,
        alerts,
        features,
        logRequest,
        raiseAlert,
        resetSystem,
        toggleFeature,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
}

export function useSystem() {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error("useSystem must be used within SystemProvider");
  }
  return context;
}