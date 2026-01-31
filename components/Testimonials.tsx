import { Customer } from '@/types';

interface TestimonialsProps {
  customers: Customer[];
}

export default function Testimonials({ customers }: TestimonialsProps) {
  if (!customers || customers.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mt-3 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-secondary-600 text-lg">
            Don&apos;t just take our word for it — hear from some of our satisfied clients.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {customers.map((customer) => (
            <div
              key={customer.id}
              className="bg-secondary-50 rounded-2xl p-8 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-primary-200">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Testimonial */}
              <p className="text-secondary-600 mb-6 relative z-10">
                &ldquo;{customer.metadata?.testimonial || 'Working with this team has been an incredible experience. They delivered beyond our expectations.'}&rdquo;
              </p>

              {/* Customer Info */}
              <div className="flex items-center">
                {/* Logo/Avatar */}
                {customer.metadata?.logo?.imgix_url ? (
                  <img
                    src={`${customer.metadata.logo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                    alt={customer.metadata.company_name || customer.title}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                    width={48}
                    height={48}
                  />
                ) : (
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary-600 font-semibold">
                      {(customer.metadata?.company_name || customer.title).charAt(0)}
                    </span>
                  </div>
                )}

                <div>
                  <p className="font-semibold text-secondary-900">
                    {customer.metadata?.contact_name || customer.title}
                  </p>
                  <p className="text-sm text-secondary-500">
                    {customer.metadata?.contact_role && customer.metadata?.company_name
                      ? `${customer.metadata.contact_role}, ${customer.metadata.company_name}`
                      : customer.metadata?.company_name || customer.metadata?.contact_role || 'Valued Client'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div className="mt-16 pt-16 border-t border-secondary-200">
          <p className="text-center text-secondary-500 mb-8 text-sm uppercase tracking-wider">
            Trusted by leading companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {customers.map((customer) => (
              <div key={customer.id} className="opacity-50 hover:opacity-100 transition-opacity">
                {customer.metadata?.logo?.imgix_url ? (
                  <img
                    src={`${customer.metadata.logo.imgix_url}?w=240&h=80&fit=contain&auto=format,compress`}
                    alt={customer.metadata.company_name || customer.title}
                    className="h-8 md:h-10 w-auto grayscale hover:grayscale-0 transition-all"
                    height={40}
                  />
                ) : (
                  <span className="text-lg font-semibold text-secondary-400">
                    {customer.metadata?.company_name || customer.title}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}