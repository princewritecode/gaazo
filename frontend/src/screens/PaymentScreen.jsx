import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import CheckoutSteps from '../components/CheckoutSteps';
import { useCart } from '../hooks/useCart';

const PAYMENT_OPTIONS = [
  { id: 'PayPal', label: 'PayPal or Credit Card', desc: 'Fast checkout with buyer protection' },
  { id: 'Card', label: 'Debit / Credit Card', desc: 'Visa, Mastercard, or American Express' },
  { id: 'Cash on Delivery', label: 'Cash on Delivery', desc: 'Pay when your package arrives' },
];

export default function PaymentScreen() {
  const navigate = useNavigate();
  const { shippingAddress, paymentMethod, savePaymentMethod } = useCart();
  const [selected, setSelected] = useState(paymentMethod || 'PayPal');

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping', { replace: true });
    }
  }, [shippingAddress.address, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    savePaymentMethod(selected);
    navigate('/placeorder');
  };

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps currentStep={3} />

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900">Payment Method</h1>
          <p className="text-sm text-slate-500">Select how you would like to pay for your order.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2.5">
            {PAYMENT_OPTIONS.map((option) => {
              const active = selected === option.id;
              return (
                <label
                  key={option.id}
                  className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition ${
                    active
                      ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={option.id}
                    checked={active}
                    onChange={(e) => setSelected(e.target.value)}
                    className="radio radio-primary radio-sm mt-0.5"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-slate-900">
                      {option.label}
                    </span>
                    <span className="block text-xs text-slate-500">{option.desc}</span>
                  </div>
                </label>
              );
            })}
          </div>

          <button type="submit" className="btn btn-primary w-full rounded-xl h-11 font-semibold">
            Review Order
          </button>
        </form>
      </div>
    </div>
  );
}
