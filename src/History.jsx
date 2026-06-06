import { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/history")
      .then((res) => setHistory(res.data));
  }, []);

  return (
    <div>
      <h2>Detection History</h2>

      <table border="1">
        <thead>
          <tr>
            <th>File</th>
            <th>Result</th>
            <th>Confidence</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item) => (
            <tr key={item._id}>
              <td>{item.filename}</td>
              <td>{item.prediction}</td>
              <td>{item.confidence}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}export default History;