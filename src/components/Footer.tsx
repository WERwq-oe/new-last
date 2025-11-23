export default function Footer() {
    return (
        <footer className="py-12 px-4 border-t border-white/5 bg-black/50 backdrop-blur-xl mt-auto">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h3 className="text-xl font-bold mb-2">BioGen <span className="text-primary">Pro</span></h3>
                    <p className="text-gray-500 text-sm">Crafting digital identities with AI.</p>
                </div>

                <div className="flex gap-8 text-sm text-gray-400">
                    <a href="/privacy" className="hover:text-primary transition-colors">Privacy</a>
                    <a href="/terms" className="hover:text-primary transition-colors">Terms</a>
                    <a href="#" className="hover:text-primary transition-colors">Twitter</a>
                    <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                </div>

                <div className="text-gray-600 text-sm">
                    © 2024 BioGen Pro. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
