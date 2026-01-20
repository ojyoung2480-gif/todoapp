import React from 'react';
import { getTodayDisplay } from '../utils/dateUtils';

const Dashboard = ({ todayTodos }) => {
  const completedCount = todayTodos.filter(todo => todo.completed).length;
  const totalCount = todayTodos.length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">오늘의 일정</h1>
        <p className="dashboard-date">{getTodayDisplay()}</p>
      </div>
      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-number">{totalCount}</span>
          <span className="stat-label">전체 할일</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{completedCount}</span>
          <span className="stat-label">완료</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{totalCount - completedCount}</span>
          <span className="stat-label">남은 할일</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
