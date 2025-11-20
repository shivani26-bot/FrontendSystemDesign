// custom hooks for fetching data : starts with useFetch

import { useState } from "react";


// useEffect(()=>{
//     fetch("api/url").then(res=>res.json()).then(data=>setData(data))
// })
const useFetch=(cb)=>{

const [data, setData]= useState(undefined);
const [loading, setLoading]= useState(null);
const [error, setError]= useState(null);

   const fn= async(...args)=>{
        setLoading(true);
        setError(null);
        try{
const response= await cb(...args);
setData(response);
setError(null);
        }catch(error){
            setError(error)
            window.alert(error.message);
        }finally{
            setLoading(false)
        }
     }

     return {loading,error, data, fn};

}

export default useFetch;