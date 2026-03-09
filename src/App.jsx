import React, { useState, useCallback } from "react";
import Child from "./Child";
import "./App.css";
import { FaReact } from "react-icons/fa";

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="app">

      <div className="header">
        <FaReact className="reactIcon"/>
        <h1>React useCallback Hook</h1>
      </div>

      <div className="card">

        <h2 className="counter">Counter : {count}</h2>

        <Child increment={increment}/>

        <div className="inputBox">
          <input
            type="text"
            placeholder="Type something..."
            value={text}
            onChange={(e)=>setText(e.target.value)}
          />
        </div>

        <p className="info">
          Typing here should NOT re-render the Child component
        </p>

      </div>

    </div>
  );
}

export default App;