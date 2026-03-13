import { useState } from "react";
import { useRef } from "react";
function Randomnlist (){
    const [numbers,updateNumbersNumbers]=useState([]);//usestate triggers rerendering 
    const inputRef=useRef(null);//usereference will not trigger the rerendering
    
    return<>
    <h3>RandomNumber</h3>
    <ul>
        {
        numbers.map((item) => {
            return <li key={inputRef.current}>{item}</li>
        })
    }
    </ul>
    <button onClick={() => {
        let num = Number.parseInt(Math.random()*100);
        updateNumbersNumbers((prev) => [...numbers,num]);
        inputRef.current= inputRef.current+1;
    }}>Genrate Number</button>
    </>
}
export default Randomnlist;