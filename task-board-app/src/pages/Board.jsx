import { useContext, useState } from "react";
import { BoardContext } from "../context/BoardContext";
import { DragDropContext } from "@hello-pangea/dnd";
import Column from "../components/Column";
import ActivityLog from "../components/ActivityLog";
import Navbar from "../components/Navbar";

function Board() {
  const { board, moveTask, resetBoard } = useContext(BoardContext);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    moveTask(
      result.source.droppableId,
      result.destination.droppableId,
      result.source.index,
      result.destination.index
    );
  };

  return (
    <>
      <Navbar />
      <button onClick={resetBoard}>Reset Board</button>

      <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
      />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div style={{ display: "flex", gap: "20px" }}>
          {["todo", "doing", "done"].map(col => (
            <Column
              key={col}
              id={col}
              title={col.toUpperCase()}
              tasks={board[col]}
              search={search}
              filter={filter}
            />
          ))}
        </div>
      </DragDropContext>

      <ActivityLog logs={board.activity} />
    </>
  );
}

export default Board;
