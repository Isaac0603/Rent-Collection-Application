import { Tenant, Payment } from '../App';
import { Trash2, MapPin, Mail, Phone, CheckCircle, XCircle } from 'lucide-react';

type TenantListProps = {
  tenants: Tenant[];
  payments: Payment[];
  onDeleteTenant: (tenantId: string) => void;
  onSelectTenant: (tenantId: string | null) => void;
  selectedTenantId: string | null;
};

export function TenantList({ 
  tenants, 
  payments, 
  onDeleteTenant,
  onSelectTenant,
  selectedTenantId 
}: TenantListProps) {
  const currentMonth = new Date().toISOString().slice(0, 7);

  const hasPaymentThisMonth = (tenantId: string) => {
    return payments.some(p => p.tenantId === tenantId && p.month === currentMonth && p.status === 'paid');
  };

  if (tenants.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No tenants added yet</p>
        <p className="text-sm text-gray-400 mt-1">Click "Add Tenant" to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tenants.map((tenant) => {
        const isPaid = hasPaymentThisMonth(tenant.id);
        const isSelected = selectedTenantId === tenant.id;

        return (
          <div
            key={tenant.id}
            onClick={() => onSelectTenant(isSelected ? null : tenant.id)}
            className={`bg-white rounded-lg border p-4 transition-all cursor-pointer ${
              isSelected 
                ? 'border-blue-500 ring-2 ring-blue-200' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-gray-900">{tenant.name}</h3>
                  {isPaid ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3" />
                      Paid
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800">
                      <XCircle className="w-3 h-3" />
                      Pending
                    </span>
                  )}
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{tenant.propertyAddress}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{tenant.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{tenant.phone}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Monthly Rent</span>
                    <span className="text-gray-900">${tenant.monthlyRent.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Are you sure you want to delete ${tenant.name}?`)) {
                    onDeleteTenant(tenant.id);
                  }
                }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete tenant"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
