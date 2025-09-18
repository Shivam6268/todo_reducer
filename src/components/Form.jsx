import { useContext, useEffect, useState } from "react"
import TodoContext from "../context/TodoContext"


const Form = () => {

    const [title, setTitle] = useState("")

    const { dispatch, edit } = useContext(TodoContext)

    const handleForm = e => {
        e.preventDefault()

        
            !edit.isEdit ? dispatch({
                type: "ADD_TODO",
                payload: { id: crypto.randomUUID(), title }
            }) : dispatch({
                type: "UPDATE_TODO",
                payload: {id: edit.todo.id, title}
            })

        

        


        setTitle("")
    }

    useEffect(() => {
        setTitle(edit.todo.title)
    }, [edit])

    return (
        <form onSubmit={handleForm} >
            <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" required placeholder="Enter your input" />
            <button >Add</button>
        </form>

    )
}

export default Form