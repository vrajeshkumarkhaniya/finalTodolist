import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodo] = useState([]);
  const [btn, setBtn] = useState(true);
  const [darkMode, setDarkMode] = useState(false); // 🌙 Dark mode state

  const animateClick = (e) => {
    e.target.classList.add("clicked");
    setTimeout(() => {
      e.target.classList.remove("clicked");
    }, 200);
  };

  const handleAdd = () => {
    if (input.trim() !== "") {
      setTodo([...todos, input]);
      setInput("");
    } else {
      alert("Please enter a value");
    }
  };

  const handleRemove = (i) => {
    const item = document.getElementById(`todo-${i}`);
    if (item) {
      item.classList.add("fade-out");
      setTimeout(() => {
        setTodo(todos.filter((_, index) => index !== i));
      }, 300);
    }
  };

  const handleEdit = (i) => {
    setInput(todos[i]);
    setBtn(i);
  };

  const handleSave = (i) => {
    const updatedTodos = [...todos];
    updatedTodos[i] = input;
    setTodo(updatedTodos);
    setInput("");
    setBtn(true);
  };

  const handleClear = () => {
    setTodo([]);
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="todo-container glass">
        <div className="header">
          <h1 className="title">📝 To-Do List</h1>
          <button
            className="toggle-mode"
            onClick={(e) => {
              animateClick(e);
              setDarkMode(!darkMode);
            }}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={(e) => {
              animateClick(e);
              handleAdd();
            }}
            className="primary"
          >
            Add
          </button>
        </div>

        {todos.length > 0 && (
          <button
            className="clear-btn"
            onClick={(e) => {
              animateClick(e);
              handleClear();
            }}
          >
            Clear All
          </button>
        )}

        <ul className="todo-list">
          {todos.map((item, i) => (
            <li key={i} id={`todo-${i}`} className="todo-item fade-in">
              <span>{item}</span>
              <div className="buttons">
                {btn !== i ? (
                  <button
                    className="edit"
                    onClick={(e) => {
                      animateClick(e);
                      handleEdit(i);
                    }}
                  >
                    ✏️
                  </button>
                ) : (
                  <button
                    className="update"
                    onClick={(e) => {
                      animateClick(e);
                      handleSave(i);
                    }}
                  >
                    ✅
                  </button>
                )}
                <button
                  className="remove"
                  onClick={(e) => {
                    animateClick(e);
                    handleRemove(i);
                  }}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
