import { useState } from "react";
import { useSystem } from "../system/SystemContext";

export default function InputValidationDemo() {
  const [input, setInput] = useState("");
  const [blocked, setBlocked] = useState(false);
  const { raiseAlert } = useSystem();

  function handleSubmit(e) {
    e.preventDefault();

    const dangerousPattern = /<script>|javascript:|onerror=|onload=/i;

    if (dangerousPattern.test(input)) {
      setBlocked(true);
      raiseAlert("Potential XSS attempt blocked");
      return;
    }

    setBlocked(false);
    alert("Input accepted safely.");
    setInput("");
  }

  return (
    <div className="border border-green-500/30 bg-black/60 rounded-md p-4 space-y-3 max-w-md mx-auto">
      <h3 className="text-green-400 text-sm font-semibold">
        Input Validation Demo (XSS Protection)
      </h3>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter user input..."
          className="w-full bg-black text-green-300 border border-green-500/30 rounded px-3 py-2 text-sm focus:outline-none"
        />

        <button
          type="submit"
          className="px-4 py-2 text-sm border border-green-500/30 rounded-md text-green-400 hover:bg-green-900/20"
        >
          Submit Input
        </button>
      </form>

      {blocked && (
        <p className="text-yellow-400 text-xs">
          ⚠ Suspicious input detected and blocked.
        </p>
      )}
    </div>
  )
}