import './App.css'
import { useState, useEffect } from 'react'
import Swal from "sweetalert2";
import dayjs from 'dayjs';

import MyModal from './components/myModal'

function App() {
   const today = new Date().toISOString().split("T")[0];
   const [isOpen, setIsOpen] = useState(false)
   const [tasks, setTasks] = useState([
    {
      id:1,
      title: "Task 1",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      dueDate: "10/20/2025",
      check: true
    },
    {
      id:2,
      title: "Task 2",
      description: "Nulla quam velit, vulputate eu pharetra nec, ....",
      dueDate: "10/22/2025",
      check: false
    },
    {
      id:3,
      title: "Task 3",
      description: "Nulla quam velit, vulputate eu pharetra nec, ....",
      dueDate: "10/22/2025",
      check: false
    }
  ])

  const [todo, setTodo] = useState({
    title: "",
    description: "",
    date: ""
  })
  const [todos, setTodos] = useState({})


  const togleCheck = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? {...task, check: !task.check}:task
    ))
  }


  const handleRemove = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want delete item.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: 'No',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "SuccessFully",
          text: "delete item successfully",
          icon: "success"
        })
        console.log(id)
      }
    });
  }

  const handleAdd = () => {
    setIsOpen(true)
    clearFrom()
  }

  const handleSave = () => {
    console.log(todo)
    clearFrom()
  }

  const handleEdit = (id) => {
    if (id){
      const data = tasks.find((item) => item.id === id)
      console.log(data)

      setTodo({
        title: data.title,
        description: data.description,
        date: dayjs(data.dueDate).format('YYYY-MM-DD')
      })
      setIsOpen(true)
    }
  }

  const clearFrom = () => {
    setTodo({
    title: '',
    description: '',
    date: ''
   })
  }

  return (
    <>
      <div className='container w-full h-screen flex justify-center items-center'>
        <div className='border w-[600px] h-[500px] px-5'>
          <div className='pt-4'>
            <h1 className='text-3xl font-bold'>To-Do List</h1>
          </div>
          <div className='pt-3 flex justify-between items-center'>
            <div>
               <h2 className='text-2xl font-bold'>My tasks</h2>
               <p>you have tasks {tasks.length} left</p>
            </div>
            <div>
              <button className='border px-7 py-5 rounded-2xl cursor-pointer bg-amber-100 hover:bg-amber-50 hover:border-amber-500 hover:text-amber-400 transition' onClick={() => handleAdd()} >Add Tasks</button>
            </div>
          </div>
          <div className='mt-3 h-86 overflow-y-auto space-y-4 pr-2 '>
            {tasks.map((item ,index) => (
              <div className="border rounded-md p-4 shadow-sm bg-white" key={index}>
                <div className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1 cursor-pointer" checked={item.check} onChange={() => togleCheck(item.id)}/>
                  <h3 className={`font-semibold text-gray-800 ${item.check ? 'line-through' : ''}`}>{item.title}</h3>
                </div>

                <p className="text-sm text-gray-600 mt-2">
                  {item.description}
                </p>

                <p className="text-red-500 text-sm font-semibold mt-3">
                  Due : {dayjs(item.dueDate).format('DD/MM/YYYY')}
                </p>

                <div className="flex justify-end gap-4 mt-3">
                  <button className="text-green-600 hover:text-green-800 cursor-pointer" onClick={() => handleEdit(item.id)}>
                    ✏️
                  </button>
                  <button className="text-red-600 hover:text-red-800 cursor-pointer" onClick={() => handleRemove(item.id)}>
                    🗑️  
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MyModal isOpen={isOpen} onClose={() => setIsOpen(false)}> 
        
        <button className='absolute right-5 top-3 border px-1 py-2 rounded-full' onClick={() => setIsOpen(false)}>close</button>
        
        <div className='text-center w-sm mt-2'>
          <div className='grid'>
            <label className='grid-cols-12 text-start' htmlFor="title">Title</label>
            <input className='grid-cols-12 border rounded-xl px-3 py-2'id='title' type="text" placeholder='Placeholder' value={todo.title} onChange={(e) => setTodo({...todo, title: e.target.value})} />
          </div>
          <div className='grid mt-3'>
            <label className='grid-cols-12 text-start' htmlFor="description">Description</label>
            <textarea className='grid-cols-12 border rounded-2xl px-3 py-3' rows={6} id="description"  placeholder='type here' value={todo.description} onChange={(e) => setTodo({...todo, description: e.target.value})}></textarea>
          </div>
          <div className='grid mt-3'>
            <label className='grid-cols-12 text-start' htmlFor="dua">Dua</label>
            <input className='grid-cols-12 border rounded-xl px-3 py-2 ' id='dua' type="date" min={today} value={todo.date ? dayjs(todo.date).format('YYYY-MM-DD'): ''} onChange={(e) => setTodo({...todo, date: e.target.value })} />
          </div>
          <div className='grid mt-5'>
            <button className='grid-cols-12 px-2 py-2 border rounded-2xl' onClick={() => handleSave()}>Save</button>
          </div>
        </div>  
      </MyModal>
    </>
  )
}

export default App
