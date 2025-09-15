import React, { useEffect } from "react";

const CounsellingForm = () => {
  useEffect(() => {
    // Set minimum date to today
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("preferredDate").setAttribute("min", today);

    // Urgency level change listener
    const urgencySelect = document.getElementById("urgency");
    const urgencyColors = {
      low: "#28a745",
      medium: "#ffc107",
      high: "#fd7e14",
      crisis: "#dc3545",
    };

    const handleUrgencyChange = (e) => {
      const value = e.target.value;
      e.target.style.borderColor = urgencyColors[value] || "#e1e5e9";
      if (value === "crisis") {
        alert(
          "Crisis support detected. If this is an emergency, please call campus security immediately or visit the nearest hospital emergency department."
        );
      }
    };

    urgencySelect.addEventListener("change", handleUrgencyChange);

    return () => {
      urgencySelect.removeEventListener("change", handleUrgencyChange);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const bookingData = {};
    for (let [key, value] of formData.entries()) {
      bookingData[key] = value;
    }

    const submitBtn = e.target.querySelector(".submit-btn");
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Booking Your Session...";
    submitBtn.disabled = true;

    setTimeout(() => {
      alert(
        `Booking Confirmed!\n\nYour counselling session has been scheduled for ${bookingData.preferredDate} at ${bookingData.timeSlot}.\n\nA confirmation will be sent to your ${bookingData.contactMethod}: ${bookingData.contactInfo}\n\nBooking ID: CS-${Date.now()}\n\nIf you need to reschedule or have any questions, please contact the Student Welfare Department.`
      );

      e.target.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      console.log("Booking Data:", bookingData);
    }, 2000);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          padding: 20px;
          line-height: 1.6;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
          background: white;
          border-radius: 15px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }
        .header h1 {
          font-size: 2.2em;
          margin-bottom: 10px;
          font-weight: 300;
        }
        .header p {
          font-size: 1.1em;
          opacity: 0.9;
        }
        .form-container {
          padding: 40px;
        }
        .form-group {
          margin-bottom: 25px;
        }
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #333;
          font-size: 14px;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 12px 15px;
          border: 2px solid #e1e5e9;
          border-radius: 8px;
          font-size: 16px;
          transition: all 0.3s ease;
          background: #fafbfc;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #4facfe;
          background: white;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(79, 172, 254, 0.15);
        }
        .mentor-preference {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-top: 10px;
        }
        .mentor-option {
          position: relative;
        }
        .mentor-option input[type="radio"] {
          display: none;
        }
        .mentor-option label {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 15px;
          border: 2px solid #e1e5e9;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          background: #fafbfc;
          font-weight: 500;
        }
        .mentor-option input[type="radio"]:checked + label {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          color: white;
          border-color: #4facfe;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
        }
        .mentor-option label::before {
          content: '';
          width: 20px;
          height: 20px;
          border: 2px solid #ddd;
          border-radius: 50%;
          margin-right: 10px;
          transition: all 0.3s ease;
        }
        .mentor-option input[type="radio"]:checked + label::before {
          background: white;
          border-color: white;
          box-shadow: inset 0 0 0 4px #4facfe;
        }
        .time-slots {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 10px;
          margin-top: 10px;
        }
        .time-slot {
          position: relative;
        }
        .time-slot input[type="radio"] {
          display: none;
        }
        .time-slot label {
          display: block;
          padding: 10px;
          text-align: center;
          border: 2px solid #e1e5e9;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          background: #fafbfc;
          font-size: 14px;
        }
        .time-slot input[type="radio"]:checked + label {
          background: #4facfe;
          color: white;
          border-color: #4facfe;
          transform: translateY(-1px);
        }
        .privacy-notice {
          background: #f8f9fa;
          border-left: 4px solid #4facfe;
          padding: 20px;
          margin: 25px 0;
          border-radius: 0 8px 8px 0;
        }
        .privacy-notice h3 {
          color: #4facfe;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
        }
        .privacy-notice h3::before {
          content: '🔒';
          margin-right: 8px;
        }
        .submit-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 15px 40px;
          border: none;
          border-radius: 25px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          margin-top: 20px;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }
        .submit-btn:active {
          transform: translateY(0);
        }
        .emergency-info {
          background: #ff6b6b;
          color: white;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 25px;
          text-align: center;
        }
        .emergency-info strong {
          display: block;
          margin-bottom: 5px;
        }
        @media (max-width: 768px) {
          .mentor-preference {
            grid-template-columns: 1fr;
          }
          .time-slots {
            grid-template-columns: repeat(2, 1fr);
          }
          .form-container {
            padding: 20px;
          }
        }
      `}</style>

      <div className="container">
        <div className="header">
          <h1>Book Your Counselling Session</h1>
          <p>Confidential, Professional, and Supportive Mental Health Care</p>
        </div>

        <div className="form-container">
          <div className="emergency-info">
            <strong>Crisis Support Available 24/7</strong>
            <p>Emergency Helpline: 1800-XXX-XXXX | Campus Security: XXX-XXXX</p>
          </div>

          <form id="counsellingForm" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="studentId">
                Student ID (Optional - for appointment confirmation only)
              </label>
              <input
                type="text"
                id="studentId"
                name="studentId"
                placeholder="Enter your student ID"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contactMethod">Preferred Contact Method *</label>
              <select id="contactMethod" name="contactMethod" required>
                <option value="">Select contact method</option>
                <option value="email">Email</option>
                <option value="phone">Phone/SMS</option>
                <option value="campus-message">Campus Message System</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contactInfo">Contact Information *</label>
              <input
                type="text"
                id="contactInfo"
                name="contactInfo"
                placeholder="Email or phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Mentor Gender Preference *</label>
              <div className="mentor-preference">
                <div className="mentor-option">
                  <input
                    type="radio"
                    id="female-mentor"
                    name="mentorGender"
                    value="female"
                    required
                  />
                  <label htmlFor="female-mentor">Female Mentor</label>
                </div>
                <div className="mentor-option">
                  <input
                    type="radio"
                    id="male-mentor"
                    name="mentorGender"
                    value="male"
                    required
                  />
                  <label htmlFor="male-mentor">Male Mentor</label>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="sessionType">Session Type *</label>
              <select id="sessionType" name="sessionType" required>
                <option value="">Select session type</option>
                <option value="individual">Individual Counselling</option>
                <option value="group">Group Session</option>
                <option value="crisis">Crisis Intervention</option>
                <option value="academic">Academic Stress Support</option>
                <option value="career">Career Guidance</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="preferredDate">Preferred Date *</label>
              <input type="date" id="preferredDate" name="preferredDate" required />
            </div>

            <div className="form-group">
              <label>Preferred Time Slot *</label>
              <div className="time-slots">
                <div className="time-slot">
                  <input
                    type="radio"
                    id="time-9am"
                    name="timeSlot"
                    value="09:00"
                    required
                  />
                  <label htmlFor="time-9am">9:00 AM</label>
                </div>
                <div className="time-slot">
                  <input
                    type="radio"
                    id="time-11am"
                    name="timeSlot"
                    value="11:00"
                    required
                  />
                  <label htmlFor="time-11am">11:00 AM</label>
                </div>
                <div className="time-slot">
                  <input
                    type="radio"
                    id="time-1pm"
                    name="timeSlot"
                    value="13:00"
                    required
                  />
                  <label htmlFor="time-1pm">1:00 PM</label>
                </div>
                <div className="time-slot">
                  <input
                    type="radio"
                    id="time-3pm"
                    name="timeSlot"
                    value="15:00"
                    required
                  />
                  <label htmlFor="time-3pm">3:00 PM</label>
                </div>
                <div className="time-slot">
                  <input
                    type="radio"
                    id="time-5pm"
                    name="timeSlot"
                    value="17:00"
                    required
                  />
                  <label htmlFor="time-5pm">5:00 PM</label>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="urgency">Urgency Level *</label>
              <select id="urgency" name="urgency" required>
                <option value="">Select urgency level</option>
                <option value="low">Low - General support and guidance</option>
                <option value="medium">Medium - Experiencing some distress</option>
                <option value="high">High - Significant distress, need prompt support</option>
                <option value="crisis">Crisis - Immediate intervention needed</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="concerns">
                Brief Description of Concerns (Optional)
              </label>
              <textarea
                id="concerns"
                name="concerns"
                rows="4"
                placeholder="Share any specific concerns or what you'd like to discuss (this helps us prepare better for your session)"
              ></textarea>
            </div>

            <div className="privacy-notice">
              <h3>Your Privacy is Protected</h3>
              <p>
                All information shared is strictly confidential and follows
                professional counselling ethics. Your details will only be used to
                provide you with the best possible support and will not be shared
                without your explicit consent, except in cases where there's
                immediate risk to safety.
              </p>
            </div>

            <button type="submit" className="submit-btn">
              Book My Session
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default CounsellingForm;
