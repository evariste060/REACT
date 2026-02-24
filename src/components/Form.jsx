import { useState } from "react";
import Button from "./Button";

export default function Form(){
    let [inputData,setInputData] = useState({
        userName : '',
        email : '',
        password : ''
    })
    const handleChange = (e) => {
        const {name, value} = e.target;
        setInputData((prevData) => ({
            ...prevData,
            [name] : value
        }));
    const handleSubmit = (e) => {
        e.preventDefault()
        alert(inputData)
    }
    }
    return (
        <form onSubmit={handleSubmit}>
            <label>
                Name:
                <input
                name="userName"
                type="text"
                value={inputData.userName}
                onChange={handleChange}
                />
            </label>
            <label>
                Email:
                <input
                name="Email"
                type="text"
                value={inputData.email}
                onChange={handleChange}
                />
            </label>
            <label>
                Password:
                <input
                name="password"
                type="text"
                value={inputData.password}
                onChange={handleChange}
                />
            </label>
            <p>Current Name: {inputData.userName}</p>
            <Button text="Submit"/>

        </form>
    )
}