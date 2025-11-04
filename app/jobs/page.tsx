"use client";

import { useState } from "react";
import { Search, MapPin, Briefcase, DollarSign, Clock, Bookmark, Send, Filter, Building2, TrendingUp } from "lucide-react";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  experience: string;
  posted: string;
  description: string;
  skills: string[];
  saved: boolean;
  easyApply: boolean;
}

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [jobTypeFilter, setJobTypeFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$150k - $200k",
      experience: "5-7 years",
      posted: "2 days ago",
      description: "We're looking for a Senior Software Engineer to join our growing team. You'll work on building scalable web applications and lead technical initiatives.",
      skills: ["React", "Node.js", "TypeScript", "AWS"],
      saved: false,
      easyApply: true,
    },
    {
      id: 2,
      title: "Product Designer",
      company: "DesignLab Studio",
      location: "Remote",
      type: "Full-time",
      salary: "$120k - $160k",
      experience: "3-5 years",
      posted: "1 week ago",
      description: "Join our design team to create beautiful and intuitive user experiences. You'll collaborate with product managers and engineers to bring ideas to life.",
      skills: ["Figma", "UI/UX", "Prototyping", "Design Systems"],
      saved: true,
      easyApply: true,
    },
    {
      id: 3,
      title: "Marketing Manager",
      company: "GrowthHub",
      location: "New York, NY",
      type: "Full-time",
      salary: "$100k - $140k",
      experience: "4-6 years",
      posted: "3 days ago",
      description: "Lead our marketing efforts and drive growth strategies. You'll manage campaigns, analyze metrics, and work with cross-functional teams.",
      skills: ["Digital Marketing", "SEO", "Analytics", "Content Strategy"],
      saved: false,
      easyApply: false,
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "DataInsights Co.",
      location: "Boston, MA",
      type: "Full-time",
      salary: "$130k - $170k",
      experience: "3-5 years",
      posted: "5 days ago",
      description: "Apply machine learning and statistical analysis to solve complex business problems. Work with large datasets and build predictive models.",
      skills: ["Python", "Machine Learning", "SQL", "Statistics"],
      saved: false,
      easyApply: true,
    },
    {
      id: 5,
      title: "Frontend Developer",
      company: "WebSolutions Ltd.",
      location: "Remote",
      type: "Contract",
      salary: "$80k - $110k",
      experience: "2-4 years",
      posted: "1 day ago",
      description: "Build responsive and performant web applications using modern frameworks. Collaborate with designers and backend developers.",
      skills: ["React", "JavaScript", "CSS", "HTML"],
      saved: false,
      easyApply: true,
    },
    {
      id: 6,
      title: "DevOps Engineer",
      company: "CloudSystems",
      location: "Austin, TX",
      type: "Full-time",
      salary: "$140k - $180k",
      experience: "5-7 years",
      posted: "4 days ago",
      description: "Manage cloud infrastructure and implement CI/CD pipelines. Ensure high availability and scalability of our systems.",
      skills: ["AWS", "Docker", "Kubernetes", "Terraform"],
      saved: true,
      easyApply: false,
    },
    {
      id: 7,
      title: "UX Researcher",
      company: "UserFirst Design",
      location: "Seattle, WA",
      type: "Full-time",
      salary: "$110k - $145k",
      experience: "3-5 years",
      posted: "1 week ago",
      description: "Conduct user research to inform product decisions. Plan and execute studies, analyze findings, and present insights to stakeholders.",
      skills: ["User Research", "Usability Testing", "Data Analysis", "Communication"],
      saved: false,
      easyApply: true,
    },
    {
      id: 8,
      title: "Backend Engineer",
      company: "API Solutions",
      location: "Remote",
      type: "Full-time",
      salary: "$130k - $170k",
      experience: "4-6 years",
      posted: "2 days ago",
      description: "Design and build scalable backend services and APIs. Work with microservices architecture and optimize database performance.",
      skills: ["Node.js", "PostgreSQL", "Redis", "GraphQL"],
      saved: false,
      easyApply: true,
    },
  ]);

  const handleSaveJob = (jobId: number) => {
    setJobs(jobs.map(job =>
      job.id === jobId ? { ...job, saved: !job.saved } : job
    ));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = locationFilter === "" || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesExperience = experienceFilter === "all" || job.experience.includes(experienceFilter);
    const matchesJobType = jobTypeFilter === "all" || job.type === jobTypeFilter;

    return matchesSearch && matchesLocation && matchesExperience && matchesJobType;
  });

  const recommendedJobs = jobs.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Job Preferences</h3>
            <div className="space-y-3 text-sm">
              <div>
                <label className="text-gray-600 block mb-1">Experience Level</label>
                <select
                  value={experienceFilter}
                  onChange={(e) => setExperienceFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Levels</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5-7">5-7 years</option>
                  <option value="7+">7+ years</option>
                </select>
              </div>
              <div>
                <label className="text-gray-600 block mb-1">Job Type</label>
                <select
                  value={jobTypeFilter}
                  onChange={(e) => setJobTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Popular Categories</h3>
            <div className="space-y-2 text-sm">
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors flex justify-between">
                <span>Engineering</span>
                <span className="text-gray-500">1,245</span>
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors flex justify-between">
                <span>Design</span>
                <span className="text-gray-500">432</span>
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors flex justify-between">
                <span>Marketing</span>
                <span className="text-gray-500">678</span>
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors flex justify-between">
                <span>Sales</span>
                <span className="text-gray-500">523</span>
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors flex justify-between">
                <span>Product</span>
                <span className="text-gray-500">289</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-6">
          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jobs, skills, or companies..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="Location"
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="lg:hidden px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </button>
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">{filteredJobs.length} jobs found</p>
              <select className="text-sm px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Most Recent</option>
                <option>Most Relevant</option>
                <option>Salary: High to Low</option>
                <option>Salary: Low to High</option>
              </select>
            </div>

            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                      {job.company.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg hover:text-blue-600 cursor-pointer">
                        {job.title}
                      </h3>
                      <p className="text-gray-600">{job.company}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSaveJob(job.id)}
                    className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${
                      job.saved ? "text-blue-600" : "text-gray-400"
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${job.saved ? "fill-current" : ""}`} />
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 mb-3 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {job.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    {job.salary}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {job.experience}
                  </span>
                </div>

                <p className="text-gray-700 mb-3 line-clamp-2">{job.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-3 border-t">
                  <span className="text-sm text-gray-500">Posted {job.posted}</span>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                      View Details
                    </button>
                    {job.easyApply && (
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Quick Apply
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900">Recommended for You</h3>
            </div>
            <div className="space-y-4">
              {recommendedJobs.map((job) => (
                <div key={job.id} className="pb-4 border-b last:border-b-0 last:pb-0">
                  <h4 className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer mb-1">
                    {job.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">{job.company}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    {job.location}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-sm p-5 text-white">
            <Building2 className="w-8 h-8 mb-3" />
            <h3 className="font-semibold mb-2">Get Job Alerts</h3>
            <p className="text-sm text-blue-100 mb-4">
              Receive personalized job recommendations based on your profile and preferences.
            </p>
            <button className="w-full px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
              Set Up Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
