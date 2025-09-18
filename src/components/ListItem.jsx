import React, { useContext } from 'react'
import TodoContext from '../context/TodoContext'

const ListItem = ({todo}) => {

    const {dispatch} = useContext(TodoContext)

    const removeTodo = (id) => {
        dispatch({
            type: "REMOVE_TODO",
            payload: id
        })
    }

    const editTodo = (todo) => {
        dispatch({
            type: "EDIT_TODO",
            payload: todo
        })
    }

    

  return (
     <li className="list-item">
                <div>
                    <p>No: {todo.id} </p>
                    <h2>{todo.title}</h2>
                </div>
                <div>
                    <button  onClick={() => editTodo(todo)}  className="edit" >
                        edit
                    </button>
                    <button onClick={() => removeTodo(todo.id)} className="delete">
                        delete
                    </button>
                </div>
            </li>
  )
}

export default ListItem