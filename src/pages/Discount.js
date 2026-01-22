import React, { useState } from "react";
import "../styles/gst.css";


function Discount() {
  const [amount, setAmount] = useState("");
  const [discount, setDiscount] = useState("");
  const [discountType, setDiscountType] = useState("%");
  const [gstRate, setGstRate] = useState(5);

  const value = Number(amount);
  const disc = Number(discount);

  let actualAmount = 0;
  let discountAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (value) {
    actualAmount = value;

    discountAmount =
      discountType === "%"
        ? (actualAmount * disc) / 100
        : disc;

    const afterDiscount = actualAmount - discountAmount;
    gstAmount = (afterDiscount * gstRate) / 100;
    totalAmount = afterDiscount + gstAmount;
  }

  return (
    <div className="page">
      <div className="header">
        <h1>FREE DISCOUNT CALCULATOR</h1>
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
            <label>Discount</label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Type</label>
            <select
              value={discountType}
              onChange={(e) => setDiscountType(e.target.value)}
            >
              <option value="%">%</option>
              <option value="₹">₹</option>
            </select>
          </div>

          <div className="field">
            <label>GST %</label>
            <select
              value={gstRate}
              onChange={(e) => setGstRate(Number(e.target.value))}
            >
              <option value={5}>5%</option>
              <option value={12}>12%</option>
              <option value={18}>18%</option>
              <option value={28}>28%</option>
            </select>
          </div>
        </div>

        <div className="result-row">
          <div className="result-box">
            <h2>₹{actualAmount.toFixed(0)}</h2>
            <span>Actual Amount</span>
          </div>

          <div className="symbol">−</div>

          <div className="result-box">
            <h2>₹{discountAmount.toFixed(0)}</h2>
            <span>Discount Amount</span>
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

export default Discount;
