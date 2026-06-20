
import {useState} from 'react'

function App(){

  const [n1, setN1] = useState()
  const [n2, setN2] = useState()

  const [total, setTotal] = useState()

  function adding(){
    setTotal(Number(n1)+Number(n2))
    console.log(total)
  }

  return(

    <div>
      <h1>Adding to two numbers</h1>

      <input 
      type="number"
      placeholder='Enter first number'
      value = {n1}
      onChange = {(e)=>setN1(e.target.value)} />

      <br />
      <br />

      <input 
      type="number"
      placeholder='Enter first number'
      value = {n2}
      onChange = {(e)=>setN2(e.target.value)} />

      <br />
      <br />

      <button onClick = {adding}>Add</button>

      <h3>Total: {total}</h3>

    </div>

    

  )
}

export default App