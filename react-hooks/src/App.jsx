import { useActionState, useContext, useEffect, useImperativeHandle, useLayoutEffect, useOptimistic, useRef, useState, useTransition } from 'react'

import './App.css'
import { ThemeSwitcher } from './components/theme-switcher';
import Counter from './components/use-reducer-hook';
import ShoppingCart from './components/use-reducer-hook';
import FancyInput from './components/fancy-input';
import Checkbox from './components/checkbox';
import ExpensiveCalculationDemo from './components/use-deferred-example';
import Login from './components/login';
import { useFormStatus } from 'react-dom';
import LoginReact19 from './components/login-react-19';
import TodoList from './components/todo';
import DataFetcher from './components/hook-example';
// import ExpensiveCalculationDemo from './components/use-transition-example';



// function App() {
//   const [count, setCount]=useState(0);
//   return (
//     <div>
//       <p>You clicked {count} times</p>
//       <button onClick={()=>setCount(count+1)}>Increment</button>
//     </div>
//   )
// }

// function App() {
//   const [inputValue, setInputValue]=useState("");
//   return (
//     <div>
//       <input value={inputValue} placeholder='Type something...' onChange={(e)=>setInputValue(e.target.value)}/>
//       <p>You typed:<strong>{inputValue}</strong> </p>
//     </div>
//   )
// }


// useEffect: used to perform side effects defines lifecycle of our components 
// used for fetching the data , clear the intervals/timers when component unmounts
// function App() {
//   const [inputValue, setInputValue]=useState("");
//   const [count, setCount]= useState(0);
//   // useEffect(()=>{
//   //   console.log("rendered")
//   // },[])
//     useEffect(()=>{
//     console.log("rendered")
//   },[count])
//   return (
//     <div>
//       <input value={inputValue} placeholder='Type something...' onChange={(e)=>setInputValue(e.target.value)}/>
//       <p>You typed:<strong>{inputValue}</strong> </p>
//        <p>You clicked {count} times</p>
//       <button onClick={()=>setCount(count+1)}>Increment</button>
//     </div>
//   )
// }

// useLayoutEffect : similar to useEffect but runs before the dom is mounted
// it is rendered before the browser is even painted with the ui 
// function App() {
// const [effectValue, setEffectValue]=useState("initial");
// const [layoutEffectValue, setLayoutEffectValue]= useState("initial");


// // useLayoutEffect runs first then useEffect will run in the console
// useEffect(()=>{
// console.log('useEffect');
// setEffectValue("updated");
// },[]);//runs after the first render
 

// useLayoutEffect(()=>{
// console.log('useLayoutEffect');
// setLayoutEffectValue("updated");//runs after the first render but before browser paints
// },[])
 
//   return (
//     <div>
//       <p>useEffect value: {effectValue}</p>
//             <p>useLayoutEffect value: {layoutEffectValue}</p>
//     </div>
//   )
// }

// export default App


// function App() {
//   const [inputValue,setInputValue]=useState("")
// const [count, setCount]=useState(0);
// const countRef= useRef(0);

// const incrementState= ()=> setCount(count+1);

// const incrementRef=()=>{
//   countRef.current+=1;
//   console.log("ref count:",countRef.current)
// }

// useEffect(()=>{
//   console.log(inputRef.current)// we can access the property of the input tag
//  inputRef.current && inputRef.current.focus();
// },[])

 
//   return (
//     <div>
//      <input 
//      type="text"
//       placeholder='Type something...' 
//       value={inputValue}
//        onChange={(e)=>setInputValue(e.target.value)} 
//        ref={inputRef}
//        />
//     </div>
//   )
// }

// state triggers re render for component but ref doesn't trigger a re render
// function App() {
// const [count, setCount]=useState(0);
// const countRef= useRef(0);

// const incrementState= ()=> setCount(count+1);

// const incrementRef=()=>{
//   countRef.current+=1;
//   console.log("ref count:",countRef.current);
// }


//   return (
//     <div>
//     <h2>useRef vs useState</h2>
//     <div>
//       <h3>useState:</h3>
//     <p>State count: {count}</p>
//     <button onClick={incrementState}>Increment state</button>
//     </div>
//      <div>
//       <h3>useRef:</h3>
//     <p>State count (check console): {countRef.current}</p>
//     <button onClick={incrementRef}>Increment ref</button>
//     </div>
//     </div>
//   )
// }


