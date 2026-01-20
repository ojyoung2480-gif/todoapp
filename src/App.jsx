import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import CategoryTabs from './components/CategoryTabs';
import FolderList from './components/FolderList';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { DEFAULT_FOLDERS } from './constants/folders';
import { isToday, isThisWeek, isFuture } from './utils/dateUtils';
import { saveTodos, loadTodos, saveFolders, loadFolders } from './utils/localStorage';

function App() {
  // 상태 관리
  const [todos, setTodos] = useState([]);
  const [folders, setFolders] = useState(DEFAULT_FOLDERS);
  const [activeCategory, setActiveCategory] = useState('today');
  const [activeFolder, setActiveFolder] = useState('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // 초기 데이터 로드
  useEffect(() => {
    const loadedTodos = loadTodos();
    const loadedFolders = loadFolders();
    
    setTodos(loadedTodos);
    if (loadedFolders) {
      setFolders(loadedFolders);
    } else {
      saveFolders(DEFAULT_FOLDERS);
    }
  }, []);

  // 할일 변경 시 자동 저장
  useEffect(() => {
    if (todos.length > 0 || loadTodos().length > 0) {
      saveTodos(todos);
    }
  }, [todos]);

  // 카테고리별 필터링
  const filterByCategory = (todo) => {
    switch (activeCategory) {
      case 'today':
        return isToday(todo.dueDate);
      case 'week':
        return isThisWeek(todo.dueDate);
      case 'later':
        return isFuture(todo.dueDate) && !isThisWeek(todo.dueDate);
      default:
        return true;
    }
  };

  // 폴더별 필터링
  const filterByFolder = (todo) => {
    if (activeFolder === 'all') return true;
    return todo.folder === activeFolder;
  };

  // 필터링된 할일 목록
  const filteredTodos = todos
    .filter(filterByCategory)
    .filter(filterByFolder)
    .sort((a, b) => {
      // 완료되지 않은 것 우선
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      // 날짜 순
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return 0;
    });

  // 오늘의 할일
  const todayTodos = todos.filter(todo => isToday(todo.dueDate));

  // 할일 추가
  const handleAddTodo = (formData) => {
    const newTodo = {
      id: Date.now().toString(),
      title: formData.title,
      memo: formData.memo,
      dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null,
      dueTime: formData.dueTime,
      folder: formData.folder,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, newTodo]);
  };

  // 할일 수정
  const handleEditTodo = (formData) => {
    setTodos(todos.map(todo => 
      todo.id === editingTodo.id
        ? {
            ...todo,
            title: formData.title,
            memo: formData.memo,
            dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null,
            dueTime: formData.dueTime,
            folder: formData.folder
          }
        : todo
    ));
    setEditingTodo(null);
  };

  // 할일 완료/미완료 토글
  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // 할일 삭제
  const handleDeleteTodo = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  // 폼 열기 (추가)
  const openAddForm = () => {
    setEditingTodo(null);
    setIsFormOpen(true);
  };

  // 폼 열기 (수정)
  const openEditForm = (todo) => {
    setEditingTodo(todo);
    setIsFormOpen(true);
  };

  // 폼 닫기
  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTodo(null);
  };

  // 폼 제출
  const handleFormSubmit = (formData) => {
    if (editingTodo) {
      handleEditTodo(formData);
    } else {
      handleAddTodo(formData);
    }
  };

  return (
    <div className="app">
      <div className="app-container">
        {/* 사이드바 */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2 className="app-title">📝 Todo Manager</h2>
          </div>
          <FolderList
            folders={folders}
            activeFolder={activeFolder}
            onFolderChange={setActiveFolder}
          />
        </aside>

        {/* 메인 콘텐츠 */}
        <main className="main-content">
          <Dashboard todayTodos={todayTodos} />
          <CategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <TodoList
            todos={filteredTodos}
            folders={folders}
            onToggle={handleToggleTodo}
            onEdit={openEditForm}
            onDelete={handleDeleteTodo}
            onAdd={openAddForm}
          />
        </main>
      </div>

      {/* 할일 추가/수정 폼 */}
      <TodoForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
        editTodo={editingTodo}
        folders={folders}
      />
    </div>
  );
}

export default App;
