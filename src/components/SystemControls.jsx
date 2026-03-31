import { useSystem } from "../system/SystemContext";

export default function SystemControls() {
  const { resetSystem, status } = useSystem();

  return (
    <button
      onClick={resetSystem}
      disabled={status === "ONLINE"}
      className="
        mt-4 px-5 py-2 text-sm rounded-md
        border border-green-500/30
        text-green-400
        hover:bg-green-900/30
        disabled:opacity-40
        disabled:cursor-not-allowed
      "
    >
      Reset System (Recover)
    </button>
  )
}