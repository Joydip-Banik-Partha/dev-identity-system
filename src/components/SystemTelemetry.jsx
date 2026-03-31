import { useSystem } from "../system/SystemContext";

export default function SystemTelemetry() {
  const { requests } = useSystem();

  return (
    <div className="text-xs text-green-500">
      Requests processed: {requests}
    </div>
  )
}