import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo, editTodo } from '../redux/Todo/todoSlice'

const CreateTodo = ({ editTodoData, setEditTodoData }) => {

    const [input, setInput] = useState('')
    const dispatch = useDispatch()

    useEffect(() => {
        if (editTodoData) {
            setInput(editTodoData.text)
        }
    }, [editTodoData])

    const AddTodoHandler = (e) => {
        e.preventDefault()
        if (editTodoData) {
            dispatch(editTodo({ id: editTodoData.id, newText: input }))
            setEditTodoData(null)
        } else {
            dispatch(addTodo(input))
        }
        setInput('')
    }

  return (
    <div>
      <form onSubmit={AddTodoHandler} className='flex gap-4 justify-center p-7'>
        <input className='h-9 w-2/4 bg-gray-600 text-white rounded-md p-2'
        placeholder="Enter a Todo... " 
        value={input} 
        onChange={(e) => setInput(e.target.value)}
        /> 
        <br></br>
        <button className='h-9 bg-black text-white px-2 rounded-full' type='submit'>
            {editTodoData ? 'Edit Todo' : 'Add Todo'}   
        </button>
      </form>
    </div>
  )
}

export default CreateTodo; 
