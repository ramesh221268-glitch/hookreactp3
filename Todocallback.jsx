import React, { useCallback, useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const showMessage = useCallback(() => {
    alert("Hello React!");
  }, []);

  console.log("App Render");

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={showMessage}>
        Show Message
      </button>
    </div>
  );
}