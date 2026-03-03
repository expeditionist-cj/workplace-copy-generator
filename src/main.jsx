import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import WorkplaceCopyGenerator from './App';
import './index.css';
console.log('导入的组件：', WorkplaceCopyGenerator); // 调试行3

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider locale={zhCN}>
      <WorkplaceCopyGenerator />
    </ConfigProvider>
  </React.StrictMode>,
);