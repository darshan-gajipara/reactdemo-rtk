import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const expensiveCalculation = (num) => {
  console.log("Calculating...");
  for (let i = 0; i < 1000000000; i++) {
    num += 1;
  }
  return num;
}

function Todo() {

  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);
  const calculation = useMemo(() => expensiveCalculation(count), [count]);

  const increment = () => {
    setCount((c) => c + 1)
  }

  const addTodo = () => {
    setTodos((t) => [...t, "New Todo"])
  }

  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/register');
  };

  return (
    <div>
      <div>
        <h2 className="text-3xl text-red-500 m-3" >My Todos</h2>
        {todos.map((todo, index) => {
          return <p className='px-3 text-2xl' key={index}>{todo}</p>
        })}
        <button onClick={addTodo} className='h-9 bg-amber-600 text-black px-2 rounded-full m-3' >Add Todo</button>
      </div>
      <hr />
      <div>
        <div className='flex p-5'>
        <p className='text-2xl'>Count : {count} </p>
        <button className='h-8 bg-orange-500 text-white rounded-full text-base px-3 m-3' onClick={increment}>+</button>
        </div>
        <h2 className='text-2xl'>Expensive Calculation  =  {calculation}</h2>
        
      </div>
      <button className='h-8 bg-green-500 text-black rounded-full text-base px-3 m-3'><Link to="/userlist">go to userList</Link></button>
      <button className='h-8 bg-cyan-500 text-white rounded-full text-base px-3 m-3' onClick={handleClick}>go to register</button>

    </div>
  )
}

export default Todo;
