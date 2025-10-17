import React from 'react'
import UserCard from '../components/UserCard'
import data from '../utils/data'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, multiply, incrementByAmount } from '../redux/counter/counterSlice'

const UserList = () => {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  return (
    <>
    
        <h2 className='text-2xl p-3'>Counter state value: {count}</h2>
        <button className='h-8 bg-blue-700 text-white rounded-full text-base px-5 mx-2' onClick={() => dispatch(increment())}>+</button>
        <button className='h-8 bg-blue-700 text-white rounded-full text-base px-5 mx-2' onClick={() => dispatch(incrementByAmount(3))}>add by 3</button>
        <button className='h-8 bg-blue-700 text-white rounded-full text-base px-5 mx-2' onClick={() => dispatch(decrement())}>-</button>
        <button className='h-8 bg-blue-700 text-white rounded-full text-base px-5 mx-2' onClick={() => dispatch(multiply())}>*</button>
      <div className='m-5'>
        {data.map(({ name, email, age }) => (
          <UserCard name={name} email={email} age={age} />
        )
        )}
      </div>
      <div>
        <nav>
          <ul className='flex gap-4 m-5'>
            <li className='h-8 bg-lime-700 text-white rounded-full text-base px-5 m-2'>
              <Link to={`contacts/1`}>aaa</Link>
            </li>
            <li className='h-8 bg-lime-700 text-white rounded-full text-base px-5 m-2'>
              <Link to={`contacts/2`}>bbb</Link>
            </li>
          </ul>
          <h3 className='text-2xl m-5'>with use of navlink</h3>
          <ul className='flex gap-4 m-5' >
            <li  className='h-8 bg-black text-white rounded-full text-base px-5 m-2'>
              <NavLink className={(e) => { return e.isActive ? " text-red-600" : "" }} to={`contacts/1`}>aaa</NavLink>
            </li>
            <li className='h-8 bg-black text-white rounded-full text-base px-5 m-2'>
              <NavLink className={(e) => { return e.isActive ? " text-red-600" : "" }} to={`contacts/2`}>bbb</NavLink>
            </li>
          </ul>
        </nav>
      </div>
      <div id="detail">
        <Outlet />
      </div>
    </>
  )
}

export default UserList

