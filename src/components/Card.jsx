import React from 'react';
import './Card.css';

const Card = ({ children, title, subtitle, className = '', onClick, hover = true }) => {
  return (
    <div 
      className={`card-component ${hover ? 'card-hover' : ''} ${className}`}
      onClick={onClick}
    >
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="card-content">
        {children}
      </div>
    </div>
  );
};

export default Card;
