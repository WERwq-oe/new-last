import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
    return (
        <main className="min-h-screen flex flex-col pt-32">
            <Navbar />
            <div className="flex-grow px-4 pb-20">
                <div className="max-w-3xl mx-auto space-y-8 text-gray-300">
                    <h1 className="text-4xl font-bold text-white">Terms of Service</h1>
                    <p>Last updated: November 2024</p>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
                        <p>By accessing or using BioGen Pro, you agree to be bound by these Terms of Service.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">2. Use License</h2>
                        <p>Permission is granted to temporarily download one copy of the materials (information or software) on BioGen Pro's website for personal, non-commercial transitory viewing only.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">3. Disclaimer</h2>
                        <p>The materials on BioGen Pro's website are provided on an 'as is' basis.</p>
                    </section>
                </div>
            </div>
            <Footer />
        </main>
    );
}
