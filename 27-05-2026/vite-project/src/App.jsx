import { useState  } from "react"

export default function App() {

  const [name, setName] = useState("")
  const [email,setEmail] = useState("")

 return (
  <>
    <input 
    type="text"
      value={name}
      placeholder="Digite seu Nome"
       onChange={(e) => setName(e.target.value)}
       />

    <input 
    type="email"
      value={email}
      placeholder= "Digite seu Email"
      onChange={(e) => setEmail(e.target.email)}
  />

  <p>{name}</p>
  <p>{email}</p>
  </>
 )
}