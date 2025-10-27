export default function Hero() {
    // A high-quality image that fits the "VISION CREATIVE" brand.
    const backgroundImageUrl = 'url(https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=2670&auto=format&fit=crop)';

    return (
        // The main container for the hero section.
        <div
            className="relative h-screen bg-cover bg-center flex flex-col items-center justify-center text-white"
            style={{ backgroundImage: backgroundImageUrl }}
        >
            {/* Dark overlay to ensure text is readable. */}
            <div className="absolute inset-0 bg-black opacity-50"></div>

            <div className="relative z-10 text-center p-4">
                {/* --- UPDATED CLASSES HERE --- */}
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold">CREATE BEYOND LIMITS</h1>
                {/* --- AND HERE --- */}
                <p className="mt-4 text-base sm:text-lg md:text-xl">The ultimate platform for bringing your ideas to life.</p>
                <button className="mt-8 border-2 border-white text-white px-8 py-3 font-bold hover:bg-white hover:text-black transition-colors">
                    GET STARTED
                </button>
            </div>
        </div>
    );
}