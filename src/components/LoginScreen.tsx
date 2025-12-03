import { useState } from 'react';
import { Tenant } from '../App';
import { Building2, KeyRound, User } from 'lucide-react';

type LoginScreenProps = {
  tenants: Tenant[];
  onLogin: (role: 'owner' | 'tenant', tenantId?: string) => void;
};

export function LoginScreen({ tenants, onLogin }: LoginScreenProps) {
  const [selectedRole, setSelectedRole] = useState<'owner' | 'tenant' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleOwnerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    // Owner credentials - in production, this would be properly secured
    if (email === 'owner@rentflow.com' && password === 'owner123') {
      onLogin('owner');
    } else {
      setLoginError('Invalid email or password');
    }
  };

  const handleTenantLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    // Find tenant by email and verify password
    const tenant = tenants.find(t => t.email.toLowerCase() === email.toLowerCase());
    
    if (!tenant) {
      setLoginError('No account found with this email');
      return;
    }
    
    if (tenant.password !== password) {
      setLoginError('Incorrect password');
      return;
    }
    
    onLogin('tenant', tenant.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl text-gray-900 mb-2">RentFlow</h1>
          <p className="text-gray-600">Rent Payment Portal</p>
        </div>

        {/* Login Options */}
        {!selectedRole ? (
          <div className="bg-white rounded-2xl shadow-xl p-8 space-y-4">
            <h2 className="text-gray-900 text-center mb-6">Select Your Role</h2>
            
            <button
              onClick={() => setSelectedRole('owner')}
              className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <KeyRound className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-left flex-1">
                <p className="text-gray-900">Property Owner</p>
                <p className="text-sm text-gray-500">Manage tenants and payments</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedRole('tenant')}
              className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className="p-3 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                <User className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-left flex-1">
                <p className="text-gray-900">Tenant</p>
                <p className="text-sm text-gray-500">View and record payments</p>
              </div>
            </button>
            
            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900 mb-2">Demo Credentials:</p>
              <p className="text-xs text-blue-700">Owner: owner@rentflow.com / owner123</p>
              <p className="text-xs text-blue-700">Tenant: john.doe@email.com / password123</p>
              <p className="text-xs text-blue-700">Tenant: jane.smith@email.com / password456</p>
            </div>
          </div>
        ) : selectedRole === 'owner' ? (
          /* Owner Login Form */
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <KeyRound className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-gray-900">Owner Login</h2>
                <p className="text-sm text-gray-500">Enter your password to continue</p>
              </div>
            </div>

            <form onSubmit={handleOwnerLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password"
                />
                <p className="text-xs text-gray-500 mt-2">Demo: owner@rentflow.com / owner123</p>
              </div>

              {loginError && <p className="text-sm text-red-500">{loginError}</p>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole(null);
                    setEmail('');
                    setPassword('');
                    setLoginError('');
                  }}
                  className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Login as Owner
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Tenant Selection Form */
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <User className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-gray-900">Tenant Login</h2>
                <p className="text-sm text-gray-500">Select your account</p>
              </div>
            </div>

            <form onSubmit={handleTenantLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password"
                />
              </div>

              {loginError && <p className="text-sm text-red-500">{loginError}</p>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole(null);
                    setEmail('');
                    setPassword('');
                    setLoginError('');
                  }}
                  className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={!email || !password}
                  className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Login as Tenant
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Secure rent payment management system
        </p>
      </div>
    </div>
  );
}