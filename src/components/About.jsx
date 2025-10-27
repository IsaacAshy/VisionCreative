export default function About() {
    return (
        <section className="py-20 px-6 bg-black text-gray-300 text-center">
            {/* This div centers the content and limits its maximum width. */}
            <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl font-bold text-white mb-6">WHERE IDEAS COME TO LIFE</h2>
                <p className="text-lg leading-relaxed mb-8">Vision Creative is a modern platform engineered to empower
                    creators. We provide the tools, community, and inspiration needed to turn your brilliant ideas into
                    tangible, impactful realities.</p>
                <button className="text-white font-bold tracking-widest hover:text-gray-400 hover:transition-colors">
                    LEARN MORE
                </button>
            </div>
        </section>
    );
}


