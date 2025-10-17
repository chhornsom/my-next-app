export default function Career() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-green-900 mb-4 text-center">Careers at Jaccs</h2>
            <p className="text-green-800 text-lg md:text-xl mb-8 text-center">
                Join our team and make an impact with exciting career opportunities.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-bold text-green-900 mb-2">Open Positions</h3>
                    <p className="text-green-800">Explore our current job openings and apply today.</p>
                    <a
                        href="#apply"
                        className="mt-4 inline-block px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition"
                    >
                        View Jobs
                    </a>
                </div>
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-bold text-green-900 mb-2">Benefits</h3>
                    <p className="text-green-800">Competitive salaries, health benefits, and more.</p>
                    <a
                        href="#benefits"
                        className="mt-4 inline-block px-6 py-3 border-2 border-green-600 text-green-700 font-semibold rounded-lg hover:bg-green-100 transition"
                    >
                        Learn More
                    </a>
                </div>
            </div>
        </div>
    );
}