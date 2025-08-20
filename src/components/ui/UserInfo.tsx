import { Session } from 'next-auth';

interface UserInfoProps {
  user: Session['user'];
  variant?: 'default' | 'compact';
  showRole?: boolean;
}

export default function UserInfo({ 
  user, 
  variant = 'default',
  showRole = true 
}: UserInfoProps) {
  const userFields = [
    { label: 'Name', value: user.name },
    { label: 'Email', value: user.email },
    ...(showRole ? [{ label: 'Role', value: user.role }] : []),
    { label: 'User ID', value: user.id }
  ];

  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-3">
        <img
          className="h-8 w-8 rounded-full"
          src={user.image || '/default-avatar.png'}
          alt={user.name || 'User'}
        />
        <div className="text-sm">
          <p className="text-gray-900 font-medium">{user.name}</p>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h4 className="text-sm font-medium text-gray-900 mb-2">User Information</h4>
      <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
        {userFields.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm font-medium text-gray-500">{label}</dt>
            <dd className="mt-1 text-sm text-gray-900">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
} 