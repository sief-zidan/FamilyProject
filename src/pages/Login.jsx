import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { LogIn, User, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/people" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('الرجاء إدخال اسم المستخدم وكلمة المرور');
      return;
    }

    if (password.length < 4) {
      setError('كلمة المرور يجب ألا تقل عن 4 أحرف');
      return;
    }

    const success = login(username, password);
    if (!success) {
      setError('فشل تسجيل الدخول');
    }
  };

  return (
    <div className="login-page">
      {/* Background Animation */}
      <div className="login-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Login Card */}
      <div className="login-container">
        <div className="login-card glass-strong">
          {/* Logo */}
          <div className="login-logo">
            <div className="logo-circle">
              <User size={48} />
            </div>
            <h1 className="login-title">نظام إدارة الأسر</h1>
            <p className="login-subtitle">مرحباً بك في نظام إدارة الأسر والتبرعات</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="error-alert">
                <span>{error}</span>
              </div>
            )}

            <Input
              label="اسم المستخدم"
              type="text"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="أدخل اسم المستخدم"
              icon={User}
              required
            />

            <Input
              label="كلمة المرور"
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="أدخل كلمة المرور"
              icon={Lock}
              required
            />

            <Button 
              type="submit" 
              variant="primary" 
              size="lg" 
              fullWidth
              icon={LogIn}
            >
              تسجيل الدخول
            </Button>
          </form>

          {/* Footer Info */}
          <div className="login-footer">
            <p>💡 نصيحة: استخدم أي اسم مستخدم وكلمة مرور للدخول</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
