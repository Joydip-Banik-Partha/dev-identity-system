import { useEffect } from "react";
import { useSystem } from "../system/SystemContext";
import SystemStatus from "../components/SystemStatus";
import SystemTelemetry from "../components/SystemTelemetry";
import AlertTimeline from "../components/AlertTimeline";
import SystemControls from "../components/SystemControls";
import InputValidationDemo from "../components/InputValidationDemo";
import SecurityControls from "../components/SecurityControls";

export default function Dashboard() {
  const { logRequest } = useSystem();

  useEffect(() => {
    const interval = setInterval(() => {
      logRequest();
    }, 1500);

    return () => clearInterval(interval);
  }, [logRequest]);

  return (
    <section
      id="dashboard"
      className="min-h-screen bg-black text-green-400 border-t border-green-500/20
                 bg-gradient-to-b from-black via-black to-green-950/10"
    >
      <div className="max-w-3xl mx-auto px-6 py-20 space-y-12">
<h2 className="text-2xl font-bold text-green-400 border-b border-green-500/30 pb-4">
  System Overview
</h2>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-green-300">
            System Health
          </h2>
          <SystemStatus />
          <SystemTelemetry />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-green-300">
            Security Alerts
          </h2>
          <AlertTimeline />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-green-300">
            System Controls
          </h2>
          <SystemControls />
          <SecurityControls />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-green-300">
            Input Validation Demo
          </h2>
          <InputValidationDemo />
        </div>

      </div>
    </section>
  )
}