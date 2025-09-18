import Form from "./components/Form"
import Navbar from "./components/Navbar"
import ListGroup from "./components/ListGroup"

import { TodoProvider } from "./context/TodoContext"


const App = () => {

  

  return (

    <TodoProvider>
      <Navbar />

      <div className="container">
        <Form />
        <ListGroup  />
      </div>

    </TodoProvider>
  )
}

export default App