// 기본 폴더 설정 및 파스텔 톤 색상
export const DEFAULT_FOLDERS = [
  {
    id: 'work',
    name: '업무',
    color: '#FFD6E8' // 파스텔 핑크
  },
  {
    id: 'personal',
    name: '개인',
    color: '#C9E4FF' // 파스텔 블루
  },
  {
    id: 'study',
    name: '공부',
    color: '#D4F1D4' // 파스텔 그린
  }
];

// 폴더 색상 가져오기
export const getFolderColor = (folderId, folders = DEFAULT_FOLDERS) => {
  const folder = folders.find(f => f.id === folderId);
  return folder ? folder.color : '#E8E8E8';
};

// 폴더 이름 가져오기
export const getFolderName = (folderId, folders = DEFAULT_FOLDERS) => {
  const folder = folders.find(f => f.id === folderId);
  return folder ? folder.name : '기타';
};
