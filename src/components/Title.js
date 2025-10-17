import React, { useContext } from 'react'
import { CountContext } from '../context/CountContext'

// function Title(props) {
//     return <h1 style={{color:"blue"}}>{props.name}</h1>
// }
function Title({name}) {
const {count} = useContext(CountContext)

    return (
        <div>
            <h1 className='text-2xl text-blue-700 px-3'>{name} = {count}</h1>
        </div>
    )
}

export default Title
