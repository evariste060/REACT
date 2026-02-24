import { useState } from "react"

function ListGroup(){
    const names = ["Evariste","Theogene","Cynthia","Daine","Ange"]
    const [selectedIndex,setSelectedIndex] = useState(-1)
    return (
       <div className="mx-20">
           <h1 className="text-2xl text-blue-700 text-center">Developer Group</h1>
           <ul className="font-serif">
               {names.map((name,index)=>
               <li onMouseLeave={()=>setSelectedIndex(index)}
                key={index} className={(selectedIndex == index) &&"bg-blue-900 text-white text-2xl"}>
                    {index +1}.{name}</li>)}
           </ul>
       </div>
    )
}
export default ListGroup