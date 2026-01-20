// 로컬 스토리지 관리 유틸리티

const TODOS_KEY = 'todo-manager-todos';
const FOLDERS_KEY = 'todo-manager-folders';

// 할일 목록 저장
export const saveTodos = (todos) => {
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    return true;
  } catch (error) {
    console.error('할일 저장 실패:', error);
    return false;
  }
};

// 할일 목록 불러오기
export const loadTodos = () => {
  try {
    const todos = localStorage.getItem(TODOS_KEY);
    return todos ? JSON.parse(todos) : [];
  } catch (error) {
    console.error('할일 불러오기 실패:', error);
    return [];
  }
};

// 폴더 목록 저장
export const saveFolders = (folders) => {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    return true;
  } catch (error) {
    console.error('폴더 저장 실패:', error);
    return false;
  }
};

// 폴더 목록 불러오기
export const loadFolders = () => {
  try {
    const folders = localStorage.getItem(FOLDERS_KEY);
    return folders ? JSON.parse(folders) : null;
  } catch (error) {
    console.error('폴더 불러오기 실패:', error);
    return null;
  }
};

// 모든 데이터 삭제
export const clearAllData = () => {
  try {
    localStorage.removeItem(TODOS_KEY);
    localStorage.removeItem(FOLDERS_KEY);
    return true;
  } catch (error) {
    console.error('데이터 삭제 실패:', error);
    return false;
  }
};
