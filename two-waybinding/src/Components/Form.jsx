import React, { useState } from 'react'
import DisplayCard from './DisplayCard'

const Form = () => {
  const [name, setName] = useState(null)
  const [email, setEmail] = useState(null)
  const [age, setAge] = useState(null)
  const [course, setCourse] = useState(null)
  const [hosteller, setHosteller] = useState(null)
  return (
    <div>
      <div className='flex flex-col rounded-sm border px-10 py-5 w-full'>
        <form>
          <h1 className='sm:text-3xl lg:text-4xl text-center w-full  font-bold'>Student Registration Form</h1>

          <label htmlFor="name">Name</label>
          <input onChange={(e) => {
            setName(e.target.value)
            console.log(name)
          }} name='name' className='name mb-2 border p-2 w-full  rounded-sm' type="text" placeholder='Enter your name' />

          <label htmlFor="Email">Email</label>
          <input name='email' className='email mb-2 border p-2 w-full rounded-sm' type="text" placeholder='Enter your Email' onChange={(e) => {
            setEmail(e.target.value)
            console.log(name)
          }} />

          <label htmlFor="Age">Age</label>
          <input name='age' className='age mb-2 border p-2 w-full rounded-sm' type="number" placeholder='Enter your Age' onChange={(e) => {
            setAge(e.target.value)
            console.log(name)
          }} />

          <div className='border rounded-sm flex justify-start items-center gap-2 p-2 mt-2'>
            <label htmlFor="cars">Choose a Course:</label>
            <select className='course px-2 py-1 rounded-md bg-emerald-400' value="MCA" name="course" id="cars" onChange={(e) => {
              setCourse(e.target.value)
            }}>
              <option value="MCA">MCA</option>
              <option value="BCA">BCA</option>
              <option value="MBA">MBA</option>
              <option value="Btech">Btech</option>
            </select>
          </div>
          <div className='rounded-sm mt-2 border p-2 gap-2 flex'>
            <label htmlFor="radiobtn">Are you a hosteller?</label>
            <input onChange={(e) => {
              setHosteller(e.target.value)
            }} name='hosteller' type="radio" value="Yes" />Yes
            <input onChange={(e) => {
              setHosteller(e.target.value)
            }} name='hosteller' type="radio" value="No" />No
          </div>

          <div className='w-full flex justify-around mt-4'>
            <button className='bg-slate-700 w-1/4 border rounded-xl px-2 py-1 text-slate-100 font-semibold' type='submit' onClick={(e) => {
              e.preventDefault()
            }}>Submit</button>
            <button className='w-1/4 bg-red-500 border px-2 text-slate-100 font-semibold py-1 rounded-xl' type='reset'>Reset</button>
          </div>
        </form>
      </div>
      <div>
        <DisplayCard
          Name={name}
          Email={email}
          Age={age}
          Course={course}
          Hoteller={hosteller}
        />
      </div>
    </div>
  )
}

export default Form