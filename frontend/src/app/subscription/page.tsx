import Pricing from '@/components/Pricing';

export default function SubscriptionPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gray-900 text-white py-4 px-6">
        <h1 className="text-2xl font-bold">Subscription</h1>
      </header>
      <main className="flex-grow p-8">
        <Pricing />
      </main>
    </div>
  );
}
