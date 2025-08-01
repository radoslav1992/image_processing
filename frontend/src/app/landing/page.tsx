import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gray-900 text-white py-4 px-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">ImagePrintPro</h1>
        <nav>
          <Link href="/login" className="text-white hover:underline">Login</Link>
          <Link href="/register" className="ml-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">Register</Link>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="bg-gray-900 text-white py-20 text-center">
          <h2 className="text-5xl font-bold mb-4">AI-Powered Image Processing</h2>
          <p className="text-xl mb-8">Remove backgrounds, upscale images, and more with a single click.</p>
          <Link href="/register" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full text-lg">Get Started for Free</Link>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-6">
            <h3 className="text-3xl font-bold text-center mb-12">Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <h4 className="text-2xl font-bold mb-2">Background Removal</h4>
                <p>Instantly remove the background from any image with our AI-powered tool.</p>
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-bold mb-2">Image Upscaling</h4>
                <p>Increase the resolution of your images by 4x without losing quality.</p>
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-bold mb-2">Easy to Use</h4>
                <p>Simple and intuitive interface. No technical skills required.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>&copy; 2024 ImagePrintPro. All rights reserved.</p>
      </footer>
    </div>
  );
}
