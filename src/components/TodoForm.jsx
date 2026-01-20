import React, { useState, useEffect } from 'react';
import { formatDate } from '../utils/dateUtils';

const TodoForm = ({ isOpen, onClose, onSubmit, editTodo, folders }) => {
  const [formData, setFormData] = useState({
    title: '',
    memo: '',
    dueDate: '',
    dueTime: '',
    folder: 'work'
  });

  useEffect(() => {
    if (editTodo) {
      setFormData({
        title: editTodo.title,
        memo: editTodo.memo || '',
        dueDate: editTodo.dueDate ? formatDate(editTodo.dueDate) : '',
        dueTime: editTodo.dueTime || '',
        folder: editTodo.folder
      });
    } else {
      setFormData({
        title: '',
        memo: '',
        dueDate: '',
        dueTime: '',
        folder: 'work'
      });
    }
  }, [editTodo, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editTodo ? '할일 수정' : '새 할일 추가'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="todo-form">
          <div className="form-group">
            <label htmlFor="title">제목 *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="할일을 입력하세요"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="memo">메모</label>
            <textarea
              id="memo"
              name="memo"
              value={formData.memo}
              onChange={handleChange}
              placeholder="메모를 입력하세요"
              rows="3"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dueDate">날짜</label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="dueTime">시간</label>
              <input
                type="time"
                id="dueTime"
                name="dueTime"
                value={formData.dueTime}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="folder">폴더</label>
            <select
              id="folder"
              name="folder"
              value={formData.folder}
              onChange={handleChange}
            >
              {folders.map(folder => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-cancel" onClick={onClose}>
              취소
            </button>
            <button type="submit" className="btn btn-submit">
              {editTodo ? '수정' : '추가'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoForm;
