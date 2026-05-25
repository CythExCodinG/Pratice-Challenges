import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AccountForm from './Pages/AccountForm'
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/form' element={<AccountForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App