import { Service } from '@/types';

interface ServicesProps {
  services: Service[];
}

const iconMap: Record<string, JSX.Element> = {
  code: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  lightbulb: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  chart: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  default: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
};

export default function Services({ services }: ServicesProps) {
  if (!services || services.length === 0) {
    return null;
  }

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mt-3 mb-4">
            Services That Drive Results
          </h2>
          <p className="text-secondary-600 text-lg">
            We offer comprehensive digital solutions tailored to your unique business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const iconKey = service.metadata?.icon?.toLowerCase() || 'default';
            const icon = iconMap[iconKey] || iconMap.default;

            return (
              <div
                key={service.id}
                className="group p-8 bg-secondary-50 rounded-2xl hover:bg-primary-600 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 group-hover:bg-white group-hover:text-primary-600 transition-colors duration-300 mb-6">
                  {icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-secondary-900 group-hover:text-white mb-3 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-secondary-600 group-hover:text-primary-100 transition-colors duration-300 mb-4">
                  {service.metadata?.description || 'Expert solutions tailored to your needs.'}
                </p>

                {/* Features */}
                {service.metadata?.features && (
                  <ul className="space-y-2">
                    {service.metadata.features.split(',').slice(0, 3).map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center text-sm text-secondary-500 group-hover:text-primary-100 transition-colors duration-300"
                      >
                        <svg
                          className="w-4 h-4 mr-2 text-primary-500 group-hover:text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}