import Image from 'next/image';

export default function LifeAtJaccs() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-green-900 mb-4 text-center">Life at Jaccs</h2>
            <p className="text-green-800 text-lg md:text-xl mb-8 text-center">
                Experience a vibrant and supportive workplace where your ideas matter.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition text-center">
                    <Image
                        src="/images/team-collaboration.png"
                        alt="Team Collaboration"
                        width={200}
                        height={200}
                        className="mx-auto mb-4"
                    />
                    <h3 className="text-xl font-bold text-green-900 mb-2">Collaboration</h3>
                    <p className="text-green-800">Work together to achieve great things.</p>
                </div>
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition text-center">
                    <Image
                        src="/images/growth.png"
                        alt="Growth Opportunities"
                        width={200}
                        height={200}
                        className="mx-auto mb-4"
                    />
                    <h3 className="text-xl font-bold text-green-900 mb-2">Growth</h3>
                    <p className="text-green-800">Continuous learning and development.</p>
                </div>
                <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition text-center">
                    <Image
                        src="/images/work-life-balance.png"
                        alt="Work-Life Balance"
                        width={200}
                        height={200}
                        className="mx-auto mb-4"
                    />
                    <h3 className="text-xl font-bold text-green-900 mb-2">Balance</h3>
                    <p className="text-green-800">Enjoy a healthy work-life balance.</p>
                </div>
            </div>
        </div>
    );
}