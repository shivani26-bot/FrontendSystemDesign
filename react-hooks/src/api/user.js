import React from 'react'

export const loginUser = (username,password) => {
  return new Promise((resolve, reject)=>{
    setTimeout(() => {
        if(username==="user" && password==="pass"){
            resolve({
                success:true,
                data:{
                    username,
                    email:"user@example.com",
                    token:"Xj34gwpvRPlXKQfPyD9Vt3yEeb9fpOtBR6KfaeGFjasZHdRMfYY8bhZxLqAkvGJu"
                },
            });
        }else{
            reject({success:false, error: "Invalid credentials"})
        }
    }, 1000);
  })
}
