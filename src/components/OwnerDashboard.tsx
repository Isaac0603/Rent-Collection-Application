import { useState } from 'react';
import { Tenant, Payment } from '../App';
import { TenantList } from './TenantList';
import { AddTenantForm } from './AddTenantForm';
import { PaymentHistory } from './PaymentHistory';
import { Plus, Users, DollarSign, AlertCircle } from 'lucide-react';

type OwnerDashboardProps = {
  tenants: Tenant[];
  payments: Payment[];
  onAddTenant: (tenant: Omit<Tenant, 'id'>) => void;
  onDeleteTenant: (tenantId: string) => void;
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
};

export function OwnerDashboard({
  tenants,
  payments,
  onAddTenant,
  onDeleteTenant,
  onAddPayment,
}: OwnerDashboardProps) {
  const [showAddTenant, setShowAddTenant] = useState(false);
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);

  // Calculate statistics
  const totalTenants = tenants.length;
  const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
  const currentMonthPayments = payments.filter(p => p.month === currentMonth && p.status === 'paid');
  const totalCollectedThisMonth = currentMonthPayments.reduce((sum, p) => sum + p.amount, 0);
  
  // Calculate expected rent for current month
  const expectedRentThisMonth = tenants.reduce((sum, t) => sum + t.monthlyRent, 0);
  const paidTenantIds = new Set(currentMonthPayments.map(p => p.tenantId));
  const pendingTenants = tenants.filter(t => !paidTenantIds.has(t.id));

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Tenants</p>
              <p className="text-2xl text-gray-900">{totalTenants}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Collected This Month</p>
              <p className="text-2xl text-gray-900">${totalCollectedThisMonth.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Expected This Month</p>
              <p className="text-2xl text-gray-900">${expectedRentThisMonth.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending Payments</p>
              <p className="text-2xl text-gray-900">{pendingTenants.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Payments Alert */}
      {pendingTenants.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
            <div>
              <h3 className="text-orange-900">Pending Payments for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
              <p className="text-sm text-orange-700 mt-1">
                The following tenants haven't paid yet: {pendingTenants.map(t => t.name).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tenants Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900">Tenants</h2>
            <button
              onClick={() => setShowAddTenant(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Tenant
            </button>
          </div>

          {showAddTenant && (
            <AddTenantForm
              onSubmit={(tenant) => {
                onAddTenant(tenant);
                setShowAddTenant(false);
              }}
              onCancel={() => setShowAddTenant(false)}
            />
          )}

          <TenantList
            tenants={tenants}
            payments={payments}
            onDeleteTenant={onDeleteTenant}
            onSelectTenant={setSelectedTenantId}
            selectedTenantId={selectedTenantId}
          />
        </div>

        {/* Payment History Section */}
        <div className="space-y-4">
          <h2 className="text-gray-900">
            {selectedTenantId
              ? `Payment History - ${tenants.find(t => t.id === selectedTenantId)?.name}`
              : 'All Payment History'}
          </h2>
          <PaymentHistory
            payments={selectedTenantId 
              ? payments.filter(p => p.tenantId === selectedTenantId)
              : payments
            }
            tenants={tenants}
            onAddPayment={onAddPayment}
            selectedTenantId={selectedTenantId}
          />
        </div>
      </div>
    </div>
  );
}
