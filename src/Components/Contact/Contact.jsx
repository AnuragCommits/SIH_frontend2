import React from 'react';
import { Heart, Users, Shield, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";


const Contact = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Contact & Support</h1>
        <p className="text-lg text-gray-600">
          Get in touch with our mental health support team. We're here to help you access the resources and support you need.
        </p>
      </div>

      {/* Contact Methods */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">Get in Touch</h2>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-blue-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Student Helpline</h3>
                <p className="text-gray-600 mb-1">24/7 Crisis Support: <span className="font-semibold">+91-9152987821</span></p>
                <p className="text-gray-600">Counselling Appointments: <span className="font-semibold">+91-XXXX-XXXX</span></p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Email Support</h3>
                <p className="text-gray-600 mb-1">General Inquiries: <span className="font-semibold">support@mentalhealth.edu</span></p>
                <p className="text-gray-600">Counselling Services: <span className="font-semibold">counselling@college.edu</span></p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-purple-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Campus Locations</h3>
                <p className="text-gray-600 mb-1">Student Welfare Office: Admin Block, Room 201</p>
                <p className="text-gray-600">Counselling Center: Health Center, Ground Floor</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Office Hours</h2>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg">
            <Clock className="w-8 h-8 text-blue-600 mb-4" />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-semibold">Student Welfare Office</span>
                <span className="text-blue-700">Mon-Fri: 9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Counselling Services</span>
                <span className="text-blue-700">Mon-Sat: 10:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Emergency Support</span>
                <span className="text-blue-700">24/7 Available</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Peer Support Groups</span>
                <span className="text-blue-700">Daily: 7:00 PM - 9:00 PM</span>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-green-50 p-6 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-3">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/counseling"
                className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors text-center inline-block"
              >
                Book Counselling Appointment
              </Link>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                Chat with mentor/counselor
              </button>
              <button
                onClick={() => navigate("/peersupportgroup")}
                className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition-colors"
              >
                Join Peer Support Group
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Team Information */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Our Support Team</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Heart className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Clinical Psychologists</h3>
            <p className="text-gray-600 text-sm">Licensed professionals providing individual and group therapy sessions</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Peer Counselors</h3>
            <p className="text-gray-600 text-sm">Trained student volunteers providing peer-to-peer support and guidance</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Crisis Counselors</h3>
            <p className="text-gray-600 text-sm">24/7 emergency support specialists for immediate crisis intervention</p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Frequently Asked Questions</h3>
        <div className="space-y-3">
          <details className="bg-white p-3 rounded">
            <summary className="font-semibold cursor-pointer">How confidential are the services?</summary>
            <p className="mt-2 text-gray-600 text-sm">
              All services are completely confidential. Your personal information and session details are protected under strict privacy policies.
            </p>
          </details>
          <details className="bg-white p-3 rounded">
            <summary className="font-semibold cursor-pointer">Is there a cost for counselling services?</summary>
            <p className="mt-2 text-gray-600 text-sm">
              All mental health services are provided free of cost to enrolled students as part of student welfare initiatives.
            </p>
          </details>
          <details className="bg-white p-3 rounded">
            <summary className="font-semibold cursor-pointer">How quickly can I get an appointment?</summary>
            <p className="mt-2 text-gray-600 text-sm">
              Routine appointments are typically available within 2-3 days. Emergency situations are handled immediately.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
};

export default Contact;
