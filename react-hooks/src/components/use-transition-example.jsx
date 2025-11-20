
import React, { useState, useTransition } from "react";

const ExpensiveCalculationDemo = () => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);


//   it marks the update as non urgent so that other things can perform properly 
// currently we can see a lag while performing the calculation 
const [isPending,startTransition]=useTransition();
// now we can see a loading instead of lagging for heavier calculations 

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

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInput(newValue);

    // heavy task → mark as transition
    startTransition(() => {
      const calculatedResults = runExpensiveCalculation(newValue);
      setResults(calculatedResults);
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>useTransition Demo:</h2>

      <label>
        Enter a number:{" "}
        <input type="number" value={input} onChange={handleInputChange} />
      </label>

      {/* Conditional rendering */}
      {isPending ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h3>Results:</h3>
          <ul>
            {results.map((result, index) => (
              <li key={index}>
                {(index * 1000)} × {input || 0} = {result}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExpensiveCalculationDemo;



// import React, { useState } from 'react';

// const ExpensiveCalculationDemo = () => {
//   const [input, setInput] = useState("");
//   const [results, setResults] = useState([]);

//   // simulate an expensive calculation 
//   const runExpensiveCalculation = (value) => {
//     const calculatedResults = [];

//     // simulate heavy work
//     for (let index = 0; index < 999999999; index++) {}

//     // heavy calculation loop
//     for (let i = 0; i < 20000; i++) {
//       const result = i * parseInt(value || "0", 10);
//       if (i % 1000 === 0) {
//         calculatedResults.push(result);
//       }
//     }

//     return calculatedResults;
//   };

//   const handleInputChange = (e) => {
//     const newValue = e.target.value;
//     setInput(newValue);

//     const calculatedResults = runExpensiveCalculation(newValue);
//     setResults(calculatedResults);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>useTransition Demo (without startTransition):</h2>

//       <div>
//         <label>
//           Enter a number:{" "}
//           <input type="number" value={input} onChange={handleInputChange} />
//         </label>
//       </div>
//     </div>

//   <div>
//           <h3>Results:</h3>
//           <ul>
//             {results.map((result, index) => (
//               <li key={index}>
//                 {(index * 1000)} × {input || 0} = {result}
//               </li>
//             ))}
//           </ul>
//         </div>
//   );
// };

// export default ExpensiveCalculationDemo;
