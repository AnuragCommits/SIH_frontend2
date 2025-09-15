import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Download, Filter, AlertTriangle, TrendingUp, Users, Brain, FileText, Bell } from 'lucide-react';


const MindCareAuthorityDashboard = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCollege, setSelectedCollege] = useState('all');
  const [timeFilter, setTimeFilter] = useState('6months');

  // Sample data for J&K regions and colleges
  const regions = {
    all: "All Regions",
    jammu: "Jammu Division",
    kashmir: "Kashmir Division",
    ladakh: "Ladakh Division",
  };

  const collegesByRegion = {
    jammu: [
      "University of Jammu",
      "Government Medical College Jammu",
      "Government College for Women Jammu",
      "Shri Mata Vaishno Devi University",
      "Baba Ghulam Shah Badshah University",
    ],
    kashmir: [
      "University of Kashmir",
      "Government Medical College Srinagar",
      "NIT Srinagar",
      "Sher-e-Kashmir University",
      "Government College for Women Srinagar",
    ],
    ladakh: [
      "University of Ladakh",
      "Government Degree College Leh",
      "Government Degree College Kargil",
    ],
  };

  // === Hardcoded Mental Health Data for all Colleges ===
  const mentalHealthDataByCollege = {
    "University of Jammu": {
      summary: { total: 3200, severe: 320, moderate: 960, normal: 1920 },
      trends: [
        { month: "Mar 24", severe: 50, moderate: 150, normal: 320 },
        { month: "Apr 24", severe: 48, moderate: 145, normal: 330 },
        { month: "May 24", severe: 45, moderate: 140, normal: 340 },
        { month: "Jun 24", severe: 46, moderate: 138, normal: 345 },
        { month: "Jul 24", severe: 44, moderate: 142, normal: 350 },
        { month: "Aug 24", severe: 43, moderate: 140, normal: 355 },
      ],
      progress: { improved: 75, stable: 18, declined: 7 },
    },
    "Government Medical College Jammu": {
      summary: { total: 2500, severe: 220, moderate: 750, normal: 1530 },
      trends: [
        { month: "Mar 24", severe: 35, moderate: 120, normal: 250 },
        { month: "Apr 24", severe: 34, moderate: 118, normal: 260 },
        { month: "May 24", severe: 33, moderate: 115, normal: 270 },
        { month: "Jun 24", severe: 32, moderate: 113, normal: 280 },
        { month: "Jul 24", severe: 43, moderate: 135, normal: 285 },
        { month: "Aug 24", severe: 43, moderate: 135, normal: 290 },
      ],
      progress: { improved: 72, stable: 20, declined: 8 },
    },
    "Government College for Women Jammu": {
      summary: { total: 1600, severe: 140, moderate: 500, normal: 960 },
      trends: [
        { month: "Mar 24", severe: 22, moderate: 80, normal: 150 },
        { month: "Apr 24", severe: 21, moderate: 78, normal: 155 },
        { month: "May 24", severe: 20, moderate: 77, normal: 160 },
        { month: "Jun 24", severe: 21, moderate: 78, normal: 162 },
        { month: "Jul 24", severe: 28, moderate: 100, normal: 165 },
        { month: "Aug 24", severe: 28, moderate: 100, normal: 170 },
      ],
      progress: { improved: 70, stable: 22, declined: 8 },
    },
    "Shri Mata Vaishno Devi University": {
      summary: { total: 2100, severe: 180, moderate: 640, normal: 1280 },
      trends: [
        { month: "Mar 24", severe: 30, moderate: 110, normal: 290 },
        { month: "Apr 24", severe: 28, moderate: 105, normal: 300 },
        { month: "May 24", severe: 27, moderate: 108, normal: 310 },
        { month: "Jun 24", severe: 29, moderate: 100, normal: 320 },
        { month: "Jul 24", severe: 33, moderate: 108, normal: 329 },
        { month: "Aug 24", severe: 33, moderate: 109, normal: 331 },
      ],
      progress: { improved: 70, stable: 20, declined: 10 },
    },
    "Baba Ghulam Shah Badshah University": {
      summary: { total: 1800, severe: 160, moderate: 560, normal: 1080 },
      trends: [
        { month: "Mar 24", severe: 25, moderate: 95, normal: 280 },
        { month: "Apr 24", severe: 26, moderate: 93, normal: 285 },
        { month: "May 24", severe: 27, moderate: 94, normal: 290 },
        { month: "Jun 24", severe: 28, moderate: 96, normal: 296 },
        { month: "Jul 24", severe: 27, moderate: 92, normal: 301 },
        { month: "Aug 24", severe: 27, moderate: 90, normal: 308 },
      ],
      progress: { improved: 68, stable: 22, declined: 10 },
    },
    "University of Kashmir": {
      summary: { total: 4000, severe: 400, moderate: 1200, normal: 2400 },
      trends: [
        { month: "Mar 24", severe: 70, moderate: 200, normal: 470 },
        { month: "Apr 24", severe: 68, moderate: 195, normal: 480 },
        { month: "May 24", severe: 65, moderate: 190, normal: 495 },
        { month: "Jun 24", severe: 64, moderate: 188, normal: 498 },
        { month: "Jul 24", severe: 66, moderate: 192, normal: 502 },
        { month: "Aug 24", severe: 67, moderate: 193, normal: 505 },
      ],
      progress: { improved: 75, stable: 18, declined: 7 },
    },
    "Government Medical College Srinagar": {
      summary: { total: 2800, severe: 260, moderate: 880, normal: 1660 },
      trends: [
        { month: "Mar 24", severe: 42, moderate: 140, normal: 290 },
        { month: "Apr 24", severe: 40, moderate: 138, normal: 300 },
        { month: "May 24", severe: 39, moderate: 137, normal: 310 },
        { month: "Jun 24", severe: 41, moderate: 135, normal: 320 },
        { month: "Jul 24", severe: 48, moderate: 165, normal: 325 },
        { month: "Aug 24", severe: 50, moderate: 165, normal: 330 },
      ],
      progress: { improved: 73, stable: 19, declined: 8 },
    },
    "NIT Srinagar": {
      summary: { total: 2600, severe: 230, moderate: 800, normal: 1570 },
      trends: [
        { month: "Mar 24", severe: 36, moderate: 130, normal: 290 },
        { month: "Apr 24", severe: 35, moderate: 128, normal: 300 },
        { month: "May 24", severe: 34, moderate: 127, normal: 310 },
        { month: "Jun 24", severe: 35, moderate: 125, normal: 315 },
        { month: "Jul 24", severe: 45, moderate: 145, normal: 320 },
        { month: "Aug 24", severe: 45, moderate: 145, normal: 330 },
      ],
      progress: { improved: 72, stable: 20, declined: 8 },
    },
    "Sher-e-Kashmir University": {
      summary: { total: 2200, severe: 200, moderate: 700, normal: 1300 },
      trends: [
        { month: "Mar 24", severe: 32, moderate: 115, normal: 280 },
        { month: "Apr 24", severe: 31, moderate: 113, normal: 285 },
        { month: "May 24", severe: 30, moderate: 112, normal: 290 },
        { month: "Jun 24", severe: 31, moderate: 110, normal: 295 },
        { month: "Jul 24", severe: 38, moderate: 130, normal: 298 },
        { month: "Aug 24", severe: 38, moderate: 130, normal: 300 },
      ],
      progress: { improved: 70, stable: 21, declined: 9 },
    },
    "Government College for Women Srinagar": {
      summary: { total: 1500, severe: 130, moderate: 480, normal: 890 },
      trends: [
        { month: "Mar 24", severe: 20, moderate: 78, normal: 150 },
        { month: "Apr 24", severe: 19, moderate: 76, normal: 160 },
        { month: "May 24", severe: 19, moderate: 77, normal: 165 },
        { month: "Jun 24", severe: 20, moderate: 78, normal: 170 },
        { month: "Jul 24", severe: 26, moderate: 100, normal: 175 },
        { month: "Aug 24", severe: 26, moderate: 100, normal: 180 },
      ],
      progress: { improved: 68, stable: 23, declined: 9 },
    },
    "University of Ladakh": {
      summary: { total: 1200, severe: 110, moderate: 360, normal: 730 },
      trends: [
        { month: "Mar 24", severe: 18, moderate: 60, normal: 130 },
        { month: "Apr 24", severe: 17, moderate: 58, normal: 135 },
        { month: "May 24", severe: 17, moderate: 59, normal: 140 },
        { month: "Jun 24", severe: 18, moderate: 60, normal: 145 },
        { month: "Jul 24", severe: 20, moderate: 68, normal: 150 },
        { month: "Aug 24", severe: 20, moderate: 68, normal: 155 },
      ],
      progress: { improved: 65, stable: 25, declined: 10 },
    },
    "Government Degree College Leh": {
      summary: { total: 900, severe: 80, moderate: 280, normal: 540 },
      trends: [
        { month: "Mar 24", severe: 12, moderate: 45, normal: 95 },
        { month: "Apr 24", severe: 12, moderate: 44, normal: 100 },
        { month: "May 24", severe: 12, moderate: 45, normal: 105 },
        { month: "Jun 24", severe: 13, moderate: 46, normal: 110 },
        { month: "Jul 24", severe: 15, moderate: 52, normal: 115 },
        { month: "Aug 24", severe: 16, moderate: 53, normal: 120 },
      ],
      progress: { improved: 64, stable: 26, declined: 10 },
    },
    "Government Degree College Kargil": {
      summary: { total: 850, severe: 75, moderate: 270, normal: 505 },
      trends: [
        { month: "Mar 24", severe: 11, moderate: 42, normal: 92 },
        { month: "Apr 24", severe: 11, moderate: 42, normal: 95 },
        { month: "May 24", severe: 12, moderate: 43, normal: 98 },
        { month: "Jun 24", severe: 12, moderate: 43, normal: 100 },
        { month: "Jul 24", severe: 14, moderate: 50, normal: 102 },
        { month: "Aug 24", severe: 15, moderate: 50, normal: 105 },
      ],
      progress: { improved: 63, stable: 27, declined: 10 },
    },
  };

  // Overall J&K mental health summary (all colleges combined)
  const mentalHealthData = useMemo(() => {
    let combinedSummary = { total: 0, severe: 0, moderate: 0, normal: 0 };

    Object.values(mentalHealthDataByCollege).forEach((data) => {
      combinedSummary.total += data.summary.total;
      combinedSummary.severe += data.summary.severe;
      combinedSummary.moderate += data.summary.moderate;
      combinedSummary.normal += data.summary.normal;
    });

    return { summary: combinedSummary, trends: [], progress: {} };
  }, []);

  // Sample mental health data
  const filteredData = useMemo(() => {
    // If a specific college is selected
    if (selectedCollege !== "all" && mentalHealthDataByCollege[selectedCollege]) {
      return mentalHealthDataByCollege[selectedCollege];
    }

    // If "all" colleges in a region are selected
    if (selectedRegion !== "all") {
      const regionColleges = collegesByRegion[selectedRegion] || [];
      let combinedSummary = { total: 0, severe: 0, moderate: 0, normal: 0 };
      let combinedTrends = [];
      let combinedProgress = { improved: 0, stable: 0, declined: 0 };

      regionColleges.forEach((college) => {
        const data = mentalHealthDataByCollege[college];
        if (data) {
          // Summary
          combinedSummary.total += data.summary.total;
          combinedSummary.severe += data.summary.severe;
          combinedSummary.moderate += data.summary.moderate;
          combinedSummary.normal += data.summary.normal;

          // Trends (sum month by month)
          data.trends.forEach((monthData, idx) => {
            if (!combinedTrends[idx]) combinedTrends[idx] = { month: monthData.month, severe: 0, moderate: 0, normal: 0 };
            combinedTrends[idx].severe += monthData.severe;
            combinedTrends[idx].moderate += monthData.moderate;
            combinedTrends[idx].normal += monthData.normal;
          });

          // Progress (average percentages)
          combinedProgress.improved += data.progress.improved;
          combinedProgress.stable += data.progress.stable;
          combinedProgress.declined += data.progress.declined;
        }
      });

      const numColleges = regionColleges.length;
      if (numColleges > 0) {
        combinedProgress.improved = Math.round(combinedProgress.improved / numColleges);
        combinedProgress.stable = Math.round(combinedProgress.stable / numColleges);
        combinedProgress.declined = Math.round(combinedProgress.declined / numColleges);
      }

      return { summary: combinedSummary, trends: combinedTrends, progress: combinedProgress };
    }

    // Fallback → overall J&K data
    return mentalHealthData;
  }, [selectedRegion, selectedCollege, timeFilter]);


  const criticalAlerts = [
    { id: 1, student: 'Student ID: JMU2024789', college: 'University of Jammu', severity: 'High Risk', time: '2 hours ago' },
    { id: 2, student: 'Student ID: KU2024456', college: 'University of Kashmir', severity: 'Critical', time: '4 hours ago' },
    { id: 3, student: 'Student ID: NIT2024123', college: 'NIT Srinagar', severity: 'High Risk', time: '6 hours ago' }
  ];

  const COLORS = {
    severe: '#ef4444',
    moderate: '#f97316',
    normal: '#22c55e'
  };

  const pieData = [
    { name: "Severely Depressed", value: filteredData.summary.severe, color: COLORS.severe },
    { name: "Moderately Depressed", value: filteredData.summary.moderate, color: COLORS.moderate },
    { name: "Normal", value: filteredData.summary.normal, color: COLORS.normal }
  ];

  const availableColleges = selectedRegion === 'all'
    ? Object.values(collegesByRegion).flat()
    : collegesByRegion[selectedRegion] || [];

  const handleExport = (format) => {
    alert(`Exporting data in ${format} format...`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
  {/* Header */}
  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg p-6 md:flex md:items-center md:justify-between mb-6">
    <div className="mb-4 md:mb-0">
      <h1 className="text-3xl md:text-4xl font-extrabold">Ministry Dashboard</h1>
      <p className="text-blue-100 mt-1">Centralized Monitoring & Oversight</p>
    </div>
    <div className="flex flex-col md:flex-row md:items-center md:space-x-3 space-y-2 md:space-y-0">
      <button
        onClick={() => handleExport('CSV')}
        className="flex items-center px-5 py-2 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-100 shadow-md transition"
      >
        <Download className="w-5 h-5 mr-2" />
        Export CSV
      </button>
      <button
        onClick={() => handleExport('PDF')}
        className="flex items-center px-5 py-2 bg-white text-green-700 font-semibold rounded-lg hover:bg-gray-100 shadow-md transition"
      >
        <FileText className="w-5 h-5 mr-2" />
        Export PDF
      </button>
    </div>
  </div>

  {/* Filters */}
 <div className="bg-white rounded-xl shadow-lg p-6 transition-transform transform hover:-translate-y-2 hover:shadow-2xl">
  {/* Header */}
  <div className="flex items-center mb-5">
    <Filter className="w-6 h-6 text-gray-600 mr-3" />
    <h3 className="text-xl font-semibold text-gray-800">Filters</h3>
  </div>

  {/* Filters Grid */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    
    {/* Region Filter */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
      <select
        value={selectedRegion}
        onChange={(e) => { setSelectedRegion(e.target.value); setSelectedCollege('all'); }}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out"
      >
        {Object.entries(regions).map(([key, value]) => (
          <option key={key} value={key}>{value}</option>
        ))}
      </select>
    </div>

    {/* College Filter */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">College</label>
      <select
        value={selectedCollege}
        onChange={(e) => setSelectedCollege(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out"
      >
        <option value="all">All Colleges</option>
        {availableColleges.map((college) => (
          <option key={college} value={college}>{college}</option>
        ))}
      </select>
    </div>

    {/* Time Filter */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
      <select
        value={timeFilter}
        onChange={(e) => setTimeFilter(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out"
      >
        <option value="3months">Last 3 Months</option>
        <option value="6months">Last 6 Months</option>
        <option value="1year">Last Year</option>
      </select>
    </div>

  </div>
</div>

</div>



      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-3xl font-bold text-gray-900">{filteredData.summary.total.toLocaleString()}</p>
            </div>
            <Users className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Severely Depressed</p>
              <p className="text-3xl font-bold" style={{ color: COLORS.severe }}>
                {filteredData.summary.severe.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">
                {((filteredData.summary.severe / filteredData.summary.total) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.severe }}></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Moderately Depressed</p>
              <p className="text-3xl font-bold" style={{ color: COLORS.moderate }}>
                {filteredData.summary.moderate.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">
                {((filteredData.summary.moderate / filteredData.summary.total) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.moderate }}></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Normal</p>
              <p className="text-3xl font-bold" style={{ color: COLORS.normal }}>
                {filteredData.summary.normal.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">
                {((filteredData.summary.normal / filteredData.summary.total) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.normal }}></div>
          </div>
        </div>
      </div>

      {/* Mental Health Distribution Pie Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Mental Health Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => value.toLocaleString()} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Mental Health Trends */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Trends Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={filteredData.trends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => value.toLocaleString()} />
            <Legend />
            <Line type="monotone" dataKey="severe" name="Severe" stroke={COLORS.severe} />
            <Line type="monotone" dataKey="moderate" name="Moderate" stroke={COLORS.moderate} />
            <Line type="monotone" dataKey="normal" name="Normal" stroke={COLORS.normal} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Progress Status */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Status</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={[
                { name: 'Improved', value: filteredData.progress?.improved || 0, color: '#10b981' },
                { name: 'Stable', value: filteredData.progress?.stable || 0, color: '#3b82f6' },
                { name: 'Declined', value: filteredData.progress?.declined || 0, color: '#f43f5e' },
              ]}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
            >
              <Cell fill="#10b981" />
              <Cell fill="#3b82f6" />
              <Cell fill="#f43f5e" />
            </Pie>
            <Tooltip formatter={(value) => value.toLocaleString()} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {/* Critical Alerts */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div className="flex items-center mb-3">
          <Bell className="w-5 h-5 text-red-600 mr-2" />
          <h3 className="text-lg font-semibold text-red-900">Critical Alerts</h3>
        </div>
        <div className="space-y-2">
          {criticalAlerts.map((alert) => (
            <div key={alert.id} className="flex items-center justify-between bg-white p-3 rounded-md border border-red-200">
              <div className="flex items-center">
                <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
                <div>
                  <span className="font-medium text-red-900">{alert.student}</span>
                  <span className="text-sm text-gray-600 ml-2">({alert.college})</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-red-600">{alert.severity}</span>
                <div className="text-xs text-gray-500">{alert.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MindCareAuthorityDashboard;