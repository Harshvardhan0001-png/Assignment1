import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";

function Column({ id, title, tasks, search, filter }) {
  const filtered = tasks
    .filter(t => t.title.toLowerCase().includes(search))
    .filter(t => filter ? t.priority === filter : true)
    .sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });

  return (
    <Droppable droppableId={id}>
      {(provided) => (
        <div ref={provided.innerRef} {...provided.droppableProps}>
          <h3>{title}</h3>
          <TaskForm column={id} />
          {filtered.map((task, index) => (
            <TaskCard key={task.id} task={task} index={index} column={id} />
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}

export default Column;