// useContext  
// function App() {
//   const [inputValue, setInputValue]=useState("");
//   const [count, setCount]= useState(0);
//   // useEffect(()=>{
//   //   console.log("rendered")
//   // },[])
//     useEffect(()=>{
//     console.log("rendered")
//   },[count])
//   return (
//     <div>  
//     <ThemeSwitcher/>
//     <br/>
//       <input value={inputValue} placeholder='Type something...' onChange={(e)=>setInputValue(e.target.value)}/>
//       <p>You typed:<strong>{inputValue}</strong> </p>
//        <p>You clicked {count} times</p>
//       <button onClick={()=>setCount(count+1)}>Increment</button>
//     </div>
//   )
// }



// function App() {
// //  return <Counter/>
// return <ShoppingCart/>
// }



// useImperativeHandle: used when we need to pass something from child to parent
// useImperativeHandle is a React hook that customizes the values exposed by a ref when using forwardRef.
// Normally, refs in React point to:
// DOM elements (<input ref={myRef}/>)
// or component instances (class components)

// BUT…
// 👉 Functional components do NOT expose anything to refs by default.
// If you want the parent to call some methods on the child (like .focus(), .scrollToTop(), .reset()), you need to expose an imperative API.
// This is exactly what useImperativeHandle() does.

// Why do we use useImperativeHandle()?
// ✔️ Use it when the parent needs to control the child via functions.
// Examples:
// Parent wants to call .focus() on a custom input component.
// Parent wants to call .scrollToTop() on a custom scroll container.
// Parent wants to call .open() a modal without props.
// Parent wants to reset a form from outside.

// Basically:
// Use useImperativeHandle() when you want imperative control over a child component that uses functional components.

// ⚙️ How it works
// You must use:
// forwardRef → to allow parent to pass a ref to the child
// useImperativeHandle → to control what the ref exposes

// function App() {
//     const fancyInputRef= useRef();

// return (
//     <div>

//         <FancyInput ref={fancyInputRef}/>
//         {/* i want to focus the input box in fancyinput as soon as we click the button here
//         how to get reference of the input component inside Fancyinput
//           */}

//           <button onClick={()=>fancyInputRef.current.focus()}>Focus</button>
//           <button onClick={()=>fancyInputRef.current.clear()}>Clear</button>
//     </div>
// )
// }


// useId: it helps to generate unique ids that is stable across the server and client render, helps in hydration mismatches 
// donot use useId to generate keys in a list 
// useId() is a React hook used to generate a stable, unique ID for use in the DOM.

// It solves two problems:
// Accessibility (linking label → input)
// You need a unique ID like:
// <label for="email">Email</label>
// <input id="email" />

// Avoiding hydration errors in SSR (e.g., Next.js)
// Random IDs cause mismatch between server & client.
//  useId() generates consistent IDs across server and client.
// When do we use it?
// Use useId() when you need:
// ✔ Unique IDs for ARIA attributes
//  ✔ Linking labels and inputs
//  ✔ Unique IDs that are stable across renders
//  ✔ IDs that match during SSR & hydration
// DO NOT use it for:
//  ❌ Keys in lists
//  ❌ Database IDs
//  ❌ Random values (use nanoid, uuid instead)
// import { useId } from "react";

// export default function EmailField() {
//   const id = useId();

//   return (
//     <div>
//       <label htmlFor={id}>Email</label>
//       <input id={id} type="email" />
//     </div>
//   );
// }

// useId() returns a unique ID like: "r1:0"
// React ensures it’s stable across renders
// Perfect for accessibility

// Multiple inputs in one component:
// function LoginForm() {
//   const emailId = useId();
//   const passwordId = useId();

//   return (
//     <form>
//       <label htmlFor={emailId}>Email</label>
//       <input id={emailId} type="email" />

//       <label htmlFor={passwordId}>Password</label>
//       <input id={passwordId} type="password" />
//     </form>
//   );
// }
// React generates IDs like:
// :r1:0:
// :r1:1:
// :r2:0:

// These IDs are:
// globally unique
// deterministic
// consistent on server + client
// function Checkbox({ label }) {
//   const id = useId();

//   return (
//     <div>
//       <input type="checkbox" id={id} />
//       <label htmlFor={id}>{label}</label>
//     </div>
//   );
// }

// <Checkbox label="Accept Terms" />
// <Checkbox label="Subscribe to newsletter" />
// Each instance gets a different ID.

