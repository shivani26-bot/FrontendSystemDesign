import React, { useEffect, useImperativeHandle, useRef, useState } from 'react'

const  FancyInput  = ({ref}) => {
const [inputValue,setInputValue]=useState("");
const inputRef=useRef(null);

// now we are focusing the input button as soon as we render
// useEffect(()=>{
//     inputRef.current && inputRef.current.focus();
// },[])

// gives reference of the child component to parent component 
useImperativeHandle(ref, ()=>({
    focus:()=>{
        inputRef.current.focus();
    },
    clear:()=>{
        inputRef.current.value=""
    }
}))
  return (
    <div>
    <input type='text' placeholder='type something...' value={inputValue} onChange={(e)=>setInputValue(e.target.value)} ref={inputRef}/>
     <p>You typed: <strong>{inputValue}</strong> </p>
      </div>
  )
}

export default FancyInput 