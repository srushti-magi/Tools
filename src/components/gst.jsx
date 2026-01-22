import React, { useState } from "react";
import "./gst.css";

function GST() {
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState(0);
  const [taxType, setTaxType] = useState("exclusive");

  let actualAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  const value = Number(amount);

  if (value) {
    if (taxType === "exclusive") {
      actualAmount = value;
      gstAmount = (value * gstRate) / 100;
      totalAmount = actualAmount + gstAmount;
    } else {
      totalAmount = value;
      actualAmount = (value * 100) / (100 + gstRate);
      gstAmount = totalAmount - actualAmount;
    }
  }

  return (
    <div className="page">
      <div className="header">
        <h1>FREE GST CALCULATOR</h1>
       </div>

      <div className="calculator">
        <div className="row">
          <div className="field">
            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="field">
            <label>GST %</label>
            <select
              value={gstRate}
              onChange={(e) => setGstRate(Number(e.target.value))}
            >
              <option value={5}>5%</option>
              <option value={10}>10%</option>
              <option value={15}>15%</option>
              <option value={20}>20%</option>
            </select>
          </div>

          <div className="field">
            <label>Tax</label>
            <select
              value={taxType}
              onChange={(e) => setTaxType(e.target.value)}
            >
              <option value="exclusive">Exclusive</option>
              <option value="inclusive">Inclusive</option>
            </select>
          </div>
        </div>

        <div className="result-row">
          <div className="result-box">
            <h2>₹{actualAmount.toFixed(0)}</h2>
            <span>Actual Amount</span>
          </div>

          <div className="symbol">+</div>

          <div className="result-box">
            <h2>₹{gstAmount.toFixed(0)}</h2>
            <span>GST Amount</span>
          </div>

          <div className="symbol">=</div>

          <div className="result-box">
            <h2>₹{totalAmount.toFixed(0)}</h2>
            <span>Total Amount</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GST;
