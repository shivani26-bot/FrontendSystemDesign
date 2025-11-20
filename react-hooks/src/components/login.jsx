import { useActionState } from "react";

// useActionState
import React from 'react'
import { loginUser } from "../api/user";

const Login = () => {
   
// useActionState takes login function and provide the prvious state and formData 
// how to update the state, whatever we return from login will be updation of the state    
// const [state, actionFunction, isPending] = useActionState(
//   serverAction,
//   initialState
// );
// serverAction → the async function you want to call (usually a server action)
// initialState → starting state (text, object, null, etc.)
// Return
// state → the result returned by the server action
// actionFunction → a wrapped function you call instead of the server action
// isPending → boolean indicating the action is running

const login=async(prevState, formData)=>{
    console.log("prevState",prevState);
   
const username=formData.get("username");
const password=formData.get("password");
console.log(username,password)
 console.log("formData",formData);

try{
    const response=await loginUser(username, password);
    console.log(response.data);
    return {data: response.data, error:null}
}catch(error){
    // return {...prevState,error:error.error}
     return {data:null,error:error.error}
}
}

 // it takes the callback and and initial value for state and returns us with actual state, submitAction and isPending
    const [user, submitAction, isPending]=useActionState(login,{
        data:null, error:null,
    });
  return (
    <form action={submitAction}>
        <div>
            <label>Username:</label>
            <input name="username" type="text" required/>
        </div>
        <div>
            <label>Password</label>
            <input name="password" type="password" required/>
        </div>
        <button type="submit" disabled={isPending}>{isPending? "Logging in..." :"Login"} </button>
        {user?.data && <p>Logged in: {user.data.email}</p>}
        {user.error && <p>{user.error}</p>}
    </form>
  )
}

export default Login

// useActionState() is a React hook that helps you manage:
// form submission
// async logic
// loading state (isPending)
// state update based on the result of an action

// const [state, actionFnWrapped, isPending] = useActionState(
//     actionFunction,
//     initialState
// );




// without useActionState():
// import React, { useState } from "react";
// import { loginUser } from "../api/user";

// const Login = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const [user, setUser] = useState(null);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");
//     setUser(null);

//     try {
//       const response = await loginUser(username, password);
//       setUser(response.data);
//     } catch (err) {
//       setError(err.error || "Login failed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div>
//         <label>Username:</label>
//         <input
//           type="text"
//           required
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />
//       </div>

//       <div>
//         <label>Password:</label>
//         <input
//           type="password"
//           required
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//       </div>

//       <button type="submit">Login</button>

//       {user && <p>Logged in as: {user.email}</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </form>
//   );
// };

// export default Login;

// const Login = () => {
//   const [user, setUser] = useState(null);      // stores successful user data
//   const [error, setError] = useState(null);    // stores error message

//   const handleSubmit = async (e) => {
//     e.preventDefault(); // Prevent page reload

//     setError(null);
//     setUser(null);

//     const formData = new FormData(e.target);
//     const username = formData.get("username");
//     const password = formData.get("password");

//     try {
//       const response = await loginUser(username, password);
//       setUser(response.data); // store user data
//     } catch (err) {
//       setError(err.error || "Login failed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div>
//         <label>Username:</label>
//         <input name="username" type="text" required />
//       </div>

//       <div>
//         <label>Password:</label>
//         <input name="password" type="password" required />
//       </div>

//       <button type="submit">Login</button>

//       {user && <p>Logged in as: {user.email}</p>}
//       {error && <p style={{ color: "red" }}>Error: {error}</p>}
//     </form>
//   );
// };

// export default Login;
