import React from 'react';
import LoginForm from '@/components/LoginForm';
import BakerySystem from '@/components/BakerySystem';
import { useAuth } from '@/context/AuthContext';
import { Navigate } from 'react-router-dom';
import Footer from '@/components/Footer';
const Index = () => {
  const { user, loading, signOut } = useAuth();

  const handleLogin = () => {
    // No-op since AuthContext handles user state
  };

  const handleLogout = async () => {
    await signOut();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-amber-600 text-xl font-bold">جاري التحميل...</div>;
  }

  if (user) {
    return <BakerySystem onLogout={handleLogout} />;
  }

  return <LoginForm onLogin={handleLogin} />;

};

export default Index;