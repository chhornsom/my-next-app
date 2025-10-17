export default function Footer() {
    return (
        <footer className="bg-green-700 text-white py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <p>&copy; {new Date().getFullYear()} Jaccs. All rights reserved.</p>
                <div className="flex gap-4 mt-2 md:mt-0">
                    <a href="/privacy" className="hover:underline">Privacy</a>
                    <a href="/terms" className="hover:underline">Terms</a>
                    <a href="/contact" className="hover:underline">Contact</a>
                </div>
            </div>
        </footer>
    );
}