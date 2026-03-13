import { useState } from "react";
import { useEffect } from "react";
function MyCounter(){
    const [count,setCount]=useState(0);
    useEffect(()=>{
        document.title=`counter:${count}`;//task to perform
    },[count]);//dependency array//if empyt the task will execute only once
    return <>
    <h3>counter:{count}</h3>
    <button onClick={()=>setCount(count+1)}>Increment + </button>
    </>
}
export default MyCounter;