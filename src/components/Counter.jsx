import { useState } from "react";

export default function Counter(){
    let [count,setCount] = useState(0)
    return (
        <div className="mx-40 border-2 p-3 mt-5">
            <h1 className="text-3xl text-blue-900 text-center font-bold">Counter</h1>
            <p className="text-3xl text-center">{count}</p>
            <div className="flex justify-between">
                <button onClick={()=>setCount(count-=1)}className="border-2 w-40 rounded-2xl text-white bg-green-700 text-xl">Decrease</button>
                <button onClick={()=>setCount(count+=1)}className="border-2 w-40 rounded-2xl text-white bg-red-700 text-xl">Increase</button>
            </div>
        </div>
    )
}