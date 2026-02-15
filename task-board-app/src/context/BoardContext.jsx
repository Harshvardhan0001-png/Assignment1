import { createContext, useState, useEffect } from "react";
import { v4 as uuid } from "uuid";

export const BoardContext = createContext();

const defaultBoard = {
  todo: [],
  doing: [],
  done: [],
  activity: []
};

export const BoardProvider = ({ children }) => {
  const [board, setBoard] = useState(defaultBoard);

  useEffect(() => {
    const stored = localStorage.getItem("boardData");
    if (stored) {
      try {
        setBoard(JSON.parse(stored));
      } catch {
        setBoard(defaultBoard);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("boardData", JSON.stringify(board));
  }, [board]);

  const addActivity = (text) => {
    setBoard(prev => ({
      ...prev,
      activity: [
        { id: uuid(), text, time: new Date() },
        ...prev.activity
      ].slice(0, 10)
    }));
  };

  const createTask = (column, task) => {
    const newTask = {
      ...task,
      id: uuid(),
      createdAt: new Date()
    };

    setBoard(prev => ({
      ...prev,
      [column]: [...prev[column], newTask]
    }));

    addActivity(`Task created: ${task.title}`);
  };

  const deleteTask = (column, id) => {
    setBoard(prev => ({
      ...prev,
      [column]: prev[column].filter(t => t.id !== id)
    }));

    addActivity("Task deleted");
  };

  const moveTask = (source, destination, sourceIndex, destIndex) => {
    const sourceCol = [...board[source]];
    const [moved] = sourceCol.splice(sourceIndex, 1);
    const destCol = [...board[destination]];
    destCol.splice(destIndex, 0, moved);

    setBoard(prev => ({
      ...prev,
      [source]: sourceCol,
      [destination]: destCol
    }));

    addActivity(`Task moved to ${destination}`);
  };

  const resetBoard = () => {
    if (window.confirm("Are you sure?")) {
      setBoard(defaultBoard);
    }
  };

  return (
    <BoardContext.Provider
      value={{ board, createTask, deleteTask, moveTask, resetBoard }}
    >
      {children}
    </BoardContext.Provider>
  );
};
