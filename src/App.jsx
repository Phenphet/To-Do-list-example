import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import dayjs from "dayjs";

import MyModal from "./components/myModal";

function App() {
  const today = new Date().toISOString().split("T")[0];
  const [isOpen, setIsOpen] = useState(false);
  const [todo, setTodo] = useState({
    id: "",
    title: "",
    description: "",
    check: false,
    date: "",
  });
  const [validation, setValidation] = useState({
    title: false,
    description: false,
    date: false,
  });

  const loadDataTodo = () => {
    try {
      const stored = localStorage.getItem("todos");
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Failed to parse todos from localStorage:", error);
      return [];
    }
  };

  const [todos, setTodos] = useState(() => loadDataTodo());

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const togleCheck = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, check: !todo.check } : todo
      )
    );
  };

  const handleRemove = (id) => {
    try {
      Swal.fire({
        title: "Are you sure?",
        text: "Do you want delete item.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        reverseButtons: true,
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: "SuccessFully",
            text: "delete item successfully",
            icon: "success",
            timer: 2000,
          });
          setTodos(todos.filter((todo) => todo.id !== id));
        }
      });
    } catch (e) {
      Swal.fire({
        title: "Error",
        text: e.message,
        icon: "error",
      });
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    clearFrom();
  };

  const handleSave = () => {
    try {
      if (todo.id === undefined) {
        const newTodo = {
          id: Date.now(),
          title: todo.title,
          description: todo.description,
          date: todo.date,
          check: false,
        };
        const validate = validations(newTodo);
        if (!validate) {
          return;
        }
        setTodos([...todos, newTodo]);
        Swal.fire({
          title: "Success",
          text: "save item successfully!",
          timer: 2000,
          icon: "success",
        });
        setIsOpen(false)
      } else {
        Swal.fire({
          title: "Success",
          text: "edit item successfully!",
          timer: 2000,
          icon: "success",
        });
        setTodos(
          todos.map((item) =>
            item.id === todo.id ? { ...item, ...todo } : item
          )
        );
        clearFrom();
        setIsOpen(false)
      }
      clearFrom();
    } catch (e) {
      Swal.fire({
        title: "Error",
        text: e.message,
        icon: "error",
      });
    }
  };

  const handleEdit = (id) => {
    if (id) {
      const data = todos.find((item) => item.id === id);
      setTodo({
        id: data.id,
        title: data.title,
        description: data.description,
        date: dayjs(data.dueDate).format("YYYY-MM-DD"),
      });
      setIsOpen(true);
    }
  };

  const clearFrom = () => {
    setTodo({
      title: "",
      description: "",
      date: "",
    });

    setValidation({
      title: false,
      description: false,
      date: false
    })
  };

  const validations = (data) => {
    const newValidation = {
      title: !data.title || data.title.trim() === "",
      description: !data.description || data.description.trim() === "",
      date: !data.date || data.date.trim() === "",
    };

    setValidation(newValidation);
    return !Object.values(newValidation).includes(true);
  };

  return (
    <>
      <div className="h-screen w-screen flex justify-center items-center bg-linear-to-t from-amber-400 to-amber-700">
        <div className="w-[600px] h-[550px] px-5  bg-white/50 backdrop-blur-2xl rounded-2xl shadow-lg">
          <div className="pt-4">
            <h1 className="text-3xl font-bold ">To-Do List</h1>
          </div>
          <div className="pt-3 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">My tasks</h2>
              <p>you have tasks {todos.length} left</p>
            </div>
            <div>
              <button
                className=" px-7 py-5 rounded-2xl cursor-pointer bg-amber-100 hover:bg-amber-50 hover:border-amber-500 hover:text-amber-400 transition-all shadow-xl hover:scale-110"
                onClick={() => handleOpen()}
              >
                Add Tasks
              </button>
            </div>
          </div>
          <div className="mt-3 h-96 overflow-y-auto space-y-4 scroll-smooth pr-2 rounded-md">
            {todos.map((item, index) => (
              <div
                className="rounded-md p-4 shadow-lg bg-amber-100"
                key={index}
              >
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    className="mt-1 cursor-pointer"
                    checked={item.check}
                    onChange={() => togleCheck(item.id)}
                  />
                  <h3
                    className={`font-semibold text-gray-800 ${
                      item.check ? "line-through" : ""
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-600 mt-2">{item.description}</p>

                <p className="text-red-500 text-sm font-semibold mt-3">
                  Due : {dayjs(item.dueDate).format("DD/MM/YYYY")}
                </p>

                <div className="flex justify-end gap-2 mt-3">
                  <button
                    className="text-green-600 hover:text-green-800 cursor-pointer hover:scale-120 transition-all"
                    onClick={() => handleEdit(item.id)}
                  >
                    ✏️
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800 cursor-pointer hover:scale-120 transition-all"
                    onClick={() => handleRemove(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MyModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <button
          className="absolute right-5 top-3  px-1 py-2 rounded-full hover:scale-120 transition-all cursor-pointer"
          onClick={() => setIsOpen(false)}
        >
          ❌
        </button>

        <div className="text-center w-sm mt-2">
          <h1 className="text-start text-2xl font-bold">
            {todo.id === undefined ? "Add Task" : "Edit Task"}
          </h1>
          <div className="grid mt-5">
            <label className="grid-cols-12 text-start" htmlFor="title">
              Title
            </label>
            {validation.title && (
              <p className="text-red-500 text-start">please enter title</p>
            )}
            <input
              className={`grid-cols-12 rounded-xl px-3 py-2 border focus:outline-none focus:ring-0  ${
                validation.title
                  ? "border-red-500 text-red-500 focus:border-red-500"
                  : "border-black text-black"
              }`}
              id="title"
              type="text"
              placeholder="Placeholder"
              value={todo.title}
              onChange={(e) => {
                setTodo({ ...todo, title: e.target.value }),
                  setValidation({ ...validation, title: false });
              }}
            />
          </div>
          <div className="grid mt-3">
            <label className="grid-cols-12 text-start" htmlFor="description">
              Description
            </label>
            {validation.description && (
              <p className="text-red-500 text-start">
                please enter description
              </p>
            )}
            <textarea
              className={`grid-cols-12 rounded-2xl px-3 py-3 border focus:outline-none focus:ring-0 ${
                validation.description
                  ? "border-red-500 text-red-500 focus:border-red-500"
                  : "border-black text-black"
              }`}
              rows={6}
              id="description"
              placeholder="type here"
              value={todo.description}
              onChange={(e) => {
                setTodo({ ...todo, description: e.target.value }),
                  setValidation({ ...validation, description: false });
              }}
            ></textarea>
          </div>
          <div className="grid mt-3">
            <label className="grid-cols-12 text-start" htmlFor="dua">
              Dua
            </label>
            {validation.date && (
              <p className="text-red-500 text-start">please enter date</p>
            )}
            <input
              className={`grid-cols-12 rounded-xl px-3 py-2 border focus:outline-none focus:ring-0 ${
                validation.date
                  ? "border-red-500 text-red-500 focus:border-red-500"
                  : "border-black text-black"
              } `}
              id="dua"
              type="date"
              min={today}
              value={todo.date ? dayjs(todo.date).format("YYYY-MM-DD") : ""}
              onChange={(e) => (
                setTodo({ ...todo, date: e.target.value }),
                setValidation({ ...validation, date: false })
              )}
            />
          </div>
          <div className="grid mt-5">
            <button
              className="grid-cols-12 px-2 py-2 rounded-2xl bg-amber-300 shadow-lg font-bold text-amber-50 hover:scale-105 transition-all cursor-pointer" 
              onClick={() => handleSave()}
            >
              Save
            </button>
          </div>
        </div>
      </MyModal>
    </>
  );
}

export default App;