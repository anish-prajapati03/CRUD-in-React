import React, { useEffect, useState } from 'react'
import { EmployeeData } from './EmployeeData'

const App = () => {

  const [data, setData] = useState([])
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [age, setAge] = useState(0)
  const [id, setId] = useState(0)
  const [isUpdate, setIsUpdate] = useState(false)
  
  useEffect(() => {
    setData(EmployeeData)
  }, [])

  const handleDelete = (id) => {
    if (id > 0) {
      if (window.confirm("Are you sure to delete")) {
        const dt = data.filter(item => item.id !== id);
        setData(dt)
      }

    }
  }
  const handleEdit = (id) => {
    const dt = data.find(item => item.id === id);
    if (dt) {
      setIsUpdate(true)
      setId(id)
      setFirstName(dt.firstName)
      setLastName(dt.lastName)
      setAge(dt.age)
    }
  }
  const handleClear = () => {
    setFirstName('')
    setLastName('')
    setAge('')
    setIsUpdate(false)

  }

  const handleUpdate = () => {
    const index = data.map(item => item.id).indexOf(id);

    const dt = [...data];
    dt[index].firstName = firstName;
    dt[index].lastName = lastName;
    dt[index].age = age;

    setData(dt)
    handleClear()
  }
  const handleSave = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !age) {
      alert("All Field are required");
      return;
    }
    if (age <= 0) {
      alert("Age must be greater than 0");
      return;
    }
    const dt = [...data]
    const newObject = {
      id: EmployeeData.length + 1,
      firstName: firstName,
      lastName: lastName,
      age: age

    }
    dt.push(newObject)
    setData(dt)
  }

  return (
    <>
      <div className="max-w-4xl mx-auto mt-10 p-5 border border-gray-300 rounded bg-white">

        <div className="flex gap-4 mb-4">

          <div className="flex-1">
            <label className="block mb-1 font-medium">FirstName</label>
            <input
              type="text"
              placeholder="Enter FirstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 rounded outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex-1">
            <label className="block mb-1 font-medium">LastName</label>
            <input
              type="text"
              placeholder="Enter LastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 rounded outline-none focus:border-blue-500"
            />
          </div>

          <div className="w-32">
            <label className="block mb-1 font-medium">Age</label>
            <input
              type="text"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 rounded outline-none focus:border-blue-500"
            />
          </div>

        </div>

        <div className="flex justify-end gap-2">

          {
            !isUpdate ? <button className="border bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600" onClick={(e) => handleSave(e)}>
              Save
            </button> : <button className="border bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600" onClick={() => handleUpdate()}>
              Update
            </button>}

          <button className="border bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600" onClick={() => handleClear()}>
            Clear
          </button>
        </div>

      </div>


      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <table className="border border-gray-300 bg-white w-3/4 text-center">

          <thead className="bg-gray-200 font-semibold">
            <tr>
              <th className="border border-gray-300 px-4 py-2">S.No</th>
              <th className="border border-gray-300 px-4 py-2">Id</th>
              <th className="border border-gray-300 px-4 py-2">First Name</th>
              <th className="border border-gray-300 px-4 py-2">Last Name</th>
              <th className="border border-gray-300 px-4 py-2">Age</th>
              <th className="border border-gray-300 px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="border border-gray-300 px-4 py-2">{index + 1}</td>
                <td className="border border-gray-300 px-4 py-2">{item.id}</td>
                <td className="border border-gray-300 px-4 py-2">{item.firstName}</td>
                <td className="border border-gray-300 px-4 py-2">{item.lastName}</td>
                <td className="border border-gray-300 px-4 py-2">{item.age}</td>
                <td className="flex gap-2 border border-gray-300 px-4 py-2">
                  <button className='border bg-blue-500 text-white hover:bg-blue-600 p-0.5' onClick={() => handleEdit(item.id)}>Edit</button>
                  <button className='border bg-red-500 text-white hover:bg-red-600 p-0.5 ' onClick={() => handleDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div></>

  )
}

export default App
