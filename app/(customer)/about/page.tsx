'use client'

import Link from 'next/link'
import { Truck, Shield, Leaf, Star, Phone, Mail, MapPin, Clock, Users, Heart, Award, Sparkles } from 'lucide-react'

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

const values = [
  {
    icon: Leaf,
    title: 'Pure & Natural',
    description: '100% pure dairy products with no preservatives, additives, or adulteration. Just farm-fresh goodness.',
  },
  {
    icon: Shield,
    title: 'Quality First',
    description: 'Rigorous quality checks at every step. FSSAI certified and lab tested for your family\'s safety.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description: 'Daily doorstep delivery between 5-8 AM. Rain or shine, your fresh milk arrives on time.',
  },
  {
    icon: Heart,
    title: 'Customer Care',
    description: 'Dedicated support via WhatsApp and phone. We\'re here to ensure your complete satisfaction.',
  },
]

const team = [
  {
    name: 'Mr. Pavan Deshmukh',
    role: 'Founder & CEO',
    bio: 'Third-generation dairy farmer with 20+ years of experience in the dairy industry.',
    icon: Users,
  },
  {
    name: 'Mrs. Sunita Deshmukh',
    role: 'Quality Head',
    bio: 'Food technology graduate ensuring every product meets the highest quality standards.',
    icon: Award,
  },
  {
    name: 'Mr. Rajesh Patil',
    role: 'Operations Manager',
    bio: 'Logistics expert managing daily delivery operations across Pune with 99.9% on-time rate.',
    icon: Truck,
  },
]

const milestones = [
  { year: '2015', title: 'Started Journey', desc: 'Began with 50 daily customers in Pune' },
  { year: '2018', title: 'Expanded Range', desc: 'Added curd, ghee, and branded milk' },
  { year: '2020', title: 'Digital Launch', desc: 'Launched WhatsApp ordering & website' },
  { year: '2022', title: '1000+ Customers', desc: 'Served 1000+ happy families daily' },
  { year: '2024', title: 'New Facility', desc: 'State-of-the-art processing unit opened' },
]

