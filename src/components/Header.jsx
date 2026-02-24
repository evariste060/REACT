export default function Header() {
    const hours = new Date().getHours()
    let timeOfDay = ''
    if(hours<12){
        timeOfDay = "Morning"
    }
    else if (hours>12) timeOfDay = "Afternoon"
    return (
        <h1>Good {timeOfDay}</h1>
    )
}