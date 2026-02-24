import { useState } from "react"

export default function Select(){
    const [library, setLibrary] = useState("React")
    const change = (e)=> setLibrary(e.target.value)
    return (
        <select>
            <option value={library}>React</option>
            <option value="Angular">Angular</option>
            <option value="Vue">Vue</option>
            <option value="Next Js">Next JS</option>
            <option value="Express JS">Express JS</option>
        </select>
    )
}