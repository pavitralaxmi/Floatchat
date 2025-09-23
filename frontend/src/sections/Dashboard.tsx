import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChartLine, FaChartBar, FaChartPie, FaMapMarkerAlt, FaRobot, FaTemperatureHigh, FaWater } from 'react-icons/fa';
// Import the image directly
import argoMapImage from "../../assets/argo-map.jpg";

// Sample data for visualizations
const argoData = {
  activeFloats: 3794,
  countriesInvolved: 31,
  profilesCollected: 2453267,
  deploymentsByYear: [
    { year: '2018', count: 800 },
    { year: '2019', count: 850 },
    { year: '2020', count: 780 },
    { year: '2021', count: 820 },
    { year: '2022', count: 890 },
    { year: '2023', count: 910 }
  ],
  oceanCoverage: [
    { ocean: 'Pacific', percentage: 40 },
    { ocean: 'Atlantic', percentage: 30 },
    { ocean: 'Indian', percentage: 20 },
    { ocean: 'Southern', percentage: 10 }
  ],
  dataTypes: [
    { type: 'Temperature', count: 2453267 },
    { type: 'Salinity', count: 2453267 },
    { type: 'Pressure', count: 2453267 },
    { type: 'Oxygen', count: 1245789 },
    { type: 'pH', count: 876543 },
    { type: 'Chlorophyll', count: 654321 }
  ]
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Simple bar chart component
  const BarChart = ({ data, title }: { data: any[], title: string }) => (
    <div className="h-64 flex items-end space-x-2 mt-4">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div 
            className="w-full bg-teal hover:bg-aqua transition-colors rounded-t-md" 
            style={{ height: `${(item.count / 1000) * 100}%` }}
          ></div>
          <span className="text-xs mt-2 text-gray-600 dark:text-gray-300">{item.year}</span>
        </div>
      ))}
    </div>
  );

  // Simple pie chart component
  const PieChart = ({ data }: { data: any[] }) => (
    <div className="relative h-64 w-64 mx-auto mt-4">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {data.map((item, index) => {
          const colors = ['#1E3A8A', '#0F5F73', '#2EC4B6', '#3EDBF0'];
          const startAngle = index > 0 
            ? data.slice(0, index).reduce((sum, d) => sum + d.percentage, 0) * 3.6 
            : 0;
          const endAngle = startAngle + item.percentage * 3.6;
          
          // Convert angles to coordinates
          const x1 = 50 + 40 * Math.cos(Math.PI * startAngle / 180);
          const y1 = 50 + 40 * Math.sin(Math.PI * startAngle / 180);
          const x2 = 50 + 40 * Math.cos(Math.PI * endAngle / 180);
          const y2 = 50 + 40 * Math.sin(Math.PI * endAngle / 180);
          
          // Determine if the arc should be drawn as a large arc
          const largeArcFlag = item.percentage > 50 ? 1 : 0;
          
          return (
            <path 
              key={index}
              d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
              fill={colors[index % colors.length]}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-medium text-gray-800 dark:text-white">Ocean Coverage</span>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-indigo dark:text-aqua">Argo Network Dashboard</h1>
        <div className="flex space-x-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-md ${
              activeTab === 'overview' 
                ? 'bg-indigo text-white' 
                : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white'
            }`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('deployments')}
            className={`px-4 py-2 rounded-md ${
              activeTab === 'deployments' 
                ? 'bg-indigo text-white' 
                : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white'
            }`}
          >
            Deployments
          </button>
          <button 
            onClick={() => setActiveTab('data')}
            className={`px-4 py-2 rounded-md ${
              activeTab === 'data' 
                ? 'bg-indigo text-white' 
                : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white'
            }`}
          >
            Data Collection
          </button>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Active Floats</p>
              <h3 className="text-2xl font-bold text-indigo dark:text-aqua">{argoData.activeFloats.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-indigo/10 rounded-full">
              <FaRobot className="text-2xl text-indigo dark:text-aqua" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Countries</p>
              <h3 className="text-2xl font-bold text-indigo dark:text-aqua">{argoData.countriesInvolved}</h3>
            </div>
            <div className="p-3 bg-indigo/10 rounded-full">
              <FaMapMarkerAlt className="text-2xl text-indigo dark:text-aqua" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Profiles Collected</p>
              <h3 className="text-2xl font-bold text-indigo dark:text-aqua">{argoData.profilesCollected.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-indigo/10 rounded-full">
              <FaChartLine className="text-2xl text-indigo dark:text-aqua" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Data Types</p>
              <h3 className="text-2xl font-bold text-indigo dark:text-aqua">{argoData.dataTypes.length}</h3>
            </div>
            <div className="p-3 bg-indigo/10 rounded-full">
              <FaTemperatureHigh className="text-2xl text-indigo dark:text-aqua" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-indigo dark:text-aqua mb-4">Interactive Map</h2>
            <div className="w-full rounded-md overflow-hidden" style={{ height: '300px' }}>
              <img 
                src={argoMapImage}
                alt="ARGO Float Distribution Map" 
                className="w-full h-full object-contain"
                style={{ maxHeight: '300px' }}
              />
            </div>
            <div className="mt-0">
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Map showing:</strong> ARGO float distribution around Indian Ocean
              </p>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                <strong>Data points:</strong> Red markers indicate active float positions
              </p>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                <strong>Date:</strong> August 22, 2025
              </p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-indigo dark:text-aqua mb-4">Ocean Coverage</h2>
            <PieChart data={argoData.oceanCoverage} />
            <div className="mt-4 grid grid-cols-2 gap-2">
              {argoData.oceanCoverage.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ 
                    backgroundColor: ['#1E3A8A', '#0F5F73', '#2EC4B6', '#3EDBF0'][index % 4] 
                  }}></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">{item.ocean} ({item.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {activeTab === 'deployments' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-indigo dark:text-aqua mb-4">Yearly Deployments</h2>
          <BarChart data={argoData.deploymentsByYear} title="Deployments by Year" />
          <div className="mt-6">
            <h3 className="font-medium text-gray-800 dark:text-white mb-2">Deployment Trends</h3>
            <p className="text-gray-600 dark:text-gray-300">
              The Argo program has maintained consistent deployment rates over the past 6 years, 
              with a slight increase in 2022-2023. This ensures the network continues to provide 
              comprehensive global coverage for ocean monitoring.
            </p>
          </div>
        </div>
      )}
      
      {activeTab === 'data' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-indigo dark:text-aqua mb-4">Data Collection by Type</h2>
            <div className="space-y-4 mt-6">
              {argoData.dataTypes.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.type}</span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {(item.count / argoData.profilesCollected * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div 
                      className="bg-indigo dark:bg-aqua h-2.5 rounded-full" 
                      style={{ width: `${(item.count / argoData.profilesCollected * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-indigo dark:text-aqua mb-4">Data Quality Metrics</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <FaWater className="text-2xl text-indigo dark:text-aqua" />
                </div>
                <h3 className="text-center font-medium text-gray-800 dark:text-white">Temperature</h3>
                <p className="text-center text-2xl font-bold text-indigo dark:text-aqua">99.7%</p>
                <p className="text-center text-xs text-gray-500 dark:text-gray-400">Accuracy Rate</p>
              </div>
              
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <FaWater className="text-2xl text-indigo dark:text-aqua" />
                </div>
                <h3 className="text-center font-medium text-gray-800 dark:text-white">Salinity</h3>
                <p className="text-center text-2xl font-bold text-indigo dark:text-aqua">98.5%</p>
                <p className="text-center text-xs text-gray-500 dark:text-gray-400">Accuracy Rate</p>
              </div>
              
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <FaWater className="text-2xl text-indigo dark:text-aqua" />
                </div>
                <h3 className="text-center font-medium text-gray-800 dark:text-white">Pressure</h3>
                <p className="text-center text-2xl font-bold text-indigo dark:text-aqua">99.9%</p>
                <p className="text-center text-xs text-gray-500 dark:text-gray-400">Accuracy Rate</p>
              </div>
              
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <FaWater className="text-2xl text-indigo dark:text-aqua" />
                </div>
                <h3 className="text-center font-medium text-gray-800 dark:text-white">Oxygen</h3>
                <p className="text-center text-2xl font-bold text-indigo dark:text-aqua">97.2%</p>
                <p className="text-center text-xs text-gray-500 dark:text-gray-400">Accuracy Rate</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;