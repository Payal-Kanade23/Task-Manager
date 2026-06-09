import { useEffect, useState } from "react";
import API from "./api";
import { useNavigate } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function Dashboard() {
  const navigate = useNavigate();
    const [msg, setMsg] = useState("");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchDashboard();
    fetchTasks();
  }, []);

  const fetchDashboard = async () => {
    const res = await API.get("/auth/dashboard");
    setMsg(res.data.msg);
  };

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const createTask = async () => {
    if (!title.trim()) return;

    const res = await API.post("/tasks", { title });
    setTasks((prev) => [...prev, res.data]);
    setTitle("");
  };

  const deleteTask = async (id) => {
    setTasks((prev) => prev.filter((t) => t._id !== id));
    await API.delete(`/tasks/${id}`);
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const taskId = result.draggableId;
    const newStatus = result.destination.droppableId;

    setTasks((prev) =>
      prev.map((t) =>
        t._id === taskId ? { ...t, status: newStatus } : t
      )
    );

    await API.put(`/tasks/${taskId}`, { status: newStatus });
  };
    const handleLogout = async  () => {
        localStorage.removeItem("token");
 
      await API.post("auth/logout");
      setMsg("");
      navigate("/login");
       
  };


  const columns = [
    { id: "current", title: "Current", color: "red" },
    { id: "processing", title: "Processing", color: "yellow" },
    { id: "completed", title: "Completed", color: "green" }
  ];

  return (
    
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
    
         <h1 className="text-2xl font-bold  text-red">{msg}</h1>

    <p className="text-gray-600 text-sm ">
          Your daily tasks status is below , check out unfinish task!!
 
    </p>
  </div>
      
          <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
        >
          Logout
        </button>

      </div>

      

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {columns.map((col) => (
            <Droppable droppableId={col.id} key={col.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`bg-white rounded-2xl p-4 flex flex-col min-h-[300px]
                    ${col.id === "current" ? "shadow-[0_0_12px_rgba(239,68,68,0.35)] border-b-4 border-red-500" : ""}
                    ${col.id === "processing" ? "shadow-[0_0_12px_rgba(234,179,8,0.35)] border-b-4 border-yellow-500" : ""}
                    ${col.id === "completed" ? "shadow-[0_0_12px_rgba(34,197,94,0.35)] border-b-4 border-green-500" : ""}
                  `}
                >

                  {/* Column Title */}
                  <h2 className="text-lg font-semibold mb-4">
                    {col.title}
                  </h2>

                  {/* Input only in current */}
                  {col.id === "current" && (
                    <div className="flex  gap-2 mb-4">
                      <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && createTask()
                        }
                        placeholder="New task..."
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                     
                    </div>
                  )}

                  {/* Tasks */}
                  <div className="flex flex-col gap-3">
                    {tasks
                      .filter((t) => t.status === col.id)
                      .map((task, index) => (
                        <Draggable
                          key={task._id}
                          draggableId={task._id}
                          index={index}
                        >
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-gray-50 border rounded-xl p-3 flex justify-between items-center hover:bg-gray-50 transition
                              `}
                            >
                              <span className="text-sm">
                                {task.title}
                              </span>

                              <button
                                onClick={() => deleteTask(task._id)}
                                className="text-red-500 hover:text-red-700 text-sm"
                              >
                                ✕
                              </button>
                            </div>
                          )}
                        </Draggable>
                      ))}

                    {provided.placeholder}
                  </div>

                </div>
              )}
            </Droppable>
          ))}

        </div>
      </DragDropContext>
    </div>
  );
}