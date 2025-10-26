import { useState } from "react"


function RandomNumberGenerator() {

    const [num, setNum] = useState<number | null>(null)

    const handleRandomNum = () =>{
        setNum(Math.floor(Math.random()*100))
    }

  return (
    <div>
        {num}
        <button onClick={handleRandomNum}>Genrate Random Number</button>
    </div>
  )
}

export default RandomNumberGenerator