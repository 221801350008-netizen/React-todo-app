function Task({ task, index, deleteTask }) {
  return (
    <li>
      {task} 
      <button onClick={() => deleteTask(index)}>❌</button>
    </li>
  );
}
export default Task;
