import React from 'react'; // 1. Import useRef

// Swiper CSS imports
import 'swiper/css';
import 'swiper/css/navigation';

// Swiper components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// 1. Create an array of slide data
const Carousel = () => {
    // --- ADD THIS ARRAY DEFINITION HERE ---
    const slideData = [
        { id: 1, title: 'Brand Identity', imageUrl: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=2670&auto=format&fit=crop' },
        { id: 2, title: 'UI/UX Design', imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=2670&auto=format&fit=crop' },
        { id: 3, title: 'Web Development', imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2670&auto=format&fit=crop' },
        { id: 4, title: 'Motion Graphics', imageUrl: 'https://images.unsplash.com/photo-1519792167768-1de277ee085b?q=80&w=2670&auto=format&fit=crop' },
        { id: 5, title: 'Content Strategy', imageUrl: 'https://images.unsplash.com/photo-1496171367470-3ed9a96ea683?q=80&w=2670&auto=format&fit=crop' },
    ];
    // --- END OF ADDED CODE ---

    return (
        <section className="bg-black py-20">
            {/* Centered section title */}
            <h2 className="text-4xl font-bold text-center text-white mb-10">OUR SERVICES</h2>

            <Swiper
                navigation={true}
                modules={[Navigation]}
                // Responsive breakpoints: define how many slides to show on different screen sizes
                breakpoints={{
                    // when window width is >= 640px
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    // when window width is >= 768px
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 40,
                    },
                    // when window width is >= 1024px
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 50,
                    },
                }}
                className="mySwiper max-w-7xl mx-auto" // Limit the width and center the swiper
            >
                {slideData.map((service) => (
                    <SwiperSlide key={service.id}>
                        {/* Container for the image and title */}
                        <div>
                            <img src={service.imageUrl} alt={service.title} className="w-full h-96 object-cover rounded-lg" />
                            <h3 className="text-white text-center text-xl mt-4">{service.title}</h3>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default Carousel;