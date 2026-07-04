import { useState } from "react";
import ItemForm from "./components/Items";
import Result from "./components/Result";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Items Calculator</h1>

      <ItemForm setResult={setResult} />

      {result && <Result result={result} />}
    </div>
  );
}

export default App;