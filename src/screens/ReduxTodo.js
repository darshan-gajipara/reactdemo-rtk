import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../redux/Todo/todoSlice'
import CreateTodo from '../components/createTodo';

const ReduxTodo = () => {
  const todos = useSelector(state => state.todo.todos);
  console.log("todos =>", todos)
  const dispatch = useDispatch();
  const [editTodoData, setEditTodoData] = useState(null)

  const handleEdit = (todo) => {
    setEditTodoData(todo)
}

  return (
    <div>
      <CreateTodo editTodoData={editTodoData} setEditTodoData={setEditTodoData} />
      <h4 className="text-3xl text-center text-red-500 m-3">My Todos</h4>
      <ul>
      {todos.map((todo) => (
        <li key={todo.id} className='flex gap-5 p-2 text-2xl justify-center' >
          * {todo.text}
          <button className='h-8 bg-orange-500 text-white rounded-md text-base px-3' onClick={() => handleEdit(todo)}>Edit</button>
          <button className='h-8 bg-red-500 text-white rounded-md text-base px-3' onClick={() => dispatch(removeTodo(todo.id))}>Delete</button>
        </li>
      ))}
      </ul>
    </div>
  )
}

export default ReduxTodo
