'use client';

import { signOut } from 'next-auth/react';
import Link from 'next/link';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import UserInfo from '@/components/ui/UserInfo';
import { useAuth } from '@/hooks/useAuth';

const handleSignOut = () => {
  signOut({ callbackUrl: '/' });
};

const StatCard = ({ title, value, icon, color = 'blue', trend = '+12%' }: { 
  title: string; 
  value: string | number; 
  icon: React.ReactNode;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
  trend?: string;
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
    red: 'bg-red-50 border-red-200 text-red-700'
  };

  const trendColor = trend?.startsWith('+') ? 'text-green-600' : 'text-red-600';

  return (
    <div className={`p-6 rounded-xl border ${colorClasses[color]} transition-all duration-300 hover:shadow-lg hover:scale-105`}>
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl opacity-80">
          {icon}
        </div>
        <div className={`text-sm font-medium ${trendColor}`}>
          {trend}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium opacity-80 mb-1">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
};

const ActivityCard = ({ title, description, time, status = 'active' }: {
  title: string;
  description: string;
  time: string;
  status?: 'active' | 'warning' | 'error';
}) => {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800'
  };

  return (
    <div className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
      <div className={`w-3 h-3 rounded-full ${statusColors[status]}`}></div>
      <div className="flex-1">
        <h4 className="font-medium text-gray-900">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      <span className="text-sm text-gray-500">{time}</span>
    </div>
  );
};

export default function Admin() {
  const { session, isLoading } = useAuth({ requireAuth: true, requireRole: 'admin' });

  if (isLoading) {
    return <LoadingSpinner className="min-h-screen" />;
  }

  if (!session) {
    return null;
  }

  const stats = [
    {
      title: 'Total Users',
      value: '1,234',
      icon: '👥',
      color: 'blue' as const,
      trend: '+12%'
    },
    {
      title: 'Active Sessions',
      value: '567',
      icon: '🟢',
      color: 'green' as const,
      trend: '+8%'
    },
    {
      title: 'System Status',
      value: 'Online',
      icon: '⚡',
      color: 'purple' as const,
      trend: '100%'
    },
    {
      title: 'Error Rate',
      value: '0.2%',
      icon: '⚠️',
      color: 'orange' as const,
      trend: '-5%'
    }
  ];

  const recentActivities = [
    {
      title: 'New user registered',
      description: 'john.doe@example.com joined the platform',
      time: '2 min ago',
      status: 'active' as const
    },
    {
      title: 'System backup completed',
      description: 'Daily backup completed successfully',
      time: '15 min ago',
      status: 'active' as const
    },
    {
      title: 'High memory usage detected',
      description: 'Server memory usage at 85%',
      time: '1 hour ago',
      status: 'warning' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Admin Panel
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <UserInfo user={session.user} variant="compact" />
              <Link
                href="/dashboard"
                className="text-indigo-600 hover:text-indigo-700 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-indigo-50"
              >
                Dashboard
              </Link>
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
            Welcome back, {session.user.name?.split(' ')[0]}! 👨‍💼
          </h2>
          <p className="text-gray-600">Here&apos;s your system overview and recent activities.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Admin Information Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">Admin Profile</h3>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <UserInfo user={session.user} />
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Admin Level:</span>
                    <span className="font-medium text-indigo-600">Super Admin</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Last Login:</span>
                    <span className="font-medium text-gray-900">2 minutes ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">Recent Activities</h3>
                  <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <ActivityCard key={index} {...activity} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center justify-center p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 group">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">👥</span>
                    <span className="font-medium">Manage Users</span>
                  </div>
                </button>
                
                <button className="flex items-center justify-center p-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 group">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📊</span>
                    <span className="font-medium">View Analytics</span>
                  </div>
                </button>
                
                <button className="flex items-center justify-center p-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 group">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">⚙️</span>
                    <span className="font-medium">System Settings</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 