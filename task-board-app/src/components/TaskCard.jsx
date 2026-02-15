import { Draggable } from "@hello-pangea/dnd";
import { useContext } from "react";
import { BoardContext } from "../context/BoardContext";

function TaskCard({ task, index, column }) {
  const { deleteTask } = useContext(BoardContext);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{ border: "1px solid black", margin: 5, padding: 5 }}
        >
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <p>Priority: {task.priority}</p>
          <p>Due: {task.dueDate}</p>
          <button onClick={() => deleteTask(column, task.id)}>Delete</button>
        </div>
      )}
    </Draggable>
  );
}

export default TaskCard;
