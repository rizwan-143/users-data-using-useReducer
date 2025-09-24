import { useContext, useState } from "react"
import AuthContext from "../context/AuthContext"
function Register(){

    const {dispatch} = useContext(AuthContext);

    const [form , setForm] = useState({userName : "" , password : ""});


    function handleSUbmit(e){

        e.preventDefault()

        dispatch({type : "REGISTER" , payload : form})
        setForm({userName : "" , password : ""})

    }


    return (
        <>

        <form action="" onSubmit={handleSUbmit} className="border border-black p-5 flex flex-col gap-4 items-center">
            <h2 className="capitalize " >registration form</h2>
            <input className="border border-black p-1 rounded-lg"
            placeholder="username"
            value={form.userName}
            onChange={(e) => setForm({...form , userName : e.target.value})}
             type="text"
             name="" id="" />
            <input className="border border-black p-1 rounded-lg"
             placeholder="password"
            value={form.password}
            onChange={(e) => setForm({...form , password : e.target.value})}
             type="password"
             name="" id="" />
        <button type="submit" className="bg-green-300 px-5 py-1 rounded-lg " >regiter</button>
        </form>
        
        </>
    )
}

export default Register