import { useOptimistic, useState } from "react";

// useOptimistic(): it takes state, and callback , take all the old data and add it with new data
import React from 'react'

const TodoList = () => {
    const [todos, setTodos]=useState([]);

    const [optimisticTodos, setOptimisticTodo]= useOptimistic(
      todos, (oldTodos,newTodo)=>[...oldTodos,{text:newTodo,pending:true}]
    )
    const handleAddTodo=async(formData)=>{
        const newTodo=formData.get("todo");
        setOptimisticTodo(newTodo)
        await new Promise((resolve)=> setTimeout(resolve,  1000));
    setTodos((currentTodos)=>[
        ...currentTodos,
        {text:newTodo,pending:false},
    ])
}
  return (
    <div>
        <form action={handleAddTodo}>
            <input type="text" name="todo" placeholder="Enter todo..."/>
            <button type="submit">Add todo</button>
            <ul>
               {/* {todos.map((todo, index) => (
            <li key={index}>
              {todo.text}
              {todo.pending && <span>(Adding...)</span>}
            </li>
          ))}
           */}
                {optimisticTodos .map((todo, index) => (
            <li key={index}>
              {todo.text}
              {todo.pending && <span>(Adding...)</span>}
            </li>
          ))}
         </ul>
      </form>
    </div>
  );
};


export default TodoList

{/* useOptimistic() is a React hook (React 18.2+ / React 19+) used for optimistic UI updates.
👉 It lets you instantly update the UI before the server responds.
 👉 If the server succeeds → UI stays as is.
 👉 If the server fails → you can roll back or show an error.
📌 NOT a replacement for useState()
useState() manages local component state.


useOptimistic() manages temporary optimistic state during async actions.


You still use useState() normally.
 useOptimistic() is only for optimistic updates.
Example scenarios:
✔ Updating a list immediately when adding a new item
(while server is still processing)
✔ Updating like count instantly
(no delay waiting for backend)
✔ Updating a message list in chat apps
(show message instantly before server stores it)
✔ Updating UI in slow networks

(feels like WhatsApp / Twitter / Instagram behavior)
const [optimisticState, addOptimisticState] = useOptimistic(
  actualState,
  updateFn
);
optimisticState → what the UI shows
addOptimisticState(value) → temporarily update UI before server resolves
actualState → final state after async success
updateFn(prevState, newValue) → tells React how to modify optimistic state
 Instant Adding Todo
Imagine adding a todo normally:
User presses "Add"
You wait 1–2 seconds for server
UI updates → feels slow ❌
With useOptimistic() → instant update ✔ */}
