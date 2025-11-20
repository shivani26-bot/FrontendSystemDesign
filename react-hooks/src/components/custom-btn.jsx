import React from 'react'
import {useFormStatus} from "react-dom";

// how to pass isPending inside the button here without using props , useFormStatus
const SubmitBtn  = () => {
    // this hook checks if there is any form element in its parent tag, it also searches deeply nested whereever the first form is found as parent, parent element for submitbutton is form  , it checks the nearest form tag
//    it automatically picks the pending value from the form 
    const {pending}= useFormStatus();
  return (
<button type="submit">{pending ? "Logging in..." :"Login" }</button>
  )
}

export default SubmitBtn 