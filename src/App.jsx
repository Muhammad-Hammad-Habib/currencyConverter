import { useState } from "react";
import CurrencyConverter from "./compo/currencyConverter";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <CurrencyConverter />
    </>
  );
}

export default App;
