import React from 'react';

const FolderList = ({ folders, activeFolder, onFolderChange }) => {
  return (
    <div className="folder-list">
      <h3 className="folder-title">폴더</h3>
      <div className="folder-items">
        <button
          className={`folder-item ${activeFolder === 'all' ? 'active' : ''}`}
          onClick={() => onFolderChange('all')}
        >
          <span className="folder-icon" style={{ backgroundColor: '#E8E8E8' }}>📋</span>
          <span className="folder-name">전체</span>
        </button>
        {folders.map(folder => (
          <button
            key={folder.id}
            className={`folder-item ${activeFolder === folder.id ? 'active' : ''}`}
            onClick={() => onFolderChange(folder.id)}
            style={{ '--folder-color': folder.color }}
          >
            <span className="folder-icon" style={{ backgroundColor: folder.color }}>📁</span>
            <span className="folder-name">{folder.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FolderList;
