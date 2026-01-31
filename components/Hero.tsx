export default function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-primary-100 rounded-full mb-8">
            <span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>
            <span className="text-primary-700 text-sm font-medium">
              Digital Excellence Delivered
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 leading-tight mb-6">
            We Build Digital
            <span className="text-primary-600"> Experiences</span>
            <br />That Drive Growth
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-secondary-600 mb-10 max-w-2xl mx-auto">
            Transform your business with cutting-edge web development, strategic branding, 
            and data-driven marketing solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="btn-primary w-full sm:w-auto">
              Start Your Project
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a href="#services" className="btn-secondary w-full sm:w-auto">
              Explore Services
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-secondary-200">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-600">150+</div>
              <div className="text-secondary-500 mt-1">Projects Delivered</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-600">98%</div>
              <div className="text-secondary-500 mt-1">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-600">12+</div>
              <div className="text-secondary-500 mt-1">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}