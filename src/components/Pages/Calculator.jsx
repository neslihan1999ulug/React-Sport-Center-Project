import React, { use } from 'react'
import { useState, useRef } from 'react';

function Calculator() {
  const [height, setHeight] = useState(0);
  const [weight, setWeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const IndicatorRef = useRef(null);


  function CalculateBMI(h, w) {
    if (h > 0 && w > 0) {
      const bmiValue = (w / ((h / 100) * (h / 100))).toFixed(1);
      setBmi(bmiValue);
      moveIndicator(bmiValue);
    } else {
      setBmi("");
      moveIndicator("");
    }
  }

  function moveIndicator(bmiValue) {
    if (!IndicatorRef.current) return;
    let positionPercent = 0;
    const bmiNum = parseFloat(bmiValue);


    if (bmiNum < 18.5) {
      positionPercent = 15;
    } else if (bmiNum < 25) {
      positionPercent = 30;
    } else if (bmiNum < 30) {
      positionPercent = 45;
    } else if (bmiNum < 35) {
      positionPercent = 65;
    } else {
      positionPercent = 80;
    }

    IndicatorRef.current.style.left = positionPercent + "%";
  }
  function handleHeightChange(e) {
    setHeight(e.target.value);
    CalculateBMI(e.target.value, weight);
  }
  function handleWeightChange(e) {
    setWeight(e.target.value);
    CalculateBMI(height, e.target.value);
  }

  return (
    <section className="calculator" id="calculator">
      <div className="calculator-container">
        <div className="calculator-info">
          <h1>BMI Calculator</h1>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate illum itaque magnam, aliquid quis totam
            culpa
            eum minus delectus.Eligendi delectus conseq.
            <br />
            <br />
            Quos aperiam dolore rerum, voluptatem reiciendis voluptas deserunt veritatis doloribus tenetur ad voluptatibus
            velit. Eligendi delectus consequatur.
          </p>
          <div className="bmi-input">
            <label>
              <input id="height" className="calculator-input" type="number" placeholder="Your height" required value={height} onChange={handleHeightChange} />
              <span>cm</span>
            </label>
            <label>
              <input id="weight" className="calculator-input" type="number" placeholder="Your weight" required value={weight} onChange={handleWeightChange} />
              <span>kg</span>
            </label>
          </div>
        </div>
        <div className="calculator-result">
          <h2>Your BMI</h2>
          <img className="calculator-img" src="/images/bmi-index.jpg" alt="bmi-index-image" />
          <div className="bmi-indicator" ref={IndicatorRef}></div>
        </div>
      </div>
    </section>
  )
}


export default Calculator