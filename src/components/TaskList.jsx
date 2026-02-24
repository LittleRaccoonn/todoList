import TaskItem from "./TaskItem";

export default function TaskList(props) {
  if (props.tasks.length === 0) {
    return <div className="empty">No tasks </div>;
  }

  return (
    <ul className="list">
      {props.tasks.map((task) => (
        <TaskItem key={task.id} {...props} task={task} />
      ))}
    </ul>
  );
}