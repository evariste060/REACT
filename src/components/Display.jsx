import Clock from "../Clock"
export default function Dispaly(){
    const time = new Date().toLocaleString()
    return(
        <Clock time={time} color="blue"/>
    )
}