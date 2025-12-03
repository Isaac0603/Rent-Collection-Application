import { useState } from 'react';
import { Tenant, Payment } from '../App';
import { Home, DollarSign, Calendar, CheckCircle, Clock } from 'lucide-react';

type TenantDashboardProps = {
  tenant?: Tenant;
  payments: Payment[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
};

export function TenantDashboard({ tenant, payments, onAddPayment }: TenantDashboardProps) {
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [transactionNote, setTransactionNote] = useState('');

  if (!tenant) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No tenant information available</p>
      </div>
    );
  }

  const currentMonth = new Date().toISOString().slice(0, 7);
  const currentMonthPayment = payments.find(p => p.month === currentMonth);
  const hasPaymentThisMonth = currentMonthPayment?.status === 'paid';

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    
    onAddPayment({
      tenantId: tenant.id,
      amount: tenant.monthlyRent,
      month: currentMonth,
      paidDate: new Date().toISOString().split('T')[0],
      status: 'paid',
      paymentMethod,
      transactionNote,
    });

    setShowPaymentForm(false);
    setPaymentMethod('');
    setTransactionNote('');
  };

  // Sort payments by month (newest first)
  const sortedPayments = [...payments].sort((a, b) => b.month.localeCompare(a.month));

  return (
    <div className="space-y-6">
      {/* Tenant Info Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Home className="w-8 h-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-gray-900">Welcome, {tenant.name}</h2>
            <p className="text-gray-600 mt-1">{tenant.propertyAddress}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div>
                <p className="text-sm text-gray-500">Monthly Rent</p>
                <p className="text-gray-900">${tenant.monthlyRent.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-gray-900">{tenant.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-gray-900">{tenant.phone}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Status for Current Month */}
      <div className={`rounded-lg border p-6 ${
        hasPaymentThisMonth 
          ? 'bg-green-50 border-green-200' 
          : 'bg-orange-50 border-orange-200'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {hasPaymentThisMonth ? (
              <CheckCircle className="w-6 h-6 text-green-600" />
            ) : (
              <Clock className="w-6 h-6 text-orange-600" />
            )}
            <div>
              <h3 className={hasPaymentThisMonth ? 'text-green-900' : 'text-orange-900'}>
                {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} Rent
              </h3>
              <p className={`text-sm ${hasPaymentThisMonth ? 'text-green-700' : 'text-orange-700'}`}>
                {hasPaymentThisMonth 
                  ? `Paid on ${new Date(currentMonthPayment.paidDate).toLocaleDateString()}`
                  : 'Payment pending'
                }
              </p>
            </div>
          </div>
          {!hasPaymentThisMonth && (
            <button
              onClick={() => setShowPaymentForm(!showPaymentForm)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Record Payment
            </button>
          )}
        </div>

        {/* Payment Form */}
        {showPaymentForm && !hasPaymentThisMonth && (
          <form onSubmit={handleSubmitPayment} className="mt-6 pt-6 border-t border-orange-200">
            <div className="bg-white rounded-lg p-4 space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <strong>Important:</strong> After making the actual payment to your landlord via bank transfer, cash, check, or any other method, use this form to record the payment details for your records.
                </p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Amount
                </label>
                <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50">
                  <DollarSign className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-900">{tenant.monthlyRent.toLocaleString()}</span>
                </div>
              </div>

              <div>
                <label htmlFor="paymentMethod" className="block text-sm text-gray-700 mb-2">
                  Payment Method *
                </label>
                <select
                  id="paymentMethod"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                <label htmlFor="transactionNote" className="block text-sm text-gray-700 mb-2">
                  Transaction Note (Optional)
                </label>
                <input
                  type="text"
                  id="transactionNote"
                  value={transactionNote}
                  onChange={(e) => setTransactionNote(e.target.value)}
                  placeholder="e.g., Check #1234, Reference number, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Confirm Payment
                </button>
                <button
                  type="button"
                  onClick={() => setShowPaymentForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-gray-900">Payment History</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {sortedPayments.length === 0 ? (
            <div className="px-6 py-8 text-center">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No payment history yet</p>
            </div>
          ) : (
            sortedPayments.map((payment) => (
              <div key={payment.id} className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-gray-900">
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
                  <p className="text-gray-900">${payment.amount.toLocaleString()}</p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                    Paid
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
