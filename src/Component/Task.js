import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addTaskRequest,addTaskSuccess } from "../Redux/Action";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import "./Task.css";

const TaskForm = () => {
  const dispatch = useDispatch();
  const { loading, error, tasks } = useSelector((state) => state);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [Search,setSearch]=useState();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const  onSubmit = (data) => {
    dispatch(addTaskRequest(data));
    reset();
    setIsModalOpen(false);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const newTasks = Array.from(tasks);
    const [reorderedItem] = newTasks.splice(result.source.index, 1);
    newTasks.splice(result.destination.index, 0, reorderedItem);

    dispatch({ type: "SET_TASKS", payload: newTasks });
  };

    useEffect(() => {
    if (!tasks || tasks.length === 0) {

        console.log(tasks, "actionTasks");

      const tempTasks = [
        {
          id: 1,
          title: "Fix login bug",
          type: "bug",
          status: "inProgress",
          severity: "medium",
          subtasks: "1/2",
          dueDate: "15/02/2024",
          priority: "high",
          assignee: "User 1",
        },
        {
          id: 2,
          title: "Add dark mode",
          type: "feature",
          status: "todo",
          severity: "",
          subtasks: "3 acceptance criteria",
          dueDate: "",
          priority: "medium",
          assignee: "User 2",
        },
      ];

    dispatch(addTaskSuccess(tempTasks));
      
    }
  }, [dispatch, tasks]);




  const Handleclear=()=>{

    setSearch("")
  }
  return (
    <div className="task-container">
      <div className="dashboard-header">
        <h2 className="task-title">Task Management Dashboard</h2>
        <button
          type="button"
          className="create-task-btn"
          onClick={() => setIsModalOpen(true)}
        >
          + Create Task
        </button>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          value={Search}
          onChange={(e)=>{setSearch(e.target.value)}}
          placeholder="Search tasks..."
          className="search-input"
        />
        <select className="filter-select">
          <option>All Projects</option>
        </select>
        <select className="filter-select">
          <option>All Assignees</option>
        </select>
        <select className="filter-select">
          <option>All Statuses</option>
        </select>
        <select className="filter-select">
          <option>All Types</option>
        </select>
        <button className="clear-filter-btn" onClick={Handleclear}>Clear Filters</button>
      </div>

      <div className="tasks-section">
        <h3>Tasks ({tasks ? tasks.length : 0})</h3>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="tasks">
            {(provided) => (
              <div
                className="task-list"
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                {tasks &&
                  tasks.map((task, index) => (
                    <Draggable
                      key={task.id}
                      // draggableId={task.id.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`task-card`}
                        >
                          <div className="task-header">
                            {task.type === "bug" ? (
                              <span className="task-type bug">Bug</span>
                            ) : (
                              <span className="task-type feature">Feature</span>
                            )}
                            <span className="task-status">
                              {task.status === "inProgress"
                                ? "In Progress"
                                : "To Do"}
                            </span>
                            <div className="task-actions">
                              <span className="edit-icon">✏️</span>
                              <span className="delete-icon">🗑️</span>
                            </div>
                          </div>
                          <h4>{task.title}</h4>
                          <p>
                            {task.title === "Fix login bug"
                              ? "Users cannot login with special characters in password"
                              : "Implement dark theme toggle"}
                          </p>
                          {task.severity && (
                            <p className={`severity ${task.severity}`}>
                              Severity: {task.severity.charAt(0).toUpperCase() + task.severity.slice(1)}
                            </p>
                          )}
                          {task.subtasks && <p>Subtasks: {task.subtasks}</p>}
                          {task.assignee && (
                            <p>Assigned to: {task.assignee}</p>
                          )}
                          {task.dueDate && (
                            <p className="due-date">Due: {task.dueDate}</p>
                          )}
                          {task.priority && (
                            <p className={`priority ${task.priority}`}>
                              Priority: {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                            </p>
                          )}
                        </div>
                      )}
                    </Draggable>
                  ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Create New Task</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="task-form">
              <div className="form-row">
                <div>
                  <label>Title *</label>
                  <input
                    type="text"
                    placeholder="Enter task title"
                    {...register("title", { required: "Title is required" })}
                    className={errors.title ? "error" : ""}
                  />
                  {errors.title && (
                    <p className="error-text">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label>Type</label>
                  <select {...register("type")}>
                    <option value="bug">Bug</option>
                    <option value="feature">Feature</option>
                  </select>
                </div>

                <div>
                  <label>Status</label>
                  <select {...register("status")}>
                    <option value="todo">To Do</option>
                    <option value="inProgress">In Progress</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div>
                  <label>Description</label>
                  <textarea
                    placeholder="Enter description"
                    {...register("description")}
                  />
                </div>
              </div>

              <div className="form-row">
                <div>
                  <label>Severity</label>
                  <select {...register("severity")}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label>Subtasks</label>
                  <input
                    type="text"
                    placeholder="e.g., 0/1"
                    {...register("subtasks")}
                  />
                </div>

                <div>
                  <label>Due Date</label>
                  <input type="date" {...register("dueDate")} />
                </div>
              </div>

              <div className="form-row">
                <div>
                  <label>Priority</label>
                  <select {...register("priority")}>
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label>Assignee</label>
                  <select {...register("assignee")}>
                    <option value="unassigned">Unassigned</option>
                    <option value="user1">User 1</option>
                    <option value="user2">User 2</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Add Task"}
                </button>
              </div>

              {error && <p className="error-text center">❌ {error}</p>}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskForm;