import "./App.css";
import Show_inputs from "./Component/Show_inputs";
import Show_display from "./Component/Show_display";
import { useState } from "react";

function App() {
  const Arr = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "/",
    "7",
    "8",
    "*",
    "=",
    "9",
    "0",
    ".",
  ];
  let [calVal, setcalVal] = useState("");
  const ButtonClick = (event) => {
    let btn_value = event.target.innerText;
    if (btn_value === "C") {
      setcalVal("");
    } else if (btn_value === "=") {
   const result=eval(calVal);
   setcalVal(result)
    } else {
      const newDisplayVal=calVal + btn_value;
setcalVal(newDisplayVal)
    }
  };
  return (
    <div className="calculator">
      <Show_display display_value={calVal}></Show_display>
      <Show_inputs Arr={Arr} ButtonClick={ButtonClick}></Show_inputs>
    </div>
  );
}

export default App;
