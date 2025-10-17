export default function AboutJacc() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
            <h2 className="text-3xl font-bold text-green-900 mb-4">About Jaccs</h2>
            <p className="text-green-800 text-lg md:text-xl mb-6">
                Jaccs is a forward-thinking company dedicated to innovation and excellence. Our mission is to create impactful solutions that empower communities and drive progress.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-bold text-green-900 mb-2">Our Vision</h3>
                    <p className="text-green-800">To lead the industry with innovative and sustainable solutions.</p>
                </div>
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-bold text-green-900 mb-2">Our Values</h3>
                    <p className="text-green-800">Integrity, collaboration, and excellence guide everything we do.</p>
                </div>
            </div>
        </div>
    );
}