import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { signInWithEmail } from '@/hooks/auth'; 
import { useAuth } from '@/context/AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // If user is authenticated, redirect to the root route (Index)
  if (!loading && user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال البريد الإلكتروني وكلمة المرور",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    const { data, error } = await signInWithEmail(email, password);

    if (error) {
      toast({
        title: "خطأ في تسجيل الدخول",
        description: error,
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    if (data) {
      toast({
        title: "أهلاً وسهلاً",
        description: "تم تسجيل الدخول بنجاح",
      });
      navigate('/'); // Redirect to Index, which will render BakerySystem
    }

    setIsLoading(false);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">جاري التحميل...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50 p-4">
      <Card className="w-full max-w-md animate-fade-in shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center animate-bounce-gentle">
            <span className="text-2xl">🔥</span>
          </div>
          <CardTitle className="text-2xl font-bold text-amber-800">نظام إدارة الفرن</CardTitle>
          <CardDescription className="text-amber-600">
            مرحباً بك في نظام إدارة الفرن الذكي
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-amber-700 font-medium">
                البريد الإلكتروني
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل البريد الإلكتروني"
                className="bg-white/70 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-amber-700 font-medium">
                كلمة المرور
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                className="bg-white/70 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium py-2 transition-all duration-200 transform hover:scale-105"
              disabled={isLoading}
            >
              {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </Button>
          </form>
          {/* <div className="mt-6 text-center text-sm text-amber-600 bg-amber-50 rounded-lg p-3">
            <p className="font-medium">للتجربة:</p>
            <p>البريد الإلكتروني: admin@example.com</p>
            <p>كلمة المرور: admin123</p>
          </div> */}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginForm;