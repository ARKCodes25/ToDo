import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'

import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(false)

  useEffect(() => {
    let todoString = JSON.parse(localStorage.getItem("todos"))
    if (todoString) {
      setTodos(todos)
    }
  }, [])


  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  const toggleFinished = () => {
    setShowFinished(!showFinished)
  }


  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()
  }
  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }
  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id == id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }
  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl bg-blue-300 text-blue-900 p-3 min-h-[80vh] w-3/4 shadow-lg">
        <div className='addTodo'>
          <h2 className='text-lg font-bold'>Add a ToDo</h2>
          <input onChange={handleChange} value={todo} className="border rounded-xl w-full bg-white p-2 m-1" type="text" />
          <button onClick={handleAdd} disabled={todo.length < 3} className="border rounded-xl bg-blue-500 text-white font-semibold p-2 px-4 m-1 hover:bg-blue-600 transition-colors">Add</button>
          <input
            type="checkbox"
            checked={showFinished}
            onChange={toggleFinished}
          /> Show Finished

          <h2 className='text-lg font-bold'>Your ToDos</h2>
          <div className="todos">
            {todos.length === 0 && <div className='m-2'>No ToDos to display </div>}
            {todos.map(item => {
              return (showFinished || !item.isCompleted) && (<div key={item.id} className="todo flex justify-between items-center my-2">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
                <div className="buttons">
                  <button onClick={(e) => { handleEdit(e, item.id) }} className="border rounded-xl bg-blue-500 text-white font-semibold p-2 px-4 m-1 hover:bg-blue-600 transition-colors">Edit</button>
                  <button onClick={(e) => { handleDelete(e, item.id) }} className="border rounded-xl bg-blue-500 text-white font-semibold p-2 px-4 m-1 hover:bg-blue-600 transition-colors">Delete</button>
                </div>
              </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
export default App
