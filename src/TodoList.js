import React from "react";

const TodoList = ({ todos }) => {
  return (
    <div style={styles.container}>
      <p style={styles.count}>
        Total: <strong>{todos ? todos.length : 0}</strong> todos
      </p>
      <ul style={styles.list}>
        {todos &&
          todos.slice(0, 20).map((todo) => (
            <li key={todo.id} style={styles.item}>
              <span
                style={{
                  ...styles.status,
                  background: todo.completed ? "#eafaf1" : "#ffeaea",
                  color: todo.completed ? "#2ecc71" : "#e74c3c",
                }}
              >
                {todo.completed ? "✅" : "⏳"}
              </span>
              <span
                style={{
                  ...styles.title,
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "#aaa" : "#333",
                }}
              >
                {todo.title}
              </span>
              <span style={styles.id}>#{todo.id}</span>
            </li>
          ))}
      </ul>
    </div>
  );
};

const styles = {
  container: { width: "100%" },
  count: {
    color: "#666",
    fontSize: "14px",
    marginBottom: "12px",
    padding: "8px 12px",
    background: "#f8f9fa",
    borderRadius: "6px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    background: "#f9f9f9",
    borderRadius: "8px",
    borderLeft: "3px solid #3498db",
  },
  status: {
    fontSize: "12px",
    padding: "2px 6px",
    borderRadius: "4px",
    flexShrink: 0,
  },
  title: {
    flex: 1,
    fontSize: "14px",
  },
  id: {
    color: "#bbb",
    fontSize: "12px",
    flexShrink: 0,
  },
};

export default TodoList;
