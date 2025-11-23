import Navbar from "@/components/Navbar";
import BioGenerator from "@/components/BioGenerator";
import Footer from "@/components/Footer";

export default function GeneratePage() {
    return (
        <main className="min-h-screen flex flex-col pt-32">
            <Navbar />
            <div className="flex-grow flex flex-col items-center justify-center relative">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />
                <BioGenerator />
            </div>
            <Footer />
        </main>
    );
}
