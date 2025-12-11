import "./App.css";
import Keypad from "./keypad";
import { useState } from "react";
function App() {
  let [input, setInput] = useState("");
  function handleClick(value) {
    setInput(input + value);
  }
  function calculate(value) {
    let output = eval(input);
    setInput(output);
  }
  function handleClear() {
    setInput("");
  }
  return (
    <div className="container">
      <h2>Calculator App</h2>
      <div className="calculator">
        <input type="text" value={input} className="output" />
        <Keypad
          handleClick={handleClick}
          handleClear={handleClear}
          calculate={calculate}
        />
      </div>
    </div>
  );
}

export default App;
