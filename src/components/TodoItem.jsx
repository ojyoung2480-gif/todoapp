import React from 'react';
import { formatDateDisplay, getDayOfWeek } from '../utils/dateUtils';
import { getFolderColor } from '../constants/folders';

const TodoItem = ({ todo, folders, onToggle, onEdit, onDelete }) => {
  const folderColor = getFolderColor(todo.folder, folders);

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          id={`todo-${todo.id}`}
        />
        <label htmlFor={`todo-${todo.id}`}></label>
      </div>
      <div className="todo-content">
        <div className="todo-header">
          <h3 className="todo-title">{todo.title}</h3>
          <span 
            className="todo-folder-badge" 
            style={{ backgroundColor: folderColor }}
          >
            {folders.find(f => f.id === todo.folder)?.name || '기타'}
          </span>
        </div>
        {todo.memo && <p className="todo-memo">{todo.memo}</p>}
        {todo.dueDate && (
          <div className="todo-date">
            <span>📅 {formatDateDisplay(todo.dueDate)} ({getDayOfWeek(todo.dueDate)})</span>
            {todo.dueTime && <span className="todo-time">⏰ {todo.dueTime}</span>}
          </div>
        )}
      </div>
      <div className="todo-actions">
        <button 
          className="btn-icon btn-edit" 
          onClick={() => onEdit(todo)}
          title="수정"
        >
          ✏️
        </button>
        <button 
          className="btn-icon btn-delete" 
          onClick={() => onDelete(todo.id)}
          title="삭제"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
