import { useState } from "react";

function ColorChange() {
  const colorCodes: string[] = ["red", "blue", "violet", "orange", "green"];
  const [colorCode, setColorCode] = useState<number>(0);
  const [bgColor, setBgColor] = useState<string>(colorCodes[colorCode]); // initial color
  document.body.style.backgroundColor = bgColor;

  const handleChangeBackgroundColors = (): void => {
    if (bgColor === "green") {
      // one way to code
      // if (colorCode === colorCodes.length - 1) {
      // two way to code
      setColorCode(0);
      setBgColor(colorCodes[0]);
    } else {
      setBgColor(colorCodes[colorCode + 1]);
      setColorCode(colorCode + 1);
    }
  };
  return (
    <div>
      <h1>Click On Button to Change Colors</h1>
      <button onClick={handleChangeBackgroundColors}>Change Color</button>
    </div>
  );
}

export default ColorChange;