export default function AboutPage() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dairy-green/10 via-milk-white to-white min-h-[60vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <span className="inline-block bg-dairy-green/10 text-dairy-green px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Delivering Freshness,<br /> Building Trust Since 2015
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl">
              From a small dairy farm to Pune's most trusted milk delivery service.
              Our journey is built on purity, quality, and the promise of fresh dairy at your doorstep every morning.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Contact Us</span>
              </a>
              <Link href="/products" className="btn-secondary">
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission & Vision</h2>
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-2xl shadow-soft border border-gray-100">
                  <div className="w-12 h-12 bg-dairy-green/10 rounded-xl flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-dairy-green" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Mission</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To provide every household in Pune with access to 100% pure, fresh, and nutritious dairy products
                    delivered reliably at their doorstep, while supporting local dairy farmers and sustainable practices.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-soft border border-gray-100">
                  <div className="w-12 h-12 bg-dairy-green/10 rounded-xl flex items-center justify-center mb-4">
                    <Star className="w-6 h-6 text-dairy-green" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Vision</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To become Maharashtra's most trusted and loved dairy brand, known for uncompromising quality,
                    ethical sourcing, and exceptional customer service that makes fresh dairy a daily delight.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1587623668604-fc2c7d85f8c7?w=600&auto=format&fit=crop&q=80"
                alt="Dairy farm"
                className="w-full rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-dairy-green rounded-xl flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Farm to Home</p>
                    <p className="text-sm text-gray-500">Direct from our partner farms</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-milk-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Core Values</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              These principles guide everything we do, from sourcing to delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-gray-100 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-dairy-green/10 rounded-2xl flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-dairy-green" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Journey</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Milestones that shaped our commitment to quality and service
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-dairy-green/20" />
            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <div key={milestone.year} className="relative flex items-start space-x-6">
                  <div className={`relative flex-shrink-0 w-16 h-16 rounded-full border-4 flex items-center justify-center ${
                    i === milestones.length - 1 ? 'bg-dairy-green border-dairy-green' : 'bg-white border-dairy-green'
                  }`}>
                    {i === milestones.length - 1 ? (
                      <Star className="w-8 h-8 text-white" />
                    ) : (
                      <span className="text-dairy-green font-bold text-xl">{milestone.year}</span>
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <p className="text-sm font-semibold text-dairy-green">{milestone.year}</p>
                    <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                    <p className="text-gray-600 mt-1">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-milk-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Meet Our Team</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Passionate individuals dedicated to bringing you the best dairy experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  <div className="w-24 h-24 bg-dairy-green/10 rounded-full flex items-center justify-center">
                    <member.icon className="w-12 h-12 text-dairy-green" />
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-dairy-green font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Detailed */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Families Choose Pavan Milk</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              More than just milk delivery - we're your daily wellness partner
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {[
                {
                  icon: Leaf,
                  title: 'Farm Fresh Every Morning',
                  desc: 'Our milk is sourced from partner farms within 50km of Pune. Milked at dawn, processed within hours, and at your doorstep by 8 AM. No long storage, no quality loss.',
                  details: ['Milk sourced daily from local farms', 'Cold chain maintained throughout', 'No preservatives or additives', 'Delivered within 12 hours of milking']
                },
                {
                  icon: Shield,
                  title: 'Uncompromising Quality Standards',
                  desc: 'Every batch undergoes 15+ quality checks including fat content, SNF, adulteration tests, and microbial analysis. FSSAI certified and lab-verified for your peace of mind.',
                  details: ['FSSAI License: 12345678901234', 'Daily lab testing', 'Adulteration-free guarantee', 'Temperature monitored transit']
                },
                {
                  icon: Users,
                  title: 'Supporting Local Farmers',
                  desc: 'We work directly with 50+ local dairy farmers, ensuring fair prices and sustainable livelihoods. Your purchase supports rural Maharashtra\'s dairy farming community.',
                  details: ['Direct procurement - no middlemen', 'Fair price to farmers', 'Technical support to farmers', 'Animal welfare standards']
                },
                {
                  icon: Award,
                  title: 'Traditional Methods, Modern Hygiene',
                  desc: 'Our ghee is made using the ancient Bilona method (hand-churned), and curd is set traditionally in clay pots. Modern hygiene standards meet time-honored techniques.',
                  details: ['Bilona method for ghee', 'Clay pot set curd', 'No machine processing', 'Authentic taste preserved']
                },
              ].map((feature, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-soft p-8 border border-gray-100">
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-dairy-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-7 h-7 text-dairy-green" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 mb-4">{feature.desc}</p>
                      <ul className="grid grid-cols-2 gap-2">
                        {feature.details.map((detail, j) => (
                          <li key={j} className="flex items-center space-x-2 text-sm text-gray-700">
                            <svg className="w-4 h-4 text-dairy-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-dairy-green to-dairy-green/80 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Ready for Fresh Milk?</h3>
                <p className="text-white/90 mb-6">Join 1000+ happy families enjoying fresh dairy daily.</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white text-dairy-green font-semibold px-6 py-3 rounded-full hover:bg-white/90 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  <span>Start Your Subscription</span>
                </a>
              </div>
              <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Our Certifications</h3>
                <div className="flex flex-wrap gap-3">
                  {['FSSAI Certified', 'ISO 22000', 'HACCP Compliant', 'Organic Option'].map((cert) => (
                    <span key={cert} className="px-4 py-2 bg-dairy-green/10 text-dairy-green rounded-full text-sm font-medium">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Experience the Difference</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Taste the freshness of farm-to-home dairy. Your first delivery is on us!
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl"
          >
            <Phone className="w-6 h-6" />
            <span>Get Your First Delivery Free</span>
          </a>
        </div>
      </section>
    </div>
  )
}