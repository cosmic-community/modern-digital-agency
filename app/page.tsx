import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import { getServices, getTeamMembers, getCustomers } from '@/lib/cosmic';

export default async function Home() {
  const [services, teamMembers, customers] = await Promise.all([
    getServices(),
    getTeamMembers(),
    getCustomers(),
  ]);

  return (
    <>
      <Hero />
      <Services services={services} />
      <Team members={teamMembers} />
      <Testimonials customers={customers} />
      <CTA />
    </>
  );
}