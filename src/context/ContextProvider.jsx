import { useEffect, useReducer } from 'react';
import AuthContext from './AuthContext'

function ContextProvider({ children }) {

   const initialState = {
  registersUsers: localStorage.getItem("registeredUsers")
    ? JSON.parse(localStorage.getItem("registeredUsers"))
    : [],
  currentUser: localStorage.getItem("currentUser")
    ? JSON.parse(localStorage.getItem("currentUser"))
    : null,
};


    function authReducer(state, action) {
        switch (action.type) {
            case "REGISTER":
                const updatedUsers = [...state.registersUsers, action.payload];
                localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers))
                return { ...state, registersUsers: updatedUsers }

            case "LOGIN":
                localStorage.setItem('currentUser', JSON.stringify(action.payload))
                return { ...state, currentUser: action.payload }

            case "LOGOUT":
                localStorage.removeItem("currentUser")
                return { ...state, currentUser: null }

            default:
                return state

        }
    }

    const [state, dispatch] = useReducer(authReducer, initialState);

    useEffect(() => {
        localStorage.setItem("registeredUsers", JSON.stringify(state.registersUsers));
    }, [state.registersUsers]);


    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    )
}

export default ContextProvider