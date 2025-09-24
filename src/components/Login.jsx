import { useContext, useState } from "react"
import AuthContext from "../context/AuthContext"
function Login(){

    const {state , dispatch} = useContext(AuthContext)

    const [form , setForm] = useState({userName : '' , userPassword : ''})

    function handleSubmit(e){
        e.preventDefault()

        const foundUSer = state.registersUsers.find((u) => u.userName === form.userName && u.password === form.userPassword)
        if(foundUSer){
            dispatch({type : "LOGIN" , payload : form})
        }else{
            alert('invalid credentials')
        }
    }

    return (
        <>
        

        <form action="" className="border border-black p-5 mt-5 flex flex-col items-center gap-5" onSubmit={handleSubmit}>
            <h2>login form</h2>
            <input placeholder="user name"
            className="border border-black rounded-lg p-1 "
            value={form.userName}
            onChange={(e) => setForm({...form , userName : e.target.value})}
            type="text" name="" id="" />
            <input placeholder="user password"
            className="border border-black rounded-lg p-1 "
            value={form.userPassword}
            onChange={(e) => setForm({...form , userPassword : e.target.value})}
            type="password" name="" id="" />
            <button className="bg-green-500 px-5 py-1 rounded-lg">login</button>
        </form>

        </>
    )
}

export default Login