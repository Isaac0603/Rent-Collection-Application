import { useState } from 'react';
import { Payment, Tenant } from '../App';
import { Calendar, DollarSign, Plus, CheckCircle } from 'lucide-react';

type PaymentHistoryProps = {
  payments: Payment[];
  tenants: Tenant[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
  selectedTenantId: string | null;
};

export function PaymentHistory({ 
  payments, 
  tenants, 
  onAddPayment,
  selectedTenantId 
}: PaymentHistoryProps) {
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [formData, setFormData] = useState({
    tenantId: selectedTenantId || '',
    amount: '',
    month: new Date().toISOString().slice(0, 7),
    paymentMethod: '',
    transactionNote: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    onAddPayment({
      tenantId: formData.tenantId,
      amount: parseFloat(formData.amount),
      month: formData.month,
      paidDate: new Date().toISOString().split('T')[0],
      status: 'paid',
      paymentMethod: formData.paymentMethod,
      transactionNote: formData.transactionNote,
    });

    setShowAddPayment(false);
    setFormData({
      tenantId: selectedTenantId || '',
      amount: '',
      month: new Date().toISOString().slice(0, 7),
      paymentMethod: '',
      transactionNote: '',
    });
  };

  const handleTenantChange = (tenantId: string) => {
    const tenant = tenants.find(t => t.id === tenantId);
    setFormData({
      ...formData,
      tenantId,
      amount: tenant ? tenant.monthlyRent.toString() : '',
    });
  };

  // Sort payments by month (newest first)
  const sortedPayments = [...payments].sort((a, b) => b.month.localeCompare(a.month));

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-gray-900">Payments</h3>
        {!selectedTenantId && (
          <button
            onClick={() => setShowAddPayment(!showAddPayment)}
            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Payment
          </button>
        )}
      </div>

      {/* Add Payment Form */}
      {showAddPayment && (
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="paymentTenant" className="block text-sm text-gray-700 mb-2">
                Tenant *
              </label>
              <select
                id="paymentTenant"
                value={formData.tenantId}
                onChange={(e) => handleTenantChange(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">Select tenant</option>
                {tenants.map((tenant) => (
                  <option key={tenant.id} value={tenant.id}>
                    {tenant.name} - {tenant.propertyAddress}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="paymentAmount" className="block text-sm text-gray-700 mb-2">
                  Amount ($) *
                </label>
                <input
                  type="number"
                  id="paymentAmount"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="1200.00"
                />
              </div>

              <div>
                <label htmlFor="paymentMonth" className="block text-sm text-gray-700 mb-2">
                  Month *
                </label>
                <input
                  type="month"
                  id="paymentMonth"
                  value={formData.month}
                  onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="paymentMethodOwner" className="block text-sm text-gray-700 mb-2">
                Payment Method *
              </label>
              <select
                id="paymentMethodOwner"
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">Select payment method</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
                <option value="Check">Check</option>
                <option value="Money Order">Money Order</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="paymentNote" className="block text-sm text-gray-700 mb-2">
                Transaction Note (Optional)
              </label>
              <input
                type="text"
                id="paymentNote"
                value={formData.transactionNote}
                onChange={(e) => setFormData({ ...formData, transactionNote: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Reference number, check #, etc."
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Payment
              </button>
              <button
                type="button"
                onClick={() => setShowAddPayment(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Payment List */}
      <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
        {sortedPayments.length === 0 ? (
          <div className="px-6 py-8 text-center">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No payment records yet</p>
          </div>
        ) : (
          sortedPayments.map((payment) => {
            const tenant = tenants.find(t => t.id === payment.tenantId);
            
            return (
              <div key={payment.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">
                        {tenant?.name || 'Unknown Tenant'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(payment.month + '-01').toLocaleDateString('en-US', { 
                          month: 'long', 
                          year: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-gray-500">
                        Paid on {new Date(payment.paidDate).toLocaleDateString()}
                        {payment.paymentMethod && ` • ${payment.paymentMethod}`}
                      </p>
                      {payment.transactionNote && (
                        <p className="text-sm text-gray-500">{payment.transactionNote}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-gray-900">
                      <DollarSign className="w-4 h-4" />
                      <span>{payment.amount.toLocaleString()}</span>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                      Paid
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
