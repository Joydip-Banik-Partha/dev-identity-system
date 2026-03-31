import { useSystem } from "../system/SystemContext";

export default function SecurityControls() {
  const { features, toggleFeature } = useSystem();

  return (
    <div className="border border-green-500/30 rounded-md p-4 bg-black/60 space-y-3 max-w-md mx-auto">
      <h3 className="text-green-400 text-sm font-semibold">
        Security Controls
      </h3>

      {Object.entries(features).map(([name, enabled]) => (
        <label
          key={name}
          className="flex items-center justify-between text-sm text-green-300"
        >
          <span>{name}</span>
          <input
            type="checkbox"
            checked={enabled}
            onChange={() => toggleFeature(name)}
            className="accent-green-400"
          />
        </label>
      ))}
    </div>
  )
}