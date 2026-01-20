import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, folders, onToggle, onEdit, onDelete, onAdd }) => {
  return (
    <div className="todo-list-container">
      <div className="todo-list-header">
        <h2>할일 목록</h2>
        <button className="btn btn-add" onClick={onAdd}>
          + 새 할일
        </button>
      </div>
      {todos.length === 0 ? (
        <div className="empty-state">
          <p>할일이 없습니다.</p>
          <p className="empty-subtitle">새 할일을 추가해보세요!</p>
        </div>
      ) : (
        <div className="todo-list">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              folders={folders}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;
