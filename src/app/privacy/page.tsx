import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen flex flex-col pt-32">
            <Navbar />
            <div className="flex-grow px-4 pb-20">
                <div className="max-w-3xl mx-auto space-y-8 text-gray-300">
                    <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
                    <p>Last updated: November 2024</p>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">1. Information We Collect</h2>
                        <p>We collect information you provide directly to us when you use our AI generation services.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">2. How We Use Your Information</h2>
                        <p>We use the information we collect to provide, maintain, and improve our services, and to develop new features.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">3. Data Security</h2>
                        <p>We implement appropriate technical and organizational measures to protect your personal data.</p>
                    </section>
                </div>
            </div>
            <Footer />
        </main>
    );
}
