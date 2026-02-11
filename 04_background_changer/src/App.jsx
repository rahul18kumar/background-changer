import {useState} from "react"

function App() {
  const [color,setColor] = useState("white")

  return (
    <div className=" w-full h-screen"
    style={{backgroundColor : color}}
    >
      <div className=" flex fixed flex-wrap justify-center bottom-12 inset-x-0 gap-6">
          <button
          onClick={()=> setColor("green")}
          className="px-3 py-2 rounded-lg text-white" style={{backgroundColor : "green"}}>Green</button>
          <button
          onClick={()=> setColor("red")}
          className="px-3 py-2 rounded-lg text-white" style={{backgroundColor : "red"}}>Red</button>
          <button
          onClick={()=> setColor("blue")}
          className="px-3 py-2 rounded-lg text-white" style={{backgroundColor : "blue"}}>Blue</button>
          <button
          onClick={()=> setColor("yellow")}
          className="px-3 py-2 rounded-lg text-white" style={{backgroundColor : "yellow"}}>Yellow</button>
          <button
          onClick={()=> setColor("black")}
          className="px-3 py-2 rounded-lg text-white" style={{backgroundColor : "black"}}>Black</button>
          <button
          onClick={()=> setColor()}
           className="px-3 py-2 rounded-lg text-brown border border-black" style={{backgroundColor:color}}>Reset</button>
      </div>
    </div>
  )
}

export default App
