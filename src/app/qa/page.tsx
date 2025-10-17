export default function QA() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-green-900 mb-4 text-center">Q&A</h2>
            <p className="text-green-800 text-lg md:text-xl mb-8 text-center">
                Find answers to common questions about working at Jaccs.
            </p>
            <div className="space-y-6">
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-bold text-green-900 mb-2">What is the hiring process?</h3>
                    <p className="text-green-800">Our process includes an application review, interviews, and assessments tailored to the role.</p>
                </div>
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-bold text-green-900 mb-2">How can I prepare?</h3>
                    <p className="text-green-800">Research our company, review the job description, and be ready to share your experiences.</p>
                </div>
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-bold text-green-900 mb-2">What benefits do you offer?</h3>
                    <p className="text-green-800">We provide competitive salaries, health insurance, and opportunities for growth.</p>
                </div>
            </div>
        </div>
    );
}