// Why not use Math.random or uuid()?
// Because:
// They change on every render
// AND especially in SSR (Next.js), they differ server→client, causing:
// Warning: Text content did not match. Server: "a3f4" Client: "91bd"
// useId() avoids this completely.
// function App() {
   

// return (
//     <div>
// {/* even if we render checkbox  multiple times , every checkbox will have separate ids ,  */}
//        <Checkbox/>
//        <Checkbox/>
//        <Checkbox/>
//        <Checkbox/>
//     </div>
// )
// }

// useTransition
// use when we have multiple tabs in our website and when we click on one tab and data is loading continuously, instead of showing empty screen we can make the tab gray or something like that 
// useTransition() is a React hook that lets you mark certain state updates as non-urgent, so React can keep the UI responsive while running heavy or slow updates in the background.

// const [isPending, startTransition] = useTransition();
// isPending → true when the transition is running
// startTransition(callback) → wrap slow state updates here

// React prioritizes updates:
// 1️⃣ Urgent updates (HIGH priority)
// Typing in an input
// Clicking a button
// Selecting text
// These must update immediately.
// 2️⃣ Non-urgent updates (LOW priority)
// Rendering a big list
// Running heavy calculations
// Filtering or sorting large data
// These can wait a bit.
// 👉 useTransition() lets you tell React:
// "This update is non-urgent… do it in the background."This keeps the UI smooth.
// Without useTransition() → UI freezes / lag
// With useTransition() → UI stays responsive

// const [isPending, startTransition] = useTransition();

// startTransition(() => {
//   // Non-urgent update
//   setState(heavyValue);
// });

// UseCase:
// Heavy Calculation
// Searching a last list
// Pagination of a large table

// How It Works Internally (Easy Explanation)
// React does not truly run tasks in background threads.
// It does this:
// Urgent updates → apply IMMEDIATELY
// Non-urgent updates → put in a queue
// While urgent tasks occur (typing, clicking), React pauses the low-priority work
// Once user stops interacting → resume rendering list/heavy work
// This gives a smooth experience.
// function App() {
   

// return (
//     <div>
// <ExpensiveCalculationDemo/>  
//     </div>
// )
// }


// useDefferedValue(): similar to useTransition() , it shows the previous value of calculation instead of showing loading
// is a React hook that lets a value update at a lower priority.
// It tells React:
// “Don’t update this value immediately.
//  If the UI is busy, update it later.”
// It is useful when:
// You want instant input typing
// But a slow calculation or slow UI depends on that input
// So you show old results temporarily while React computes new ones


// const deferredValue = useDeferredValue(value);
// value → your actual value
// deferredValue → React updates this value only when the system is free
// It may temporarily contain the previous value (stale)
// Use Case 1 — Slow Filtering of a Big List
// Without deferred value → UI lags

// Typing freezes because filtering is expensive.
// With useDeferredValue → typing smooth
// Filtering happens slowly, using the previous search keyword.
//  User types in input
// → input updates instantly
// 2. deferredInput updates later
// → stays equal to previous value for a moment
// 3. Expensive calculation runs with deferredInput
// → UI does not freeze
// 4. Show previous results until new results are ready:


// function App() {
   

// return (
//     <div>
// <ExpensiveCalculationDemo/>  
//     </div>
// )
// }


// React 19: useActionState

// function App() {
   

// return (
//     <div>
// <Login/>
//     </div>
// )
// }

// useFormStatus
// function App() {
// return (
//     <div>
// <LoginReact19/>
//     </div>
// )
// }

// useOptimistic
// function App() {
// return (
//     <div>
// <TodoList/>
//     </div>
// )
// }

// custom hook 
function App() {
return (
    <div>
<DataFetcher/>
    </div>
)
}


export default App

// | Feature                   | **useEffect**                                        | **useLayoutEffect**                                  |
// | ------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
// | **When does it run?**     | **After the browser paints the UI** (asynchronously) | **Before the browser paints the UI** (synchronously) |
// | **Blocks browser paint?** | ❌ No                                                 | ✅ Yes                                                |
// | **Use case**              | Network calls, subscriptions, logging                | DOM measurements, sync layout changes                |
// | **Performance impact**    | Fast, non-blocking                                   | Can block render → lower performance                 |
// | **Runs after?**           | The **commit phase**                                 | **Before browser paint in commit phase**             |
// | **User sees flicker?**    | May see flicker if UI changes based on DOM           | No flicker; DOM updates happen before painting       |
