import React from "react";
import { Heart, Users, Shield, Brain } from "lucide-react";

const About = () => (
  <div className="max-w-6xl mx-auto p-6">
    {/* Hero Section */}
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 mb-8">
      <div className="flex items-center mb-4">
        <Heart className="w-8 h-8 text-blue-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-800">
          Digital Psychological Intervention System
        </h1>
      </div>
      <p className="text-lg text-gray-600 leading-relaxed">
        A comprehensive, culturally-sensitive mental health support platform
        designed specifically for college students in India, providing
        stigma-free access to psychological resources and professional
        support.
      </p>
    </div>

    {/* Problem Statement */}
    <div className="mb-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Addressing the Mental Health Crisis in Higher Education
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-red-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-red-800 mb-3">
            Current Challenges
          </h3>
          <ul className="space-y-2 text-red-700">
            <li>• Rising anxiety, depression, and academic stress among students</li>
            <li>• Stigma preventing students from seeking help</li>
            <li>• Limited accessibility to counselling services</li>
            <li>• Lack of culturally relevant mental health resources</li>
            <li>• No systematic early detection mechanisms</li>
          </ul>
        </div>
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-green-800 mb-3">
            Our Solution
          </h3>
          <ul className="space-y-2 text-green-700">
            <li>• AI-guided first-aid psychological support</li>
            <li>• Confidential appointment booking system</li>
            <li>• Multilingual psychoeducational resources</li>
            <li>• Peer support community platform</li>
            <li>• Data-driven insights for institutional planning</li>
          </ul>
        </div>
      </div>
    </div>

    {/* Key Features */}
    <div className="mb-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Platform Features
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <Brain className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="text-lg font-semibold mb-2">AI-Powered Support</h3>
          <p className="text-gray-600">
            Intelligent chatbot providing immediate coping strategies and
            professional referrals when needed.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <Shield className="w-8 h-8 text-green-600 mb-3" />
          <h3 className="text-lg font-semibold mb-2">Complete Privacy</h3>
          <p className="text-gray-600">
            Anonymous access with secure, confidential booking for counselling
            appointments.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <Users className="w-8 h-8 text-purple-600 mb-3" />
          <h3 className="text-lg font-semibold mb-2">Peer Community</h3>
          <p className="text-gray-600">
            Moderated peer support forums with trained student volunteers for
            shared experiences.
          </p>
        </div>
      </div>
    </div>

    {/* Mission & Vision */}
    <div className="grid md:grid-cols-2 gap-8 mb-8">
      <div className="bg-blue-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-blue-800 mb-3">
          Our Mission
        </h3>
        <p className="text-blue-700">
          To provide accessible, culturally-sensitive, and stigma-free mental
          health support to college students, fostering a supportive environment
          for psychological well-being and academic success.
        </p>
      </div>
      <div className="bg-indigo-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-indigo-800 mb-3">
          Our Vision
        </h3>
        <p className="text-indigo-700">
          To create a comprehensive digital ecosystem where every student has
          immediate access to mental health resources, professional support, and
          a caring community, ultimately reducing the stigma around mental
          health in educational institutions.
        </p>
      </div>
    </div>

    {/* Ownership */}
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-xl font-semibold text-gray-800 mb-3">
        Institutional Partnership
      </h3>
      <p className="text-gray-600 mb-3">
        This initiative is collaboratively managed by:
      </p>
      <div className="flex flex-wrap gap-4">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
          Department of Student Welfare
        </span>
        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
          Department of Psychology
        </span>
        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
          Internal Quality Assurance Cell (IQAC)
        </span>
      </div>
    </div>
  </div>
);

export default About;
