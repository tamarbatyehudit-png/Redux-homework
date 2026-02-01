import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, removeTodo } from './todoSlice';

function TodoList() {
  const [task, setTask] = useState('');
  const todos = useSelector((state: any) => state.todos.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (task.trim()) {
      dispatch(addTodo(task));
      setTask('');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '10px' }}>
      <h3>Todo List</h3>
      <input 
        value={task} 
        onChange={(e) => setTask(e.target.value)} 
        placeholder="New task..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((item: any) => (
          <li key={item.id}>
            {item.text} 
            <button onClick={() => dispatch(removeTodo(item.id))} style={{ marginLeft: '10px' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;