import React from 'react';
const LandingTemplates = () => {
    // Placeholder image URLs for the templates
    const templates = [
        {
            id: 1,
            name: 'Minimalist Pro',
            tag: 'Professional',
            description: 'Clear and professional design perfect for developers and designers.',
            imageUrl: 'https://placehold.co/400x250/E5E7EB/374151?text=Minimalist+Pro', // Placeholder for Minimalist Pro
        },
        {
            id: 2,
            name: 'Creative Dark',
            tag: 'Creative',
            description: 'Modern dark theme with vibrant accents for creative professionals.',
            imageUrl: 'https://placehold.co/400x250/1F2937/F9FAFB?text=Creative+Dark', // Placeholder for Creative Dark
        },
        {
            id: 3,
            name: 'Executive',
            tag: 'Business',
            description: 'Sophisticated layout ideal for business professionals and executives.',
            imageUrl: 'https://placehold.co/400x250/6B21A8/F9FAFB?text=Executive', // Placeholder for Executive
        },
    ];

    return (
        <section className="md:px-20 md:py-15">
            <div className="container mx-auto px-4 text-center">
                {/* Section Heading */}
                <h2 className="text-4xl md:text-7xl font-extrabold leading-tight text-gray-900">
                    Choose from Modern <span className="text-orange-600">Designs</span>
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                    AI selects the perfect template based on your profession and style preferences
                </p>

                {/* Templates Grid */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {templates.map((template) => (
                        <div key={template.id} className="p-4 rounded-xl shadow-md border border-gray-200 bg-white flex flex-col items-center text-left">
                            <div className="flex w-full justify-start mb-4">
                                <span className="px-3 py-1 rounded-full text-xs font-semibold text-orange-700 bg-orange-100">
                                    {template.tag}
                                </span>
                            </div>
                            <div className="w-full rounded-lg overflow-hidden border border-gray-200">
                                <img
                                    src={template.imageUrl}
                                    alt={template.name}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                            <div className="w-full mt-4">
                                <h3 className="text-xl font-bold text-gray-800">{template.name}</h3>
                                <p className="mt-2 text-gray-600 text-sm">{template.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Templates Button */}
                <div className="mt-10">
                    <button className="text-lg md:text-xl px-8 py-3 rounded-full text-sm font-semibold text-white bg-gray-900 transition-colors duration-200 hover:bg-gray-700">
                        View all Templates
                        
                    </button>
                </div>
            </div>
        </section>
    );
};

export default LandingTemplates;