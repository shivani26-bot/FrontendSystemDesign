import React, { useId } from 'react'

// const Checkbox = () => {
//   return (
//     <div>
//     {/* if we click on accept terms it will check the check box  */}
//         <input type="checkbox" id={"terms-checkbox"}/>
//         <label htmlFor={'terms-checkbox'}>Accept Terms</label>
//     </div>
//   )
// }



const Checkbox = () => {
    const id=useId();
  return (
    <div>
    {/* if we click on accept terms it will check the check box  */}
        <input type="checkbox" id={id}/>
        <label htmlFor={id}>Accept Terms</label>
    </div>
  )
}

export default Checkbox