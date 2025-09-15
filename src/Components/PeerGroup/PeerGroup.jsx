import React, { useState } from "react";

const PeerSupportPlatform = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    skills: "",
    availability: "",
  });
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [newGroupTopic, setNewGroupTopic] = useState("");

  const volunteers = [
    { id: 1, name: "Aarav Sharma", expertise: "Anxiety Support", online: true },
    { id: 2, name: "Priya Verma", expertise: "Depression Peer Support", online: false },
    { id: 3, name: "Rohit Gupta", expertise: "Youth Mentorship", online: true },
  ];

  const supportGroups = [
    { id: 1, name: "Anxiety Warriors", members: 154, badge: "Active" },
    { id: 2, name: "Hope for Depression", members: 237, badge: "Trending" },
    { id: 3, name: "Student Stress Busters", members: 189, badge: "New" },
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you ${formData.fullName}! Your volunteer application has been submitted. You'll receive an email within 48 hours with next steps including training schedule and background verification requirements.`
    );
    setFormData({ fullName: "", email: "", skills: "", availability: "" });
  };

  const handleJoinGroup = (groupName) => {
    setSelectedGroup(groupName);
    alert(
      `Great! You've requested to join the ${groupName} support group. A moderator will review your request and you'll be added shortly.`
    );
  };

  const handleSuggestGroup = () => {
    if (!newGroupTopic) {
      alert("Please enter a topic before suggesting a group.");
      return;
    }
    alert(
      `Thank you for your suggestion! We'll review your request for a "${newGroupTopic}" support group and notify you once it's created.`
    );
    setNewGroupTopic("");
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case "Active":
        return "bg-green-500";
      case "Trending":
        return "bg-blue-500";
      case "New":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="p-6 space-y-5">
      {/* Volunteer Recruitment Section */}
      <section className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Volunteer Recruitment
        </h2>
        <p className="text-gray-600 mb-6">
          Join our mission as a peer supporter or mentor. Fill the form below to
          apply:
        </p>
        <form onSubmit={handleVolunteerSubmit} className="space-y-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleInputChange}
            className="w-full border rounded-lg p-3"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full border rounded-lg p-3"
            required
          />
          <textarea
            name="skills"
            placeholder="Skills / Areas of Expertise"
            value={formData.skills}
            onChange={handleInputChange}
            className="w-full border rounded-lg p-3"
            rows="3"
          />
          <select
            name="availability"
            value={formData.availability}
            onChange={handleInputChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Availability</option>
            <option value="weekday">Weekdays</option>
            <option value="weekend">Weekends</option>
            <option value="flexible">Flexible</option>
          </select>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Apply as Volunteer
          </button>
        </form>
      </section>

      {/* Peer Mentor Directory */}
      <section className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Peer Mentor Directory
        </h2>
        <ul className="space-y-4">
          {volunteers.map((volunteer) => (
            <li
              key={volunteer.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  {volunteer.name}
                </h3>
                <p className="text-gray-600">{volunteer.expertise}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    volunteer.online
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {volunteer.online ? "Online" : "Offline"}
                </span>
                <div
                  className={`w-3 h-3 rounded-full ${
                    volunteer.online ? "bg-green-400" : "bg-gray-400"
                  }`}
                ></div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Support Groups Section */}
      <section className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Support Groups
        </h2>
        <div className="space-y-4">
          {supportGroups.map((group) => (
            <div
              key={group.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div>
                <h3 className="font-semibold text-gray-800">{group.name}</h3>
                <p className="text-gray-600">{group.members} members</p>
              </div>
              <div className="flex items-center space-x-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getBadgeColor(
                    group.badge
                  )}`}
                >
                  {group.badge}
                </span>
                <button
                  onClick={() => handleJoinGroup(group.name)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Join
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <input
            type="text"
            placeholder="Suggest a new support group..."
            value={newGroupTopic}
            onChange={(e) => setNewGroupTopic(e.target.value)}
            className="w-full border rounded-lg p-3 mb-3"
          />
          <button
            onClick={handleSuggestGroup}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          >
            Suggest Group
          </button>
        </div>
      </section>
    </div>
  );
};

export default PeerSupportPlatform;
