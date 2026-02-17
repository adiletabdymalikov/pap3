import { useState } from "react";

const Calculator = () => {
  const [amount, setAmount] = useState(0);     
  const [rate, setRate] = useState(0);         
  const [years, setYears] = useState(0);       
  const [monthly, setMonthly] = useState(0);   
  const [total, setTotal] = useState(0);       
  const [interest, setInterest] = useState(0); 

  function calculate() {
    const P = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;

    if (isNaN(P) || isNaN(r) || isNaN(n)) {
      return;
    }

    
    const m = (P * r) / (1 - Math.pow(1 + r, -n));
    const totalPayment = m * n;
    const totalInterest = totalPayment - P;

    setMonthly(m.toFixed(2));
    setTotal(totalPayment.toFixed(2));
    setInterest(totalInterest.toFixed(2));
  }

  return (
    <>
      <h3>Кредитный калькулятор</h3>

      Сумма кредита:
      <input
        type="text"
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />

      Процентная ставка (%):
      <input
        type="text"
        onChange={(e) => setRate(e.target.value)}
      />
      <br />

      Срок кредита (в годах):
      <input
        type="text"
        onChange={(e) => setYears(e.target.value)}
      />
      <br />

      <button onClick={calculate}>Рассчитать</button>

      <br /><br />

      Ежемесячный платёж: {monthly} <br />
      Общая выплата: {total} <br />
      Переплата: {interest}
    </>
  );
};

export default Calculator;