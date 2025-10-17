import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function Register() {

  const [email, setEmail] = useState()
  const [password, setPassword] = useState()
  const [age, setAge] = useState(13)
  const value = useSelector((state) => state.value)


  function handleRegister(event) {
    event.preventDefault();
    console.log('test')
  }
  function increaseAge(event) {
    event.preventDefault();
    setAge(age + 1)
  }
  useEffect(() => {
    console.log("age : ", age)
  }, [age])

  // let age = 19;
  // let email = "test@gmail.com"

  return (
    // <form>
    //     {age > 18 && email === 'test@gmail.com' ? (<div>
    //   <input type='email' placeholder='enter email'></input>
    //   <button onClick={handleRegister}>submit</button>
    //   </div>) : <h1>Not available</h1>}
    // </form>

    <form className='m-5'>
      <div>
        <h1 className='text-2xl text-green-600'>state value: {value}</h1>
        <h3 className='text-2xl text-red-700 px-5 m-2'>{age}</h3>
        <button className='h-8 bg-red-700 text-white rounded-full text-base px-5 m-2' onClick={increaseAge}>increase age</button>
        <br></br>
        <input
          type='email'
          placeholder='enter email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='h-9 w-1/4 bg-gray-600 text-white rounded-md p-2 mx-5 mt-3'
        ></input><br></br>
        <input
          type='password'
          placeholder='enter password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className='h-9 w-1/4 bg-gray-600 text-white rounded-md p-2 mx-5 mt-3'
        ></input><br></br>
        <button className='h-8 bg-lime-700 text-white rounded-full text-base px-5 m-2 ml-40' onClick={handleRegister}>submit</button>
      </div>
    </form>
  )
}

export default Register;