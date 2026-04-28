import {useState, } from "react";

function ToDoApplication() {
  const [task , setTask] = useState("");
  const addTask = () =>{
    if(task==="") return;
    setTasks([...tasks,task]);
    setTask("");

  }
  return (
    <div>
      <label>Name:</label><br/>
      <input value={task} onChange={(e) => setTask(e.target.value)}/>
      <button onClick = {addTask}>Add</button>
      
    </div>
  );
}

export default ToDoApplication;

