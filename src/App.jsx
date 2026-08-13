import React, { useEffect, useState } from 'react'
import './App.css'
import ShowAll from './components/ShowAll'
import EmployeeForm from './components/EmployeeForm'

const App = () => {
  let [count, setCount] = useState(0)
  let [add, setAdd] = useState(0)
  let [update, setUpdate] = useState(null)
  let [change , setChange] = useState(0)

  const handleAdd = (e) => {
    setAdd(add + e)
    setUpdate(null)
  }

  const acceptUpdate = (e) => {
    setUpdate(e)
  }


  const a = 200;
    return (
      <div>
      <center>
        <h1>
<<<<<<< HEAD
<h1>Welcome to Employee Management System</h1>
=======
<h1>Welcome to Employee Management Application</h1>
>>>>>>> feature
        <EmployeeForm added={handleAdd} updateThisEmp={update} />
        <ShowAll empAdded={add} updateEmp={acceptUpdate} />
      </center>
    </div>
  )
}
export default App

