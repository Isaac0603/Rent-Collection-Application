import { useState } from 'react';
import { OwnerDashboard } from './components/OwnerDashboard';
import { TenantDashboard } from './components/TenantDashboard';
import { LoginScreen } from './components/LoginScreen';
import { Building2, LogOut } from 'lucide-react';

export type Tenant = {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  propertyAddress: string;
  monthlyRent: number;
  joinedDate: string;
};

export type Payment = {
  id: string;
  tenantId: string;
  amount: number;
  month: string; // format: YYYY-MM
  paidDate: string;
  status: 'paid' | 'pending' | 'overdue';
  paymentMethod?: string;
  transactionNote?: string;
};

export default function App() {
  const [userRole, setUserRole] = useState<'owner' | 'tenant' | null>(null);
  const [currentTenantId, setCurrentTenantId] = useState<string>('');

  // Mock data for demonstration
  const [tenants, setTenants] = useState<Tenant[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@email.com',
      password: 'password123',
      phone: '+1 (555) 123-4567',
      propertyAddress: '123 Main Street, Apt 4B',
      monthlyRent: 1200,
      joinedDate: '2024-01-01',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@email.com',
      password: 'password456',
      phone: '+1 (555) 987-6543',
      propertyAddress: '456 Oak Avenue, Unit 2A',
      monthlyRent: 1500,
      joinedDate: '2024-03-15',
    },
  ]);

  const [payments, setPayments] = useState<Payment[]>([
    {
      id: 'p1',
      tenantId: '1',
      amount: 1200,
      month: '2024-11',
      paidDate: '2024-11-01',
      status: 'paid',
      paymentMethod: 'Bank Transfer',
      transactionNote: 'November rent',
    },
    {
      id: 'p2',
      tenantId: '1',
      amount: 1200,
      month: '2024-12',
      paidDate: '2024-12-01',
      status: 'paid',
      paymentMethod: 'Cash',
      transactionNote: 'December rent',
    },
    {
      id: 'p3',
      tenantId: '2',
      amount: 1500,
      month: '2024-11',
      paidDate: '2024-11-05',
      status: 'paid',
      paymentMethod: 'Check',
      transactionNote: 'November rent',
    },
  ]);

  const handleAddTenant = (tenant: Omit<Tenant, 'id'>) => {
    const newTenant = {
      ...tenant,
      id: Date.now().toString(),
    };
    setTenants([...tenants, newTenant]);
  };

  const handleDeleteTenant = (tenantId: string) => {
    setTenants(tenants.filter(t => t.id !== tenantId));
    setPayments(payments.filter(p => p.tenantId !== tenantId));
  };

  const handleAddPayment = (payment: Omit<Payment, 'id'>) => {
    const newPayment = {
      ...payment,
      id: Date.now().toString(),
    };
    setPayments([...payments, newPayment]);
  };

  const handleLogin = (role: 'owner' | 'tenant', tenantId?: string) => {
    setUserRole(role);
    if (role === 'tenant' && tenantId) {
      setCurrentTenantId(tenantId);
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentTenantId('');
  };

  // Show login screen if not logged in
  if (!userRole) {
    return <LoginScreen tenants={tenants} onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-gray-900">RentFlow</h1>
                <p className="text-sm text-gray-500">
                  {userRole === 'owner' ? 'Owner Portal' : 'Tenant Portal'}
                </p>
              </div>
            </div>
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userRole === 'owner' ? (
          <OwnerDashboard
            tenants={tenants}
            payments={payments}
            onAddTenant={handleAddTenant}
            onDeleteTenant={handleDeleteTenant}
            onAddPayment={handleAddPayment}
          />
        ) : (
          <TenantDashboard
            tenant={tenants.find(t => t.id === currentTenantId)}
            payments={payments.filter(p => p.tenantId === currentTenantId)}
            onAddPayment={handleAddPayment}
          />
        )}
      </main>
    </div>
  );
}