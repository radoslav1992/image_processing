'use client';

import { useAuth } from '@/contexts/AuthContext';
import api from '@/lib/api';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

export default function Pricing() {
  const { user } = useAuth();

  const handleSubscribe = async () => {
    try {
      const response = await api.post('/stripe/create-checkout-session');
      const { sessionId } = response.data;
      const stripe = await stripePromise;
      if (stripe) {
        stripe.redirectToCheckout({ sessionId });
      }
    } catch (error) {
      console.error('Failed to create checkout session', error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h3 className="text-2xl font-bold mb-4">Free</h3>
        <p className="text-4xl font-bold mb-4">$0<span className="text-lg font-normal">/mo</span></p>
        <ul className="mb-8">
          <li>3 image uploads</li>
          <li>Basic support</li>
        </ul>
        <button className="bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded" disabled>
          Current Plan
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md p-8">
        <h3 className="text-2xl font-bold mb-4">Pro</h3>
        <p className="text-4xl font-bold mb-4">$10<span className="text-lg font-normal">/mo</span></p>
        <ul className="mb-8">
          <li>Unlimited image uploads</li>
          <li>Priority support</li>
        </ul>
        <button onClick={handleSubscribe} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          Subscribe
        </button>
      </div>
    </div>
  );
}
