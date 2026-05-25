import React from 'react'

const DisplayCard = ({ Name, Email, Age, Course, Hoteller }) => {
  return (
    <div className=''>
      <h1 className='text-2xl font-bold'>Student Details</h1>
      <div>
        Name:<span>{Name}</span>
      </div>
      <div>
        Email:<span>{Email}</span>
      </div>
      <div>
        Age:<span>{Age}</span>
      </div>
      <div>
        Course:<span>{Course}</span>
      </div>
      <div>
        Hoteller? :<span>{Hoteller}</span>
      </div>

    </div>
  )
}

export default DisplayCard