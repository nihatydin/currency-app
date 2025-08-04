import {useState} from "react";
import {FaArrowAltCircleRight} from "react-icons/fa";
import axios from "axios";

function Currency() {
  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("TRY");
  const [toCurrency, setToCurrency] = useState("USD");
  const [result, setResult] = useState(0);

  const BASE_URL = "https://api.freecurrencyapi.com/v1/latest";
  const API_KEY = import.meta.env.VITE_API_KEY;

  console.log(API_KEY);

  const exchange = async () => {
    // console.log(amount);
    // console.log(fromCurrency);
    // console.log(toCurrency);
    // console.log(result);

    const response = await axios.get(
      `${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`
    );
    // console.log(response.data.data[toCurrency]);

    const result = (amount * response.data.data[toCurrency]).toFixed(2);

    setResult(result);
  };

  return (
    <div className="main-container">
      <div className="container">
        <div>
          <h1
            style={{color: "#fff", letterSpacing: "3px", marginBottom: "30px"}}
          >
            Convert Currency
          </h1>
        </div>
        <div>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="inputa"
            type="text"
          />
          <select onChange={(e) => setFromCurrency(e.target.value)}>
            <option>TRY</option>
            <option>USD</option>
            <option>EURO</option>
          </select>
          <FaArrowAltCircleRight style={{color: "#fff", fontSize: "20px"}} />
          <select onChange={(e) => setToCurrency(e.target.value)}>
            <option>USD</option>
            <option>TRY</option>
            <option>EURO</option>
          </select>
          <input
            value={result}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="inputa"
            type="text"
          />
        </div>
        <div style={{marginTop: "30px"}}>
          <button onClick={exchange} type="submit">
            Exchange
          </button>
        </div>
      </div>
    </div>
  );
}

export default Currency;
