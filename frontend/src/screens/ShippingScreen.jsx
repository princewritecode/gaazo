import { useState } from 'react';
import { useNavigate } from 'react-router';
import CheckoutSteps from '../components/CheckoutSteps';
import { useCart } from '../hooks/useCart';

export default function ShippingScreen() {
  const navigate = useNavigate();
  const { shippingAddress, saveShippingAddress } = useCart();

  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country, setCountry] = useState(shippingAddress.country || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    saveShippingAddress({
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      country: country.trim(),
    });
    navigate('/payment');
  };

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps currentStep={2} />

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900">Shipping Address</h1>
          <p className="text-sm text-slate-500">Where should we deliver your order?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="ship-address" className="block text-sm font-medium text-slate-700">
              Street Address
            </label>
            <input
              id="ship-address"
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="123 Main St"
              className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ship-city" className="block text-sm font-medium text-slate-700">
              City
            </label>
            <input
              id="ship-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="San Francisco"
              className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="ship-postal" className="block text-sm font-medium text-slate-700">
                Postal Code
              </label>
              <input
                id="ship-postal"
                type="text"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="94107"
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ship-country" className="block text-sm font-medium text-slate-700">
                Country
              </label>
              <input
                id="ship-country"
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="United States"
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full rounded-xl h-11 font-semibold mt-2">
            Continue to Payment
          </button>
        </form>
      </div>
    </div>
  );
}
