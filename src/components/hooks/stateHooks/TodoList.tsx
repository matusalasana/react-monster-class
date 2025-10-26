
import { useRef, useState } from "react"


function TodoList() {


    // using state variable to track changes
    const [tasks, setTasks] = useState<string[]>([])

    // accessing the input
    const taskRef = useRef<HTMLTextAreaElement | null>(null)

    //handling the click
    const handleAddTask = () => {
        if (!taskRef.current) return null
        setTasks([...tasks,taskRef.current.value])
        taskRef.current.value=""
    }


  return (
    <div>

        <textarea ref={taskRef} name="task" id="task" placeholder="enter text here" />
        <button onClick={handleAddTask}>Add Task</button>

        {tasks.map((task) => (
            <div>
                {task}
            </div>
        ))}

    </div>
  )
}

export default TodoList