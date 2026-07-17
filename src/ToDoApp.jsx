import React, { useState, useEffect,useRef} from "react";
import { IoAddSharp } from "react-icons/io5";
import { IoAddCircleOutline } from "react-icons/io5";
import tick from "./assets/tick.svg";
import del from "./assets/del.svg";
import { FaEdit, FaLeaf } from "react-icons/fa";
function ToDoApp() {
  const [tasks, setTasks] = useState(() => {
    let data = localStorage.getItem("todos");

    return data
      ? JSON.parse(data)
      : [
          {
            id: Date.now(),
            text: "YOU GOT THIS CHAD!!",
            completed: false,
            editing: false,
          },
        ];
  });
  const [newtask, setNewtask] = useState("");
  const [marker,setMarker] = useState(false)

  useEffect(() => {
    let response = localStorage.getItem("todos");
    if (response) {
      setTasks(JSON.parse(response));
    }
  }, []);
  const editInputRef = useRef(null);
  useEffect(()=>{
    if (tasks.some(task => task.editing)){
        editInputRef.current?.focus()
    }

  },[tasks])



  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tasks));
  }, [tasks]);

  let point = 0;
  function tasktoggle(id) {
    let updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    setTasks(updatedTasks);
  }
  function removetask(id) {
    let updatedTasks = tasks.filter((task) => task.id !== id);
    console.log(updatedTasks);
    setTasks(updatedTasks);
  }
  function addtask() {
    if (!newtask.trim()) {
      return;
    } else {
      let task = {
        id: Date.now(),
        text: newtask,
        completed: false,
        editing: false,
      };
      setTasks([...tasks, task]);
      setNewtask("");
    }
  }
  function edittask(id) {
    let updatedTasks = tasks.map((task) => {
      if (task.id == id) {
        return { ...task, editing: !task.editing };
      } else {
        return task;
      }
    });
    setTasks(updatedTasks);
  }
  function markall(){
    let updatedTasks =tasks.map((task)=>{
        return{...task,editing : false,completed : true
        }
        
       

    })
    setTasks(updatedTasks);

  }
  function confirm(){
    let updatedTasks =tasks.map((task)=>{
        return{...task,editing : false,completed : true
        }
        
       

    })
    setTasks(updatedTasks);
    setMarker(false)

  }
  function cancel(){
    setMarker('false')
  }
  function updatetask(id, newtask) {
    setTasks(
      tasks.map((task) => {
        return task.id === id ? { ...task, text: newtask } : task;
      }),
    );
  }
  return (
    <div className="flex-col">
      <div className=" flex justify-between items-center">
        <input
          className="outline-0 border-0 rounded-lg m-4 p-1 bg-amber-100  w-11/12 px-5 caret-black shadow-[4px_4px_0px_#000] "
          value={newtask}
          onChange={(e) => {
            setNewtask(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key == "Enter") {
              addtask();
            }
          }}
          type="text"
          placeholder="Add a to-do item..."
        />
        <button
          onClick={addtask}
          className="flex justify-center items-center cursor-pointer mt-1 p-1"
        >
          <IoAddSharp size={30} className=" text-black " />
        </button>
      </div>
      <div className="flex justify-between">
        <button className="border-0 bg-amber-400 text-xs px-2 ml-1 rounded-4xl cursor-pointer shadow-[2px_3px_0px_#000] transition-all duration-300 hover:shadow-[0px_0px_0px_#000] font-mono"
        onClick={()=>setMarker(true)}>
          Mark All Done
        </button>
        <h4 className="font-mono">Act Now , Simplify Life.☕</h4>
      </div>
      <div className="tasks">
        <ul>
          {tasks.map((task, index) => {
            return (
              <div key={task.id}>
                
                <li className="bg-amber-200  rounded-lg my-3 p-2  flex justify-between   border-amber-800 shadow-[4px_4px_0px_#000]">
                  {" "}
                  <div>
                    <button
                    className="bg-white rounded-full size-5 border transition-all duration-200 hover:bg-green-200 shadow-[2px_2px_0px_0px_#000] transition-normal hover:shadow-[0px_0px_0px_#000]"
                    onClick={() => tasktoggle(task.id)}
                  >
                    {task.completed && (
                      <img src={tick} alt="" className="size-4 ml-1 " />
                    )}
                  </button>
                  {task.editing ? (
                    <input
                    ref={editInputRef}
                      value={task.text}
                      className="border-0  outline-none ml-10 font-mono caret-black"
                      onChange={(e) => updatetask(task.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key == "Enter") {
                          edittask(task.id);
                        }
                      }}
                    />
                  ) : (
                    <span
                    className="ml-2 p-4 font-mono"
                      style={{
                        textDecoration: task.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {task.text}
                    </span>
                  )}
                  </div>
                  <div>
                    <button onClick={() => edittask(task.id)}>
                        {!task.completed && 
                    <FaEdit className="size-5 mx-2 cursor-pointer"/>}
                  </button>
                    <button
                      onClick={() => removetask(task.id)}
                      className="bg-white rounded-full size-5 border transition-all duration-200 hover:bg-red-300 shadow-[2px_2px_0px_0px_#000]  hover:shadow-[0px_0px_0px_#000] "
                    >
                      <img src={del} alt="" className="size-3 ml-1" />
                    </button>
                  </div>
                </li>
              </div>
            );
          })}
        </ul>
      </div>
     { marker && (
        
        <div className="fixed flex justify-center items-center h-screen w-screen inset-0 bg-black/50 ">
            <div className="bg-amber-200  h-50 w-90 flex-col justify-between items-center  rounded-2xl shadow-[4px_4px_0px_#000]">
                <div className="">
                    <div>
                    <h1 className="ml-2 font-mono pt-5 text-3xl">Please Confirm!</h1>
                <p className="ml-2">Confirm to mark all complete?</p>
                </div>
                <div className="flex justify-end gap-3 m-2 pt-17">
                    <button className="p-1 cursor-pointer bg-red-400 rounded-lg transition-all duration-200 shadow-[4px_4px_0px_#000] hover:shadow-[0px_0px_0px_#000]" onClick={()=>setMarker(false)} >CANCEL</button>
                    <button className="p-1 cursor-pointer bg-green-300 rounded-lg transition-all duration-200 shadow-[4px_4px_0px_#000] hover:shadow-[0px_0px_0px_#000]" onClick={confirm} >OK</button>
                </div>
                </div>

            </div>


        </div>
     )
}
    </div>
    
  );
}
export default ToDoApp;
