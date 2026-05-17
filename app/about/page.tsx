import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Heart, Leaf, Zap, Users } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">
            Our Story
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            From humble beginnings in the fields of Karnataka to serving health-conscious families worldwide, Sri Ragha Millet Hub is a journey of passion, sustainability, and nutritional excellence.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              To provide the world&apos;s finest organic millet products that nourish bodies, preserve ancient agricultural wisdom, and promote sustainable farming practices.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that food is medicine, and every grain we produce is a commitment to your health and the health of our planet.
            </p>
          </div>
          <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl h-96 flex items-center justify-center">
            <span className="text-6xl">🌾</span>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: 'Sustainability',
                description: 'We practice regenerative agriculture that heals the soil and protects biodiversity for future generations.',
              },
              {
                icon: Heart,
                title: 'Quality',
                description: 'Every product is tested and certified to ensure maximum nutritional value and purity.',
              },
              {
                icon: Users,
                title: 'Community',
                description: 'We support local farmers and believe in building strong relationships with our customers.',
              },
              {
                icon: Zap,
                title: 'Innovation',
                description: 'Blending traditional farming methods with modern science to deliver exceptional products.',
              },
            ].map((value, i) => {
              const Icon = value.icon
              return (
                <div key={i} className="bg-background rounded-xl p-6 border border-border text-center">
                  <Icon className="mx-auto mb-4 text-accent" size={40} />
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 className="text-4xl font-serif font-bold text-foreground mb-12 text-center">
          Our Journey
        </h2>
        <div className="space-y-8">
          {[
            {
              year: '2010',
              title: 'The Beginning',
              description: 'Started with 50 acres of farmland and a vision to revive traditional millet farming in Karnataka.',
            },
            {
              year: '2015',
              title: 'Organic Certification',
              description: 'Achieved full organic certification and began exporting our products to neighboring states.',
            },
            {
              year: '2018',
              title: 'Direct-to-Consumer',
              description: 'Launched our online platform to connect directly with health-conscious consumers across India.',
            },
            {
              year: '2022',
              title: 'Scaling Impact',
              description: 'Expanded operations to 500+ acres and partnered with 200+ farmer families using sustainable practices.',
            },
            {
              year: '2024',
              title: 'Global Reach',
              description: 'Now serving customers worldwide and recognized as a leader in premium organic millet products.',
            },
          ].map((milestone, i) => (
            <div key={i} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold font-serif text-lg">
                  {i + 1}
                </div>
                {i < 4 && <div className="w-1 h-20 bg-accent mt-2"></div>}
              </div>
              <div className="pb-8">
                <p className="text-sm font-semibold text-accent mb-1">{milestone.year}</p>
                <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                <p className="text-muted-foreground">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-12 text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Ramesh Kumar',
                role: 'Founder & CEO',
                bio: '25+ years of experience in sustainable agriculture and organic farming.',
              },
              {
                name: 'Anjali Sharma',
                role: 'Chief Nutritionist',
                bio: 'Ph.D. in Nutrition Science, passionate about ancient grains and their health benefits.',
              },
              {
                name: 'Priya Desai',
                role: 'Head of Product',
                bio: 'Expert in food processing and quality assurance with certification credentials.',
              },
            ].map((member, i) => (
              <div key={i} className="bg-background rounded-xl p-6 border border-border text-center">
                <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Users size={48} className="text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-accent font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 className="text-4xl font-serif font-bold text-foreground mb-12 text-center">
          Our Impact
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { number: '50,000+', label: 'Happy Customers' },
            { number: '500+', label: 'Acres Cultivated' },
            { number: '200+', label: 'Partner Farmers' },
            { number: '15,000+', label: 'Tons Produced Annually' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">
                {stat.number}
              </div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Join Our Community
          </h2>
          <p className="text-lg opacity-90 mb-8 leading-relaxed">
            Be part of a movement that&apos;s transforming the way people eat, farm, and care for our planet.
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-secondary">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
