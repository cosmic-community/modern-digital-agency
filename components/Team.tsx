import { TeamMember } from '@/types';

interface TeamProps {
  members: TeamMember[];
}

export default function Team({ members }: TeamProps) {
  if (!members || members.length === 0) {
    return null;
  }

  return (
    <section id="team" className="section-padding bg-secondary-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Our Team
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mt-3 mb-4">
            Meet the Experts
          </h2>
          <p className="text-secondary-600 text-lg">
            A talented team of designers, developers, and strategists dedicated to your success.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Photo */}
              <div className="aspect-[4/5] relative overflow-hidden">
                {member.metadata?.photo?.imgix_url ? (
                  <img
                    src={`${member.metadata.photo.imgix_url}?w=800&h=1000&fit=crop&auto=format,compress`}
                    alt={member.title}
                    className="w-full h-full object-cover"
                    width={400}
                    height={500}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                    <span className="text-6xl font-bold text-primary-400">
                      {member.title.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-secondary-900 mb-1">
                  {member.title}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {member.metadata?.role || 'Team Member'}
                </p>
                <p className="text-secondary-500 text-sm mb-4 line-clamp-3">
                  {member.metadata?.bio || 'Dedicated professional committed to delivering excellence.'}
                </p>

                {/* Social Links */}
                <div className="flex space-x-3">
                  {member.metadata?.linkedin_url && (
                    <a
                      href={member.metadata.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary-400 hover:text-primary-600 transition-colors"
                      aria-label={`${member.title}'s LinkedIn`}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                  )}
                  {member.metadata?.twitter_url && (
                    <a
                      href={member.metadata.twitter_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary-400 hover:text-primary-600 transition-colors"
                      aria-label={`${member.title}'s Twitter`}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                  )}
                  {member.metadata?.email && (
                    <a
                      href={`mailto:${member.metadata.email}`}
                      className="text-secondary-400 hover:text-primary-600 transition-colors"
                      aria-label={`Email ${member.title}`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}