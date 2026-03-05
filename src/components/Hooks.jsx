import React from 'react'
import { useState } from 'react'

export default function Hooks() {
    //const [state, setState] = useState(anyvalue)
    //state-> variable , setState-> function which we use to change the value of the state

    const [name,setName] = useState("MERN")
    const [bg,setBg] = useState(false)
    const [users, setUsers] = useState({
        name:'jonny',
        age: 23,
        email:'jonny@gmail.com'
    })

  return (
    <div style={{backgroundColor: bg? 'black':'white',
        color: bg? 'white':'black',
    
    }}>
        <p>{name}</p>
        <button onClick={() => setName("MongoDB")}>Change Text</button>
        <button onClick={() => setBg(!bg)}>Change Background</button>
        <p>{users.name}</p>
        <p>{users.age}</p>
        <p>{users.email}</p>
    </div>
  )
}
