import React, { useState } from 'react'

const Todo = () => {
    const [tasks, setTask] = useState(["Eat Breakfast", "Take Shower", "Walk the Dog"]);
    const [newtask, setNewtask] = useState("");

    function handleInputChange(event) {
        setNewtask(event.target.value);


    }

    function addTask() {

        if (newtask.trim() !== "") {

            setTask(t => [...t, newtask]);
            setNewtask("");
        }


    }

    function deletTask(index) {
        const updatedTask = tasks.filter((_, i) => i !== index);
        setTask(updatedTask);
    }

    function movetaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]];
            setTask(updatedTasks);

        }
    }

    function moveTaskdown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]];
            setTask(updatedTasks);

        }
    }


    return (
        <>
            <div className="todoList">
                <h1>To-Do-List</h1>
                <div>
                    <input type='text' placeholder='Enter a task....'
                        value={newtask}
                        onChange={handleInputChange}
                    />
                    <button className="addbtn" onClick={addTask}>Add </button>
                </div>

                <ol>

                    {tasks.map((task, index) =>
                        <li key={index}>

                            <span className="task">{task}</span>
                            <button className="deletbtn"
                                onClick={() => deletTask(index)}
                            >
                                Delete
                            </button>

                            <button className="movebtn"
                                onClick={() => movetaskUp(index)}
                            >
                                UP
                            </button>

                            <button className="movebtn"
                                onClick={() => moveTaskdown(index)}
                            >
                                Down
                            </button>
                        </li>

                    )}
                </ol>
            </div>

        </>

    )
}

export default Todo