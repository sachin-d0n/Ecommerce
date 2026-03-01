import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Login = () => {
 let {user}= useParams()
let Navigate= useNavigate()
 function handlebut(){
 Navigate('/')
 }
  return (
    <div>Login-{user}
    <button onClick={handlebut}>Move To Home</button>
    </div>
  )
}

export default Login