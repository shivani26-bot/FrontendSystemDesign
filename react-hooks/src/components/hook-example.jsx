import React, { useEffect, useState } from 'react'
import useFetch from '../hooks/use-fetch'

// custom hook 
const DataFetcher = () => {
    // const [data, setData]= useState([]);
//     useEffect(()=>{
//     fetch("api/url").then(res=>res.json()).then(data=>setData(data))
// })

const fetchPosts=()=>{
   return fetch("https://jsonplaceholder.typicode.com/posts").then(res=>res.json()) 
}
const {data,error, loading, fn}= useFetch(fetchPosts);
console.log(data)
useEffect(()=>{
    fn();
},[]);
 
  return (
   <div>
    <h1>Posts</h1>
   
{loading? ("Loading...") :(
     <ul>
 {   data?.map((post)=>(
            <li key={post.id}>{post.title}</li>
        ))}
            </ul>
        )}

   </div>
  )
}

export default DataFetcher