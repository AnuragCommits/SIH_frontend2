import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Calendar, Book, Users, Shield, ChevronRight, Phone, MapPin, Clock, Star } from 'lucide-react';
import ChatbotButton from '../ChatbotButton/ChatBotButton';

export default function JKMentalHealthHomepage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({
    studentsHelped: 0,
    sessionsCompleted: 0,
    resourcesAccessed: 0
  });

  const heroSlides = [
    {
      title: "Your Mental Wellness Journey Starts Here",
      subtitle: "Culturally sensitive, confidential support for J&K students",
      image: "🏔️",
      cta: "Get Support Now"
    },
    {
      title: "Break the Silence, Find Your Voice",
      subtitle: "Anonymous, judgment-free mental health assistance",
      image: "🤝",
      cta: "Chat with AI Helper"
    },
    {
      title: "Connect, Share, Heal Together",
      subtitle: "Join a community of students who understand your journey",
      image: "🌟",
      cta: "Join Peer Support"
    }
  ];

  const services = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "AI-Guided First Aid",
      description: "24/7 interactive support with personalized coping strategies and immediate crisis intervention",
      color: "bg-blue-500",
      action: "Start Chat"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Confidential Counselling",
      description: "Book appointments with licensed counsellors familiar with local cultural context",
      color: "bg-green-500",
      action: "Book Session"
    },
    {
      icon: <Book className="w-8 h-8" />,
      title: "Wellness Resources",
      description: "Curated mental health content, relaxation techniques, and educational materials",
      color: "bg-purple-500",
      action: "Explore Resources"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Peer Support Forum",
      description: "Connect with fellow students in moderated, safe discussion spaces",
      color: "bg-orange-500",
      action: "Join Community"
    }
  ];

  const quickHelp = [
    { type: "Crisis", number: "102", description: "Emergency Helpline" },
    { type: "Counselling", number: "1800-xxx-xxxx", description: "J&K Student Helpline" },
    { type: "Campus", location: "Student Wellness Center", hours: "Mon-Fri 9AM-5PM" }
  ];

  const testimonials = [
    {
      text: "This platform helped me manage my anxiety during exam season. The cultural sensitivity made all the difference.",
      author: "Final Year Student, Srinagar",
      rating: 5
    },
    {
      text: "Finding peers who understood my struggles was life-changing. I no longer feel alone.",
      author: "Second Year, Jammu University",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Animate stats counter
    const animateStats = () => {
      setStats({
        studentsHelped: Math.floor(Math.random() * 500) + 1200,
        sessionsCompleted: Math.floor(Math.random() * 200) + 800,
        resourcesAccessed: Math.floor(Math.random() * 100) + 300
      });
    };
    animateStats();
  }, []);

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 opacity-10"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="text-8xl mb-6 animate-pulse">{heroSlides[currentSlide].image}</div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            {heroSlides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {heroSlides[currentSlide].subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
              {heroSlides[currentSlide].cta}
            </button>
            <button className="border-2 border-gray-400 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
              Learn More
            </button>
          </div>
          <div className="flex justify-center mt-8 space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-blue-600 w-8' : 'bg-gray-300'
                  }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access Crisis Support */}
      <section className="py-16 bg-red-50 border-l-4 border-red-500">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-red-800 mb-4">Need Immediate Help?</h2>
            <p className="text-lg text-red-700">If you're in crisis, don't wait. Reach out now.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {quickHelp.map((help, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    {help.number ? <Phone className="w-8 h-8 text-red-600" /> : <MapPin className="w-8 h-8 text-red-600" />}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">{help.type}</h3>
                {help.number && (
                  <p className="text-2xl font-bold text-red-600 text-center mb-2">{help.number}</p>
                )}
                {help.location && (
                  <p className="text-lg font-semibold text-gray-700 text-center mb-2">{help.location}</p>
                )}
                <p className="text-sm text-gray-600 text-center">
                  {help.description || help.hours}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">{stats.studentsHelped.toLocaleString()}+</div>
              <div className="text-xl opacity-90">Students Supported</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">{stats.sessionsCompleted.toLocaleString()}+</div>
              <div className="text-xl opacity-90">Counselling Sessions</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">{stats.resourcesAccessed.toLocaleString()}+</div>
              <div className="text-xl opacity-90">Resources Accessed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Comprehensive Mental Health Support</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored for J&K students with culturally sensitive approaches and local context understanding
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <button className="flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300">
                  {service.action}
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-gray-600">Built specifically for the unique needs of J&K students</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">100% Confidential</h3>
              <p className="text-gray-600">Your privacy is our priority. All interactions are encrypted and anonymous.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Culturally Sensitive</h3>
              <p className="text-gray-600">Designed with local values, traditions, and cultural context in mind.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">24/7 Available</h3>
              <p className="text-gray-600">Support when you need it, day or night, wherever you are.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Student Voices</h2>
            <p className="text-xl text-gray-600">Real experiences from students across J&K</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">"{testimonial.text}"</p>
                <p className="text-gray-600 font-semibold">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Begin Your Wellness Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of J&K students who have taken the first step towards better mental health
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Start Free Assessment
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-300">
              Explore Resources
            </button>
          </div>
        </div>
      </section>
      <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
        <ChatbotButton/>
      </div>
    </div>
  );
}