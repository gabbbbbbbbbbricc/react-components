// 5.5 Counter with useState
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="drill">
      <h3>Counter</h3>
      <div className="counter">
        <button onClick={() => setCount((c) => c - 1)} aria-label="Decrease">–</button>
        <span className="count" aria-live="polite">{count}</span>
        <button onClick={() => setCount((c) => c + 1)} aria-label="Increase">+</button>
      </div>
    </div>
  );
}

export default Counter;
