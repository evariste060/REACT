import myImage from "../assets/evariste.jpeg"
export default function Entry(props) {
    return (
    <div className="border-2 mx-10 mt-4">
        <div className="rounded-2xl w-60"><img src="https://scrimba.com/links/travel-journal-japan-image-url" className="w-full   rounded-3xl" alt="Evariste Compiler" /></div>
        <h1 className="font-semibold">Name: <span className="text-xl font-serif text-blue-900 font-light">Evariste Nkurunziza</span></h1>
        <h1 className="font-semibold">Profession: <span className="text-xl font-serif text-blue-900 font-light"> Software Engineer</span></h1>
        <h1 className="font-semibold">Languages I've used : <span className="text-xl">JavaScript, TypeScript, Python, Java</span></h1>
        <p>I am Year two comp science students in UR I am passionate about coding. and I am so excited to share my journey with you</p>
        <p className="border-2 border-red-400 w-56 text-2xl text-center text-white bg-blue-800 rounded-3xl"><a href=""> Evariste Github</a></p>
        


    </div>);
    
}
    