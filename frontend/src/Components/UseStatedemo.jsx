import { useState } from "react";

function Favcolor(){
    let [color,setColor]= useState("skyblue");  //setcolor - rerender - color/it persist the chsnged state according to thr user action 
    return <>
    <h3>my favorite color is {color}</h3>
    
    <button onClick={()=>setColor("blue")}>Blue</button>
    <button onClick={()=>setColor("red")}>Red</button>
    
    </>

}
export default Favcolor
