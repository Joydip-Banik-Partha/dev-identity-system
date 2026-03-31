import { useSystem } from "../system/SystemContext";

export default function AlertTimeline() {
  const { alerts } = useSystem();

  if (alerts.length === 0) {
    return (
      <div className="text-green-500 text-sm">
        No security alerts detected.
      </div>
    );
  }

  return (
    <div className="border border-green-500/30 rounded-md p-4 bg-black/60">
      <h3 className="text-green-400 font-semibold mb-3 text-sm">
        Security Alerts
      </h3>

      <ul className="space-y-2 text-sm">
        {alerts.map((alert, index) => (
          <li
            key={index}
            className="flex flex-col border-l-2 border-yellow-400 pl-3"
          >
            <span className="text-yellow-400">
              {alert.message}
            </span>
            <span className="text-green-500 text-xs">
              {new Date(alert.time).toLocaleTimeString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}