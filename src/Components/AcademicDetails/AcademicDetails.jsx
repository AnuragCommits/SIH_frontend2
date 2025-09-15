import React, { useState } from 'react';
import { Upload, Save, Plus, Trash2, Calendar, BookOpen, CheckCircle, AlertCircle, User, GraduationCap } from 'lucide-react';

const StudentAcademicAdmin = () => {
  const [activeTab, setActiveTab] = useState('attendance');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [students] = useState([
    { id: '1', name: 'Mohd. Aamir', rollNo: 'CS001'},
    { id: '2', name: 'Mohd. Dishaan', rollNo: 'CS002' },
    { id: '3', name: 'Aayan Sanha', rollNo: 'CS003'},
    { id: '4', name: 'Aarzoo Pathan', rollNo: 'CS004' }
  ]);

  // Attendance State
  const [attendanceData, setAttendanceData] = useState({
    date: new Date().toISOString().split('T')[0],
    subject: '',
    status: 'present',
    totalClasses: '',
    attendedClasses: ''
  });

  // Assignment State
  const [assignmentData, setAssignmentData] = useState({
    title: '',
    subject: '',
    assignedDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    status: 'pending',
    submittedDate: '',
    grade: '',
    feedback: ''
  });

  // Academic Performance State
  const [performanceData, setPerformanceData] = useState({
    examType: '',
    subject: '',
    date: new Date().toISOString().split('T')[0],
    totalMarks: '',
    obtainedMarks: '',
    grade: '',
    rank: ''
  });

  // Behavioral Records State
  const [behavioralData, setBehavioralData] = useState({
    date: new Date().toISOString().split('T')[0],
    category: 'participation',
    description: '',
    severity: 'low',
    actionTaken: ''
  });

  // Bulk Upload State
  const [uploadFile, setUploadFile] = useState(null);

  const handleSaveRecord = (type) => {
    if (!selectedStudent) {
      alert('Please select a student first');
      return;
    }
    
    // In a real application, this would send data to your backend
    console.log(`Saving ${type} record for student:`, selectedStudent);
    alert(`${type} record saved successfully!`);
    
    // Reset form based on type
    switch(type) {
      case 'attendance':
        setAttendanceData({
          date: new Date().toISOString().split('T')[0],
          subject: '',
          status: 'present',
          totalClasses: '',
          attendedClasses: ''
        });
        break;
      case 'assignment':
        setAssignmentData({
          title: '',
          subject: '',
          assignedDate: new Date().toISOString().split('T')[0],
          dueDate: '',
          status: 'pending',
          submittedDate: '',
          grade: '',
          feedback: ''
        });
        break;
      case 'performance':
        setPerformanceData({
          examType: '',
          subject: '',
          date: new Date().toISOString().split('T')[0],
          totalMarks: '',
          obtainedMarks: '',
          grade: '',
          rank: ''
        });
        break;
      case 'behavioral':
        setBehavioralData({
          date: new Date().toISOString().split('T')[0],
          category: 'participation',
          description: '',
          severity: 'low',
          actionTaken: ''
        });
        break;
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    setUploadFile(file);
    // In a real application, you would process the file here
    console.log('File selected:', file);
  };

  const processBulkUpload = () => {
    if (!uploadFile) {
      alert('Please select a file first');
      return;
    }
    // In a real application, you would parse and process the file
    alert('Bulk upload processed successfully!');
    setUploadFile(null);
  };

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-colors ${
        activeTab === id
          ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
          : 'bg-white text-gray-600 border-2 border-gray-200 hover:bg-gray-50'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  const InputField = ({ label, type = 'text', value, onChange, options = null, required = false }) => (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {options ? (
        <select
          value={value}
          onChange={onChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required={required}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required={required}
        />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <GraduationCap className="text-blue-600" size={32} />
            <h1 className="text-3xl font-bold text-gray-900">Student Academic Records Admin</h1>
          </div>
          
          {/* Student Selection */}
          <div className="flex items-center space-x-4">
            <User className="text-gray-500" size={20} />
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="flex-1 max-w-md px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Student</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name} ({student.rollNo}) - {student.class}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <TabButton id="attendance" label="Attendance" icon={Calendar} />
            <TabButton id="assignments" label="Assignments" icon={BookOpen} />
            <TabButton id="performance" label="Performance" icon={CheckCircle} />
            <TabButton id="behavioral" label="Behavioral" icon={AlertCircle} />
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {/* Attendance Tab */}
              {activeTab === 'attendance' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
                    <Calendar className="text-blue-600" size={24} />
                    <span>Attendance Records</span>
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Date"
                      type="date"
                      value={attendanceData.date}
                      onChange={(e) => setAttendanceData({...attendanceData, date: e.target.value})}
                      required
                    />
                    <InputField
                      label="Subject"
                      value={attendanceData.subject}
                      onChange={(e) => setAttendanceData({...attendanceData, subject: e.target.value})}
                      required
                    />
                    <InputField
                      label="Status"
                      value={attendanceData.status}
                      onChange={(e) => setAttendanceData({...attendanceData, status: e.target.value})}
                      options={[
                        { value: 'present', label: 'Present' },
                        { value: 'absent', label: 'Absent' },
                        { value: 'late', label: 'Late' },
                        { value: 'excused', label: 'Excused' }
                      ]}
                      required
                    />
                    <InputField
                      label="Total Classes (This Month)"
                      type="number"
                      value={attendanceData.totalClasses}
                      onChange={(e) => setAttendanceData({...attendanceData, totalClasses: e.target.value})}
                    />
                    <InputField
                      label="Attended Classes (This Month)"
                      type="number"
                      value={attendanceData.attendedClasses}
                      onChange={(e) => setAttendanceData({...attendanceData, attendedClasses: e.target.value})}
                    />
                  </div>
                  
                  <button
                    onClick={() => handleSaveRecord('attendance')}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save size={18} />
                    <span>Save Attendance Record</span>
                  </button>
                </div>
              )}

              {/* Assignments Tab */}
              {activeTab === 'assignments' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
                    <BookOpen className="text-green-600" size={24} />
                    <span>Assignment Records</span>
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Assignment Title"
                      value={assignmentData.title}
                      onChange={(e) => setAssignmentData({...assignmentData, title: e.target.value})}
                      required
                    />
                    <InputField
                      label="Subject"
                      value={assignmentData.subject}
                      onChange={(e) => setAssignmentData({...assignmentData, subject: e.target.value})}
                      required
                    />
                    <InputField
                      label="Assigned Date"
                      type="date"
                      value={assignmentData.assignedDate}
                      onChange={(e) => setAssignmentData({...assignmentData, assignedDate: e.target.value})}
                      required
                    />
                    <InputField
                      label="Due Date"
                      type="date"
                      value={assignmentData.dueDate}
                      onChange={(e) => setAssignmentData({...assignmentData, dueDate: e.target.value})}
                      required
                    />
                    <InputField
                      label="Status"
                      value={assignmentData.status}
                      onChange={(e) => setAssignmentData({...assignmentData, status: e.target.value})}
                      options={[
                        { value: 'pending', label: 'Pending' },
                        { value: 'submitted', label: 'Submitted' },
                        { value: 'late', label: 'Late Submission' },
                        { value: 'not_submitted', label: 'Not Submitted' }
                      ]}
                      required
                    />
                    <InputField
                      label="Submitted Date"
                      type="date"
                      value={assignmentData.submittedDate}
                      onChange={(e) => setAssignmentData({...assignmentData, submittedDate: e.target.value})}
                    />
                    <InputField
                      label="Grade/Marks"
                      value={assignmentData.grade}
                      onChange={(e) => setAssignmentData({...assignmentData, grade: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Feedback</label>
                    <textarea
                      value={assignmentData.feedback}
                      onChange={(e) => setAssignmentData({...assignmentData, feedback: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="Enter feedback for the student..."
                    />
                  </div>
                  
                  <button
                    onClick={() => handleSaveRecord('assignment')}
                    className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Save size={18} />
                    <span>Save Assignment Record</span>
                  </button>
                </div>
              )}

              {/* Performance Tab */}
              {activeTab === 'performance' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
                    <CheckCircle className="text-purple-600" size={24} />
                    <span>Academic Performance</span>
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Exam Type"
                      value={performanceData.examType}
                      onChange={(e) => setPerformanceData({...performanceData, examType: e.target.value})}
                      options={[
                        { value: '', label: 'Select Exam Type' },
                        { value: 'unit_test', label: 'Unit Test' },
                        { value: 'mid_term', label: 'Mid Term' },
                        { value: 'final_exam', label: 'Final Exam' },
                        { value: 'quiz', label: 'Quiz' },
                        { value: 'project', label: 'Project' }
                      ]}
                      required
                    />
                    <InputField
                      label="Subject"
                      value={performanceData.subject}
                      onChange={(e) => setPerformanceData({...performanceData, subject: e.target.value})}
                      required
                    />
                    <InputField
                      label="Date"
                      type="date"
                      value={performanceData.date}
                      onChange={(e) => setPerformanceData({...performanceData, date: e.target.value})}
                      required
                    />
                    <InputField
                      label="Total Marks"
                      type="number"
                      value={performanceData.totalMarks}
                      onChange={(e) => setPerformanceData({...performanceData, totalMarks: e.target.value})}
                      required
                    />
                    <InputField
                      label="Obtained Marks"
                      type="number"
                      value={performanceData.obtainedMarks}
                      onChange={(e) => setPerformanceData({...performanceData, obtainedMarks: e.target.value})}
                      required
                    />
                    <InputField
                      label="Grade"
                      value={performanceData.grade}
                      onChange={(e) => setPerformanceData({...performanceData, grade: e.target.value})}
                    />
                    <InputField
                      label="Class Rank"
                      type="number"
                      value={performanceData.rank}
                      onChange={(e) => setPerformanceData({...performanceData, rank: e.target.value})}
                    />
                  </div>
                  
                  <button
                    onClick={() => handleSaveRecord('performance')}
                    className="flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Save size={18} />
                    <span>Save Performance Record</span>
                  </button>
                </div>
              )}

              {/* Behavioral Tab */}
              {activeTab === 'behavioral' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
                    <AlertCircle className="text-orange-600" size={24} />
                    <span>Behavioral Records</span>
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Date"
                      type="date"
                      value={behavioralData.date}
                      onChange={(e) => setBehavioralData({...behavioralData, date: e.target.value})}
                      required
                    />
                    <InputField
                      label="Category"
                      value={behavioralData.category}
                      onChange={(e) => setBehavioralData({...behavioralData, category: e.target.value})}
                      options={[
                        { value: 'participation', label: 'Class Participation' },
                        { value: 'discipline', label: 'Discipline Issue' },
                        { value: 'social', label: 'Social Interaction' },
                        { value: 'motivation', label: 'Motivation Level' },
                        { value: 'stress', label: 'Stress Indicators' },
                        { value: 'achievement', label: 'Achievement/Recognition' }
                      ]}
                      required
                    />
                    <InputField
                      label="Severity Level"
                      value={behavioralData.severity}
                      onChange={(e) => setBehavioralData({...behavioralData, severity: e.target.value})}
                      options={[
                        { value: 'low', label: 'Low' },
                        { value: 'medium', label: 'Medium' },
                        { value: 'high', label: 'High' },
                        { value: 'critical', label: 'Critical' }
                      ]}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={behavioralData.description}
                      onChange={(e) => setBehavioralData({...behavioralData, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="3"
                      placeholder="Describe the behavioral observation..."
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Action Taken</label>
                    <textarea
                      value={behavioralData.actionTaken}
                      onChange={(e) => setBehavioralData({...behavioralData, actionTaken: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="2"
                      placeholder="Describe any action taken or intervention..."
                    />
                  </div>
                  
                  <button
                    onClick={() => handleSaveRecord('behavioral')}
                    className="flex items-center space-x-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    <Save size={18} />
                    <span>Save Behavioral Record</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Bulk Upload */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <Upload className="text-blue-600" size={20} />
                <span>Bulk Upload</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload CSV/Excel File
                  </label>
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileUpload}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                {uploadFile && (
                  <div className="text-sm text-gray-600">
                    Selected: {uploadFile.name}
                  </div>
                )}
                
                <button
                  onClick={processBulkUpload}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Upload size={18} />
                  <span>Process Upload</span>
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Students</span>
                  <span className="font-semibold">{students.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Records Today</span>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Pending Reviews</span>
                  <span className="font-semibold text-orange-600">3</span>
                </div>
              </div>
            </div>

            {/* Mental Health Indicators */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Mental Health Indicators</h3>
              
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Low attendance patterns</p>
                <p>• Declining academic performance</p>
                <p>• Missed assignment deadlines</p>
                <p>• Behavioral changes</p>
                <p>• Social withdrawal indicators</p>
                <p>• Stress-related observations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAcademicAdmin;