import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <div>
      <div className='flex gap-8 p-6 bg-zinc-900 decoration-none'>
            <div>
              <NavLink className={(e) => {return e.isActive ? "text-2xl text-red-600" : "text-2xl text-purple-500"}} to={`/todo`}>Todo</NavLink>
            </div>
            <div>
              <NavLink className={(e) => {return e.isActive ? "text-2xl text-red-600" : "text-2xl text-purple-500"}} to={`/about`}>about</NavLink>
            </div>
            <div>
              <NavLink className={(e) => {return e.isActive ? "text-2xl text-red-600" : "text-2xl text-purple-500"}} to={`/contacts`}>contacts</NavLink>
            </div>
            <div>
              <NavLink className={(e) => {return e.isActive ? "text-2xl text-red-600" : "text-2xl text-purple-500"}} to={`/register`}>register</NavLink>
            </div>
            <div>
              <NavLink className={(e) => {return e.isActive ? "text-2xl text-red-600" : "text-2xl text-purple-500"}} to={`/userlist`}>userlist</NavLink>
            </div>
            <div>
              <NavLink className={(e) => {return e.isActive ? "text-2xl text-red-600" : "text-2xl text-purple-500"}} to={`/new-todo`}>Redux-Todo</NavLink>
            </div>
          </div>
    </div>
  )
}

export default Header;
