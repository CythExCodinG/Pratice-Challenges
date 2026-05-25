import React from 'react'
import Form from '../Components/Form'
import DisplayCard from '../Components/DisplayCard'
const AccountForm = () => {
  return (
    <div className='w-screen bg-cyan-100 flex flex-col items-center justify-around p-5'>
      <div className='mt-10 sm:w-auto lg:w-1/3'>
        <Form />
      </div>
    </div>
  )
}

export default AccountForm