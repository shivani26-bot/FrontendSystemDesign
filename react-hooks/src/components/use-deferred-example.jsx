
import React, { useDeferredValue, useState, useTransition } from "react";

const ExpensiveCalculationDemo = () => {
  const [input, setInput] = useState("");


     

  // heavy calculation
  const runExpensiveCalculation = (value) => {
    const calculatedResults = [];

    // simulate a heavy loop
    for (let index = 0; index < 99999999; index++) {}

    // real calculations
    for (let i = 0; i < 20000; i++) {
      const result = i * parseInt(value || "0", 10);

      if (i % 1000 === 0) {
        calculatedResults.push(result);
      }
    }

    return calculatedResults;
  };

   // store the input value inside useDeferredValue 
   const deferredIput= useDeferredValue(input);
   //provide the deferred input to expensive calculation
//    when expensive calculation is happening instead of showing loading we can provide with previous input value 
       const results = runExpensiveCalculation(deferredIput);

    //    to check new or old data 
    const isStale=deferredIput!==input;

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInput(newValue);

    // heavy task → mark as transition
  
 
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>useTransition Demo:</h2>

      <label>
        Enter a number:{" "}
        <input type="number" value={input} onChange={handleInputChange} />
      </label>

      {/* Conditional rendering */}
     
        <div>
        {isStale && <div>Showing previous results while calculating...</div> }
          <h3>Results:</h3>
          <ul>
            {results.map((result, index) => (
              <li key={index}>
                {(index * 1000)} × {input || 0} = {result}
              </li>
            ))}
          </ul>
        </div>
   
    </div>
  );
};

export default ExpensiveCalculationDemo;



