/* eslint-disable react/prop-types */
import "../Keyboard/Keyboard.css";
import { evaluate } from "mathjs";

const keys = {
  0: "zero",
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  "=": "equals",
  "/": "divide",
  "*": "multiply",
  "+": "add",
  ".": "decimal",
  DEL: "clear",
  "-": "subtract",
};

function Keyboard({ setDisplay, display }) {

  const handleClickButton = (role, key) => {
    switch (role) {
      case "clear":
        setDisplay("0");
        return;
      case "equals":
        try {
          const result = evaluate(display);
          setDisplay(String(result));
        } catch {
          setDisplay("ERROR");
        }
        return;
      case "add":
        setDisplay((prev) => {
          if (prev === "0") {
            return key;
          }
          const lastChar = prev.slice(-1);
          const beforeLastChar = prev.slice(-2, -1);
          if (
            ["/", "*", "+", "-"].includes(lastChar) &&
            !["/", "*", "+"].includes(beforeLastChar)
          ) {
            return prev.slice(0, -1) + key;
          }
          if (lastChar === "-" && ["/", "*", "+"].includes(beforeLastChar)) {
            return prev.slice(0, -2) + key;
          }
          return prev + key;
        });
        return;
      case "divide":
        setDisplay((prev) => {
          if (prev === "0") {
            return key;
          }
          const lastChar = prev.slice(-1);
          const beforeLastChar = prev.slice(-2, -1);
          if (
            ["/", "*", "+", "-"].includes(lastChar) &&
            !["/", "*", "+"].includes(beforeLastChar)
          ) {
            return prev.slice(0, -1) + key;
          }
          if (lastChar === "-" && ["/", "*", "+"].includes(beforeLastChar)) {
            return prev.slice(0, -2) + key;
          }
          return prev + key;
        });
        return;
      case "subtract":
        setDisplay((prev) => {
          if (prev === "0") {
            return key;
          }
          const lastChar = prev.slice(-1);
          if (lastChar === "-") {
            return prev;
          }
          return prev + key;
        });
        return;
      case "multiply":
        setDisplay((prev) => {
          if (prev === "0") {
            return key;
          }
          const lastChar = prev.slice(-1);
          const beforeLastChar = prev.slice(-2, -1);
          if (
            ["/", "*", "+", "-"].includes(lastChar) &&
            !["/", "*", "+"].includes(beforeLastChar)
          ) {
            return prev.slice(0, -1) + key;
          }
          if (lastChar === "-" && ["/", "*", "+"].includes(beforeLastChar)) {
            return prev.slice(0, -2) + key;
          }
          return prev + key;
        });
        return;
      case 'decimal':
        setDisplay((prev) => {
          if (prev === ".") {
            return key;
          }
          const lastChar = prev.slice(-1);
          if (lastChar === ".") {
            return prev;
          }
          const parts = prev.split(/[-+/*]/)
          if (!parts.length && prev.includes('.')) {
            return prev
          }
          if (parts.length && parts[parts.length - 1].includes('.')) {
            return prev
          }
          return prev + key;
        });
        return
      default:
        setDisplay((prev) => (prev === "0" ? key : prev + key));
    }
  };

  return (
    <div className="d-grid grid-template-columns gap-2">
      {Object.entries(keys).map(([key, role]) => (
        <button
          key={key}
          id={role}
          className={`btn fs-4 w-100 fw-semibold p-4 ${
            role === "clear"
              ? "btn-danger"
              : role === "equals"
              ? "btn-success"
              : "btn-primary"
          }`}
          onClick={() => handleClickButton(role, key)}
        >
          {key}
        </button>
      ))}
    </div>
  );
}

export default Keyboard;
