import React from 'react'
import Title from './Title'

function UserCard({ name, email, age }) {
    return (
        <div>
            <Title name={name} />
            <div className='text-2xl text-amber-700 px-3' >{email}</div>
            <div className='text-2xl text-purple-700 px-3' >{age}</div>
        </div>
    )
}

export default UserCard
