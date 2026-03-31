import { useSystem } from "../system/SystemContext";

export default function SystemStatus() {
  const { status } = useSystem();

  const color =
    status === "ONLINE"
      ? "bg-green-400"
      : status === "DEGRADED"
      ? "bg-yellow-400"
      : "bg-red-400";

  return (
    <div className="border border-green-500/30 bg-black/60 px-4 py-2 rounded-md text-sm inline-flex items-center gap-2">
      <span className={`h-2 w-2 rounded-full ${color}`}></span>
      <span>System Status: {status}</span>
    </div>
  )
}