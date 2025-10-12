// components/ProtectedRoute.tsx
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // S'assurer qu'on est côté client
    if (typeof window === 'undefined') return;

    const checkAuth = () => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (!token || !userData) {
          router.push('/login');
          return;
        }

        const user = JSON.parse(userData);
        
        if (!allowedRoles.includes(user.role)) {
          if (user.role === 'user') {
            router.push('/citoyen/dashboard');
          } else if (user.role === 'admin') {
            router.push('/admin/dashboard');
          } else if (user.role === 'superadmin') {
            router.push('/super-admin/dashboard');
          }
          return;
        }

        setIsAuthorized(true);
      } catch (error) {
        console.error('Erreur de vérification d\'authentification:', error);
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [allowedRoles, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-[#00a86b] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600">Vérification des autorisations...</p>
        </div>
      </div>
    );
  }

  return isAuthorized ? <>{children}</> : null;
}