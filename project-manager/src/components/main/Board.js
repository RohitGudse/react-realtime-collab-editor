import Column from "./Column";
import { DndContext } from "@dnd-kit/core";

export default function Board({tasks,setTasks,addLog}){

  const handleDragEnd = e=>{
    const {active,over}=e;
    if(!over) return;

    setTasks(prev =>
      prev.map(t =>
        t.id===active.id ? {...t,status:over.id} : t
      )
    );
    addLog(`Task moved to ${over.id}`);
  };

  return(
    <DndContext onDragEnd={handleDragEnd}>
      <div style={{display:"flex",gap:20,padding:20}}>
        {["todo","progress","done"].map(status=>(
          <Column key={status} status={status} tasks={tasks}/>
        ))}
      </div>
    </DndContext>
  );
}
