import "./Result.css";

function Result({ result }) {
  return (
    <div className="result-box">
      <h2>Result</h2>

      <div className="result-item">
        <span>Total Price</span>
        <strong>{result.totalPrice}</strong>
      </div>

      <div className="result-item">
        <span>Most Expensive Item</span>
        <strong>{result.expensiveItem.name}</strong>
      </div>

      <div className="result-item">
        <span>Price</span>
        <strong>{result.expensiveItem.price}</strong>
      </div>
    </div>
  );
}

export default Result;