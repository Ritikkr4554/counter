import React from 'react'
import './App.css'

function App() {
  const [count, setCount] = React.useState(0)

  const handleIncrement =  () => {
    try {
      setCount(count+ 1);
    } catch (errorr) {
      console.error(`Error in handleIncrement ${errorr}`)
    }
  }

  function handleDecrement() {
    try {
      setCount(count - 1);
    } catch (er) {
      console.error(`Error in handleDecrement ${er}`)
    }
  }

  function reset() {
    try {
      setCount(0);
    } catch (error) {
      console.error("Error in reset", error)
    }
  }



  return (
    <>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh"}}>
        <div style={{ background: "rgba(246, 246, 242, 1)", height: "auto" }}>

          <h1 style={{ display: "flex", height: "100px", justifyContent: "center", fontSize: 72, alignItems: "center", margin: "auto", border: "2px solid black", width: 247, marginTop: 10 }}>{count}</h1>

          <div style={{ display: "flex", justifyContent: "center" }}>

            <button style={{ padding: 20, margin: "20px 20px", backgroundColor: "black", color: "white", cursor:"pointer"}} onClick={handleDecrement} disabled={count===0}>Decrement</button>

            <button style={{ padding: 20, margin: "20px 20px", backgroundColor: "black", color: "white", cursor:"pointer"}} onClick={handleIncrement}>Increment</button>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button style={{ padding: 10, marginTop: 10, cursor:"pointer"}} onClick={reset}>Reset</button>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
