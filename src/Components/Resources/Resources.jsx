import React from 'react';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { BookOpen, Globe, Download, Play, Heart } from 'lucide-react';



const Resources = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [medicalData, setMedicalData] = useState({
    bp: "",
    health: ""
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setMedicalData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Medical Details Submitted:", medicalData);
    alert("Medical details submitted successfully!");
    setShowForm(false);
    setMedicalData({ bp: "", health: "" });
  };

  const handleBookAppointment = () => {
    // Replace with navigation or modal logic
    alert('Redirecting to Book Appointment page...');
  };

  const handleJoinCircle = () => {
    // Replace with navigation or modal logic
    alert('Redirecting to Group Session page...');
  };

  return (

    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Mental Health Resources</h1>
        <p className="text-lg text-gray-600">
          Comprehensive collection of psychoeducational materials, self-help tools, and wellness resources available in multiple regional languages.
        </p>
      </div>

      {/* Quick Assessment Tools */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Self-Assessment Tools</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-red-400">
            <h3 className="font-semibold text-red-700 mb-2">Mood Check-In</h3>
            <p className="text-sm text-gray-600 mb-3">Quick self-check to see how your mood has been lately</p>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-600 transition-colors"
              onClick={() => navigate('/phq9')}
            >
              Take Assessment
            </button>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-yellow-400">
            <h3 className="font-semibold text-yellow-700 mb-2">Calm Mind Check</h3>
            <p className="text-sm text-gray-600 mb-3">Short assessment for stress and anxiety levels</p>
            <button
              className="bg-yellow-500 text-white px-4 py-2 rounded text-sm hover:bg-yellow-600 transition-colors"
              onClick={() => navigate("/gad7")}
            >
              Take Assessment
            </button>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-400">
            <h3 className="font-semibold text-blue-700 mb-2">Wellness Snapshot</h3>
            <p className="text-sm text-gray-600 mb-3">A simple look at your overall mental well-being</p>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors"
              onClick={() => navigate("/ghq")}
            >
              Take Assessment
            </button>
          </div>
        </div>
      </div>
      <div className="mt-10 bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
        <h3 className="text-xl font-semibold text-green-800 mb-3 flex items-center gap-2">
          <Heart className="w-5 h-5 text-green-600" />
          Submit Your Medical Details
        </h3>
        <p className="text-green-700 mb-3">
          Provide your recent health information for better wellness monitoring.
        </p>
        {!showForm ? (
          <button
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
            onClick={() => setShowForm(true)}
          >
            Add Medical Details
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded shadow-md mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Blood Pressure</label>
              <input
                type="text"
                name="bp"
                value={medicalData.bp}
                onChange={handleChange}
                placeholder="e.g., 120/80"
                className="mt-1 block w-full border border-gray-300 rounded p-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">General Health Condition</label>
              <textarea
                name="health"
                value={medicalData.health}
                onChange={handleChange}
                placeholder="Describe your current health status..."
                className="mt-1 block w-full border border-gray-300 rounded p-2 text-sm"
                rows="3"
                required
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Educational Resources */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Educational Resources</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg">
            <BookOpen className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="text-lg font-semibold text-green-800 mb-3">Mental Wellness Guides</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white p-3 rounded">
                <span className="text-sm">Managing Academic Stress</span>
                <div className="flex gap-2">
                  <a href="https://www.unh.edu/pacs/academic-stress-coping-strategies" target="_blank" rel="noopener noreferrer">
                    <Globe className="w-4 h-4 text-blue-500" />
                  </a>

                </div>
              </div>
              <div className="flex items-center justify-between bg-white p-3 rounded">
                <span className="text-sm">Coping with Anxiety</span>
                <div className="flex gap-2">
                  <a href="https://www.helpguide.org/mental-health/anxiety/tips-for-dealing-with-anxiety" target="_blank" rel="noopener noreferrer">
                    <Globe className="w-4 h-4 text-blue-500" />
                  </a>

                </div>
              </div>
              <div className="flex items-center justify-between bg-white p-3 rounded">
                <span className="text-sm">Building Resilience</span>
                <div className="flex gap-2">
                  <a href="https://www.mind.org.uk/information-support/types-of-mental-health-problems/stress/managing-stress-and-building-resilience/" target="_blank" rel="noopener noreferrer">
                    <Globe className="w-4 h-4 text-blue-500" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-6 rounded-lg">
            <Play className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="text-lg font-semibold text-purple-800 mb-3">Relaxation & Meditation</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white p-3 rounded">
                <span className="text-sm">10-Minute Meditation For Depression</span>
                <a href="https://youtu.be/xRxT9cOKiM8?si=HfzHGwB5WNZshLYV" target="_blank" rel="noopener noreferrer">
                  <Play className="w-4 h-4 text-green-500" /></a>
              </div>
              <div className="flex items-center justify-between bg-white p-3 rounded">
                <span className="text-sm">Progressive Muscle Relaxation</span>
                <a href="https://youtu.be/86HUcX8ZtAk?si=wrz-6kcwDhtAFDCP" target="_blank" rel="noopener noreferrer">
                  <Play className="w-4 h-4 text-green-500" /></a>
              </div>
              <div className="flex items-center justify-between bg-white p-3 rounded">
                <span className="text-sm">Mindfulness Meditation</span>
                <a href="https://youtu.be/ssss7V1_eyA?si=OHl-o_0XLFSJik9r" target="_blank" rel="noopener noreferrer">
                  <Play className="w-4 h-4 text-green-500" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* booking group discussion */}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 p-6 bg-gray-50 rounded-lg shadow-md">
        <button
          onClick={handleBookAppointment}
          className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Book Counseling
        </button>

        <button
          onClick={handleJoinCircle}
          className="bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-green-700 transition"
        >
          Let’s Talk Together     
           </button>
      </div>

      {/* Language Support */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Multi-Language Support</h2>
        <div className="bg-indigo-50 p-6 rounded-lg">
          <p className="text-indigo-700 mb-4">All resources are available in regional languages to ensure cultural relevance and accessibility:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['English', 'हिंदी', 'বাংলা', 'தமிழ்', 'తెలుగు', 'ગુજરાતી', 'मराठी', 'ಕನ್ನಡ'].map((lang, index) => (
              <div key={index} className="bg-white p-2 rounded text-center text-sm font-medium text-indigo-800">
                {lang}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Crisis Resources */}
      <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
        <h3 className="text-xl font-semibold text-red-800 mb-3">Crisis Support</h3>
        <p className="text-red-700 mb-3">If you're experiencing a mental health crisis, please reach out immediately:</p>
        <div className="flex flex-wrap gap-4">
          <div className="bg-red-100 p-3 rounded">
            <p className="font-semibold text-red-800">National Suicide Prevention</p>
            <p className="text-red-700">📞 9152987821</p>
          </div>
          <div className="bg-red-100 p-3 rounded">
            <p className="font-semibold text-red-800">iCALL Helpline</p>
            <p className="text-red-700">📞 9152987821</p>
          </div>
          <div className="bg-red-100 p-3 rounded">
            <p className="font-semibold text-red-800">Campus Emergency</p>
            <p className="text-red-700">📞 Emergency Number</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Resources;
