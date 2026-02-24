import HelloMessage from "./components/HelloMessage"
import Button from "./components/Button"
import Header from "./components/Header"
import Dispaly from "./components/Display"
import Profile from "./components/Profile"
import JokeData from "./Jokes"
import Entry from "./components/Entry"
import ListGroup from "./components/ListGroup"
import Counter from "./components/Counter"
import Form from "./components/Form"
import Select from "./components/Select"
function Great(props){
  const {name="Evariste",Age}  = props
  return <p1 className="text-2xl font-serif text-blue-500 underline underline-offset-10 pl-20">hello do see me {name}{Age}</p1>
}
function App(){
  const jokeData = JokeData.map((e,i)=><li key={i}>{e.setup}</li>)
  return(
    <div>
      <ListGroup/>
      <Counter/>
      <Form/>
      <Select/>

    </div>
 
  )
}
export default App
