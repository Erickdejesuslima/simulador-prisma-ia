import React from 'react';
import './Toast.css';

const Toast = ({ message, show }) => (
  <div className={`prisma-toast ${show ? 'show' : ''}`}>
    <span>✅</span>
    <span>{message}</span>
  </div>
);

export default Toast;