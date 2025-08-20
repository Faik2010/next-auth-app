'use client';

import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { AUTH0_LOGOUT_URL } from '@/lib/config';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import UserInfo from '@/components/ui/UserInfo';
import { useAuth } from '@/hooks/useAuth';

const handleSignOut = async () => {
  await signOut({ redirect: false });
  window.location.href = AUTH0_LOGOUT_URL;
};

const StatCard = ({ title, value, icon, color = 'blue' }: { 
  title: string; 
  value: string | number; 
  icon: React.ReactNode;
  color?: 'blue' | 'green' | 'purple' | 'orange';
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700'
  };

  return (
    <div className={`p-6 rounded-xl border ${colorClasses[color]} transition-all duration-300 hover:shadow-lg hover:scale-105`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-80">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="text-3xl opacity-80">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { session, isLoading } = useAuth({ requireAuth: true });

  if (isLoading) {
    return <LoadingSpinner className="min-h-screen" />;
  }

  if (!session) {
    return null;
  }

  const stats = [
    {
      title: 'Total Logins',
      value: '1,234',
      icon: '👥',
      color: 'blue' as const
    },
    {
      title: 'Active Sessions',
      value: '567',
      icon: '🟢',
      color: 'green' as const
    },
    {
      title: 'Last Login',
      value: '2 min ago',
      icon: '⏰',
      color: 'purple' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">D</span>
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Dashboard
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <UserInfo user={session.user} variant="compact" showRole={false} />
              <button
                onClick={handleSignOut}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {session.user.name?.split(' ')[0]}! 👋
          </h2>
          <p className="text-gray-600">Here&apos;s what&apos;s happening with your account today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Main Content Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Information Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">Account Information</h3>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <UserInfo user={session.user} />
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
                <div className="space-y-4">
                  {session.user.role === 'admin' && (
                    <Link
                      href="/admin"
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                          <span className="text-lg">⚙️</span>
                        </div>
                        <span className="font-medium">Admin Panel</span>
                      </div>
                      <span className="text-white/80 group-hover:text-white transition-colors">→</span>
                    </Link>
                  )}
                  
                  <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 group">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 text-lg">📊</span>
                      </div>
                      <span className="font-medium text-gray-700">View Analytics</span>
                    </div>
                    <span className="text-gray-400 group-hover:text-gray-600 transition-colors">→</span>
                  </button>

                  <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 group">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <span className="text-green-600 text-lg">🔧</span>
                      </div>
                      <span className="font-medium text-gray-700">Settings</span>
                    </div>
                    <span className="text-gray-400 group-hover:text-gray-600 transition-colors">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 