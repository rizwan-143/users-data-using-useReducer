import Login from "./components/Login"
import Register from "./components/Register"
import  ContextProvider  from "./context/ContextProvider"

function App(){
  return (
    <>

    <ContextProvider>
      <Register/>
      <Login/>
    </ContextProvider>
    
    </>
  )
}

export default App