function Button({text}){
    const response = (a,b)=> alert(b.type)
    return( <button className="border-2 w-40 rounded-2xl text-white bg-green-700 text-xl" >{text}</button>
)
}
export default Button;