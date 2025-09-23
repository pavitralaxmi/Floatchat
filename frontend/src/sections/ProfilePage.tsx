import { useState } from 'react';
import { FaEdit, FaLinkedin, FaTwitter, FaGithub, FaGlobe, FaPlus } from 'react-icons/fa';

// Sample user data
const userData = {
  name: "Alex Johnson",
  title: "Ocean Data Scientist",
  location: "San Diego, CA",
  about: "Passionate about ocean data and visualization. Working with Argo float data to understand climate change impacts on our oceans. Experienced in data analysis, machine learning, and creating interactive visualizations.",
  profileImage: "https://via.placeholder.com/150",
  coverImage: "https://via.placeholder.com/1200x300?text=Ocean+Research",
  skills: [
    "Data Analysis", "Python", "R", "Machine Learning", 
    "Oceanography", "Climate Science", "Data Visualization", 
    "NetCDF", "GIS", "Remote Sensing"
  ],
  experience: [
    {
      id: 1,
      role: "Senior Data Scientist",
      company: "OceanTech Solutions",
      period: "2020 - Present",
      description: "Leading data analysis projects using Argo float data to track ocean temperature and salinity changes."
    },
    {
      id: 2,
      role: "Research Scientist",
      company: "Marine Research Institute",
      period: "2016 - 2020",
      description: "Conducted research on ocean currents and their impact on climate patterns."
    },
    {
      id: 3,
      role: "Data Analyst",
      company: "Climate Research Center",
      period: "2014 - 2016",
      description: "Analyzed climate data and created visualizations for research publications."
    }
  ],
  education: [
    {
      id: 1,
      degree: "Ph.D. in Oceanography",
      institution: "Scripps Institution of Oceanography",
      period: "2010 - 2014"
    },
    {
      id: 2,
      degree: "M.S. in Data Science",
      institution: "University of California, San Diego",
      period: "2008 - 2010"
    },
    {
      id: 3,
      degree: "B.S. in Environmental Science",
      institution: "University of Washington",
      period: "2004 - 2008"
    }
  ],
  publications: [
    {
      id: 1,
      title: "Tracking Ocean Temperature Changes with Argo Floats",
      journal: "Journal of Climate Science",
      year: 2022
    },
    {
      id: 2,
      title: "Machine Learning Applications in Oceanography",
      journal: "Data Science Review",
      year: 2021
    },
    {
      id: 3,
      title: "Visualizing Ocean Data: Techniques and Challenges",
      journal: "Visualization Quarterly",
      year: 2020
    }
  ],
  connections: 487
};

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  return (
    <div className="max-w-5xl mx-auto">
      {/* Cover and Profile Section */}
      <div className="relative mb-6">
        {/* Cover Image */}
        <div className="h-64 w-full bg-indigo overflow-hidden rounded-t-lg">
          <img 
            src={userData.coverImage} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Profile Image and Basic Info */}
        <div className="bg-white dark:bg-gray-800 rounded-b-lg shadow-md px-6 pb-6">
          <div className="flex flex-col md:flex-row">
            {/* Profile Image */}
            <div className="relative -mt-20 md:-mt-16 mb-4 md:mb-0 flex-shrink-0">
              <img 
                src={userData.profileImage} 
                alt={userData.name} 
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white dark:border-gray-800"
              />
              <button 
                className="absolute bottom-2 right-2 bg-indigo text-white p-2 rounded-full hover:bg-deepblue transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <FaEdit />
              </button>
            </div>
            
            {/* Basic Info */}
            <div className="md:ml-6 pt-4 md:pt-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-indigo dark:text-aqua">{userData.name}</h1>
                  <p className="text-lg text-gray-600 dark:text-gray-300">{userData.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{userData.location}</p>
                </div>
                
                <div className="mt-4 md:mt-0 flex space-x-2">
                  <button className="bg-indigo hover:bg-deepblue text-white px-4 py-2 rounded-md transition-colors">
                    Connect
                  </button>
                  <button className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-md transition-colors">
                    Message
                  </button>
                </div>
              </div>
              
              <div className="mt-4 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <span>{userData.connections} connections</span>
                <span className="mx-2">•</span>
                <div className="flex space-x-2">
                  <a href="#" className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors">
                    <FaLinkedin size={18} />
                  </a>
                  <a href="#" className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors">
                    <FaTwitter size={18} />
                  </a>
                  <a href="#" className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors">
                    <FaGithub size={18} />
                  </a>
                  <a href="#" className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors">
                    <FaGlobe size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md mb-6 overflow-x-auto">
        <div className="flex p-4 space-x-6">
          <button 
            onClick={() => setActiveSection('about')}
            className={`px-2 py-1 font-medium border-b-2 transition-colors ${
              activeSection === 'about' 
                ? 'border-indigo dark:border-aqua text-indigo dark:text-aqua' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-indigo dark:hover:text-aqua'
            }`}
          >
            About
          </button>
          <button 
            onClick={() => setActiveSection('experience')}
            className={`px-2 py-1 font-medium border-b-2 transition-colors ${
              activeSection === 'experience' 
                ? 'border-indigo dark:border-aqua text-indigo dark:text-aqua' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-indigo dark:hover:text-aqua'
            }`}
          >
            Experience
          </button>
          <button 
            onClick={() => setActiveSection('education')}
            className={`px-2 py-1 font-medium border-b-2 transition-colors ${
              activeSection === 'education' 
                ? 'border-indigo dark:border-aqua text-indigo dark:text-aqua' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-indigo dark:hover:text-aqua'
            }`}
          >
            Education
          </button>
          <button 
            onClick={() => setActiveSection('skills')}
            className={`px-2 py-1 font-medium border-b-2 transition-colors ${
              activeSection === 'skills' 
                ? 'border-indigo dark:border-aqua text-indigo dark:text-aqua' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-indigo dark:hover:text-aqua'
            }`}
          >
            Skills
          </button>
          <button 
            onClick={() => setActiveSection('publications')}
            className={`px-2 py-1 font-medium border-b-2 transition-colors ${
              activeSection === 'publications' 
                ? 'border-indigo dark:border-aqua text-indigo dark:text-aqua' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-indigo dark:hover:text-aqua'
            }`}
          >
            Publications
          </button>
        </div>
      </div>
      
      {/* Content Sections */}
      <div className="space-y-6">
        {/* About Section */}
        {activeSection === 'about' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-indigo dark:text-aqua">About</h2>
              <button 
                className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <FaEdit size={18} />
              </button>
            </div>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {userData.about}
            </p>
          </div>
        )}
        
        {/* Experience Section */}
        {activeSection === 'experience' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-indigo dark:text-aqua">Experience</h2>
              <button 
                className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <FaPlus size={18} />
              </button>
            </div>
            <div className="space-y-6">
              {userData.experience.map((exp) => (
                <div key={exp.id} className="border-b border-gray-200 dark:border-gray-700 last:border-0 pb-6 last:pb-0">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium text-gray-800 dark:text-white">{exp.role}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{exp.company}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{exp.period}</p>
                    </div>
                    <button 
                      className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                      onClick={() => setIsEditing(true)}
                    >
                      <FaEdit size={16} />
                    </button>
                  </div>
                  <p className="mt-2 text-gray-600 dark:text-gray-300">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Education Section */}
        {activeSection === 'education' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-indigo dark:text-aqua">Education</h2>
              <button 
                className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <FaPlus size={18} />
              </button>
            </div>
            <div className="space-y-6">
              {userData.education.map((edu) => (
                <div key={edu.id} className="border-b border-gray-200 dark:border-gray-700 last:border-0 pb-6 last:pb-0">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium text-gray-800 dark:text-white">{edu.degree}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{edu.institution}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{edu.period}</p>
                    </div>
                    <button 
                      className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                      onClick={() => setIsEditing(true)}
                    >
                      <FaEdit size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Skills Section */}
        {activeSection === 'skills' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-indigo dark:text-aqua">Skills</h2>
              <button 
                className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <FaPlus size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {userData.skills.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-indigo/10 dark:bg-indigo/20 text-indigo dark:text-aqua rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Publications Section */}
        {activeSection === 'publications' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-indigo dark:text-aqua">Publications</h2>
              <button 
                className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <FaPlus size={18} />
              </button>
            </div>
            <div className="space-y-6">
              {userData.publications.map((pub) => (
                <div key={pub.id} className="border-b border-gray-200 dark:border-gray-700 last:border-0 pb-6 last:pb-0">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium text-gray-800 dark:text-white">{pub.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{pub.journal}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{pub.year}</p>
                    </div>
                    <button 
                      className="text-indigo dark:text-aqua hover:text-deepblue dark:hover:text-teal transition-colors"
                      onClick={() => setIsEditing(true)}
                    >
                      <FaEdit size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;