import React from 'react'

export default function Desturcturing() {
    //const obj = { key:'',key2:'' }
     const User={
        name:'Jonny',
        age:21,
        place:'Puttur'
    }
    const {name,age,place} = User;
    
  return (
    <div>
        <p>{name}</p>
        <p>{age}</p>
        <p>{place}</p>
    </div>
  )
}
