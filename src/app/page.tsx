import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-16 gap-8">
        <div className="md:w-1/2 flex flex-col gap-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-green-900">Welcome to Jaccs</h2>
          <p className="text-green-800 text-lg md:text-xl">
            Discover opportunities and join our vibrant community at Jaccs.
          </p>
          <div className="flex gap-4">
            <a
              href="/about-jaccs"
              className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition"
            >
              Learn About Us
            </a>
            <a
              href="/career"
              className="px-6 py-3 border-2 border-green-600 text-green-700 font-semibold rounded-lg hover:bg-green-100 transition"
            >
              Explore Careers
            </a>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <Image
            src="/images/jaccs_logo.webp"
            alt="Jaccs Logo"
            width={300}
            height={300}
            className="animate-bounce"
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-900 mb-2">Innovative</h3>
            <p className="text-green-800">Join a team that pushes boundaries with cutting-edge solutions.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-900 mb-2">Inclusive</h3>
            <p className="text-green-800">We foster a diverse and welcoming environment for all.</p>
          </div>
          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-green-900 mb-2">Impactful</h3>
            <p className="text-green-800">Make a difference with meaningful work that matters.</p>
          </div>
        </div>
      </section>
    </div>
  );
}