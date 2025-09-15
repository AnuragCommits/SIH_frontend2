import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Brain, FileText, TrendingUp, Activity, AlertCircle } from 'lucide-react';

const Admin = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  // Mock data - in real app, this would come from your API
  const screeningsData = [
    { date: '2024-08-01', screenings: 45, completions: 38 },
    { date: '2024-08-08', screenings: 52, completions: 44 },
    { date: '2024-08-15', screenings: 38, completions: 32 },
    { date: '2024-08-22', screenings: 67, completions: 58 },
    { date: '2024-08-29', screenings: 73, completions: 65 },
    { date: '2024-09-05', screenings: 81, completions: 72 },
  ];

  const moodTrendsData = [
    { week: 'Week 1', anxiety: 6.2, depression: 5.8, stress: 6.5, wellbeing: 4.2 },
    { week: 'Week 2', anxiety: 5.9, depression: 5.5, stress: 6.1, wellbeing: 4.6 },
    { week: 'Week 3', anxiety: 5.6, depression: 5.2, stress: 5.8, wellbeing: 5.1 },
    { week: 'Week 4', anxiety: 5.3, depression: 4.9, stress: 5.4, wellbeing: 5.4 },
    { week: 'Week 5', anxiety: 5.1, depression: 4.6, stress: 5.1, wellbeing: 5.8 },
    { week: 'Week 6', anxiety: 4.8, depression: 4.3, stress: 4.8, wellbeing: 6.1 },
  ];

  const resourceAccessData = [
    { name: 'Anxiety Self-Help', accesses: 1247, color: '#8884d8' },
    { name: 'Mood Tracking', accesses: 956, color: '#82ca9d' },
    { name: 'Mindfulness Exercises', accesses: 743, color: '#ffc658' },
    { name: 'Cognitive Behavioral Tools', accesses: 612, color: '#ff7c7c' },
    { name: 'Crisis Resources', accesses: 234, color: '#8dd1e1' },
    { name: 'Sleep Hygiene', accesses: 189, color: '#d084d0' },
  ];

  const demographicsData = [
    { age: '18-24', count: 156 },
    { age: '25-34', count: 289 },
    { age: '35-44', count: 234 },
    { age: '45-54', count: 178 },
    { age: '55-64', count: 123 },
    { age: '65+', count: 67 },
  ];

  const interventionOutcomes = [
    { type: 'Completed Program', value: 68, color: '#10b981' },
    { type: 'In Progress', value: 24, color: '#3b82f6' },
    { type: 'Dropped Out', value: 8, color: '#ef4444' },
  ];

  const keyMetrics = [
    { title: 'Total Users', value: '2,847', change: '+12%', icon: Users, color: 'text-blue-600' },
    { title: 'Active Sessions', value: '1,234', change: '+8%', icon: Activity, color: 'text-green-600' },
    { title: 'Completed Assessments', value: '5,672', change: '+15%', icon: FileText, color: 'text-purple-600' },
    { title: 'Crisis Interventions', value: '23', change: '-5%', icon: AlertCircle, color: 'text-red-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Digital Psychological Intervention System Analytics</p>
          
          <div className="mt-4 flex gap-4">
            <select 
              value={selectedPeriod} 
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {keyMetrics.map((metric, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                  <p className={`text-sm mt-1 ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change} from last period
                  </p>
                </div>
                <div className={`p-3 rounded-full bg-gray-50`}>
                  <metric.icon className={`h-6 w-6 ${metric.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Screenings Trend */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Screening Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={screeningsData}>
                <defs>
                  <linearGradient id="screenings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="completions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="screenings"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#screenings)"
                  name="Started Screenings"
                />
                <Area
                  type="monotone"
                  dataKey="completions"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#completions)"
                  name="Completed Screenings"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Mood Trends */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Average Mood Scores (1-10 scale)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={moodTrendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 10]} stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="anxiety" stroke="#ef4444" strokeWidth={2} name="Anxiety" />
                <Line type="monotone" dataKey="depression" stroke="#f59e0b" strokeWidth={2} name="Depression" />
                <Line type="monotone" dataKey="stress" stroke="#8b5cf6" strokeWidth={2} name="Stress" />
                <Line type="monotone" dataKey="wellbeing" stroke="#10b981" strokeWidth={2} name="Well-being" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Second Row of Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Resource Access */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Accessed Resources</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={resourceAccessData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={120} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="accesses" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Demographics */}
          {/* <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">User Demographics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={demographicsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="age" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div> */}

          {/* Intervention Outcomes */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Intervention Outcomes</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={interventionOutcomes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {interventionOutcomes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [`${value}%`, 'Percentage']}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            Recent Alerts & Notifications
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">High-risk user identified</p>
                <p className="text-xs text-red-600">User ID: #2847 showed concerning responses in anxiety screening</p>
              </div>
              <span className="text-xs text-red-600">2 hours ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-yellow-800">System maintenance scheduled</p>
                <p className="text-xs text-yellow-600">Database backup scheduled for tonight at 2:00 AM</p>
              </div>
              <span className="text-xs text-yellow-600">1 day ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-green-800">Monthly report generated</p>
                <p className="text-xs text-green-600">August intervention outcomes report is ready for review</p>
              </div>
              <span className="text-xs text-green-600">2 days ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;