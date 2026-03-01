import React, { useState } from 'react'
import { FaTrashAlt, FaEdit } from "react-icons/fa";
import "./Todo.css";

const Content = () => {
  const [user, setuser] = useState([
    { id: 1, label: "Html&Css", checked: true },
    { id: 2, label: "JavaScript", checked: true },
    { id: 3, label: "ReactJs", checked: false }
  ])

  const [inputval, setinputval] = useState("")
  const [isedit, setisedit] = useState(false)
  const [editId, seteditId] = useState(null)

  function updatecheckbox(id) {
    const updateval = user.map((u) =>
      u.id === id ? { ...u, checked: !u.checked } : u
    )
    setuser(updateval)
  }

  function handleAdd() {
    if (!inputval.trim()) return

    // Save edited item
    if (isedit) {
      setuser(user.map(u =>
        u.id === editId ? { ...u, label: inputval } : u
      ))
      setisedit(false)
      seteditId(null)
      setinputval("")
      return
    }

    // Add new item
    setuser([
      ...user,
      {
        id: user.length ? user[user.length - 1].id + 1 : 1,
        label: inputval,
        checked: false
      }
    ])
    setinputval("")
  }

  function handleDelete(id) {
    setuser(user.filter(u => u.id !== id))
  }

  function upedit(item) {
    setisedit(true)
    seteditId(item.id)
    setinputval(item.label)
  }

  return (
    <main>

      
      <div>
        <input
          type="text"
          value={inputval}
          onChange={(e) => setinputval(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={handleAdd}>
          {isedit ? "Save" : "Add"}
        </button>
      </div>

      <ul>
        {user.map((item) => (
          <li key={item.id}>
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => updatecheckbox(item.id)}
            />

            <label
              style={{
                textDecoration: item.checked ? "line-through" : "none"
              }}
            >
              {item.label}
            </label>

            <FaTrashAlt
              role="button"
              tabIndex={0}
              className="delbut"
              onClick={() => handleDelete(item.id)}
            />

            <FaEdit
              role="button"
              tabIndex={0}
              onClick={() => upedit(item)}
            />
          </li>
        ))}
      </ul>
    </main>
  )
}

export default Content