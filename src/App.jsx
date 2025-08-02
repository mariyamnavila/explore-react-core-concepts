import './App.css'
import Counter from './Counter'
import Team from './team'
import Users from './Users'
import Friends from './Friends'

function App() {

  function HandleClick() {
    alert('button clicked')
  }

  const HandleClick2 = () => {
    alert('button2 clicked')
  }

  const addToFive = (num) => {
    alert(num + 5)
  }

  return (
    <>
      <h3>React core concepts 2</h3>

      <Friends></Friends>

      <Users></Users>

      <Team></Team>

      <Counter></Counter>

      <button onClick={HandleClick}>Click me</button>
      <button onClick={HandleClick2}>Click2</button>
      <button onClick={() => { alert('third') }}>Click3</button>
      <button onClick={() => addToFive(3)}>Four</button>
    </>
  )
}

export default App
