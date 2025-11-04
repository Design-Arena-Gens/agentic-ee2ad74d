"use client";

import { useState } from "react";
import { Search, UserPlus, UserCheck, Users, Building2, MapPin, Briefcase, Filter, TrendingUp } from "lucide-react";

interface Connection {
  id: number;
  name: string;
  title: string;
  company: string;
  location: string;
  industry: string;
  mutualConnections: number;
  connected: boolean;
  avatar: string;
}

export default function NetworkPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("");
  const [activeTab, setActiveTab] = useState<"suggestions" | "connections">("suggestions");

  const [people, setPeople] = useState<Connection[]>([
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Senior Product Manager",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      industry: "Technology",
      mutualConnections: 12,
      connected: false,
      avatar: "SJ",
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Software Engineer",
      company: "CloudSystems",
      location: "Seattle, WA",
      industry: "Technology",
      mutualConnections: 8,
      connected: false,
      avatar: "MC",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "UX Designer",
      company: "DesignLab Studio",
      location: "New York, NY",
      industry: "Design",
      mutualConnections: 15,
      connected: false,
      avatar: "ER",
    },
    {
      id: 4,
      name: "David Park",
      title: "Marketing Director",
      company: "GrowthHub",
      location: "Los Angeles, CA",
      industry: "Marketing",
      mutualConnections: 6,
      connected: false,
      avatar: "DP",
    },
    {
      id: 5,
      name: "Jennifer Lee",
      title: "Data Scientist",
      company: "DataInsights Co.",
      location: "Boston, MA",
      industry: "Technology",
      mutualConnections: 10,
      connected: false,
      avatar: "JL",
    },
    {
      id: 6,
      name: "Robert Taylor",
      title: "Sales Manager",
      company: "SalesForce Pro",
      location: "Chicago, IL",
      industry: "Sales",
      mutualConnections: 4,
      connected: false,
      avatar: "RT",
    },
    {
      id: 7,
      name: "Lisa Wang",
      title: "Frontend Developer",
      company: "WebSolutions Ltd.",
      location: "Austin, TX",
      industry: "Technology",
      mutualConnections: 9,
      connected: true,
      avatar: "LW",
    },
    {
      id: 8,
      name: "James Anderson",
      title: "DevOps Engineer",
      company: "CloudSystems",
      location: "Seattle, WA",
      industry: "Technology",
      mutualConnections: 7,
      connected: true,
      avatar: "JA",
    },
  ]);

  const handleConnect = (personId: number) => {
    setPeople(people.map(person =>
      person.id === personId
        ? { ...person, connected: !person.connected }
        : person
    ));
  };

  const filteredPeople = people.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         person.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         person.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = industryFilter === "all" || person.industry === industryFilter;
    const matchesLocation = locationFilter === "" || person.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesTab = activeTab === "suggestions" ? !person.connected : person.connected;

    return matchesSearch && matchesIndustry && matchesLocation && matchesTab;
  });

  const suggestions = people.filter(p => !p.connected);
  const connections = people.filter(p => p.connected);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-4">Your Network</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Connections</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{connections.length}</span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Invitations</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">3</span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Following</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">24</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Filter By</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600 block mb-1">Industry</label>
                <select
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="all">All Industries</option>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Location</label>
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="City or state"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-6">
          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, title, or company..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-sm mb-4">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab("suggestions")}
                className={`flex-1 px-4 py-3 font-medium transition-colors ${
                  activeTab === "suggestions"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                People You May Know ({suggestions.length})
              </button>
              <button
                onClick={() => setActiveTab("connections")}
                className={`flex-1 px-4 py-3 font-medium transition-colors ${
                  activeTab === "connections"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                My Connections ({connections.length})
              </button>
            </div>
          </div>

          {/* People Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPeople.map((person) => (
              <div key={person.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {person.avatar}
                    </div>
                    <button
                      onClick={() => handleConnect(person.id)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                        person.connected
                          ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {person.connected ? (
                        <>
                          <UserCheck className="w-4 h-4" />
                          Connected
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          Connect
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="font-semibold text-gray-900 text-lg mb-1 hover:text-blue-600 cursor-pointer">
                    {person.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">{person.title}</p>
                  <p className="text-gray-500 text-sm mb-3">{person.company}</p>

                  <div className="space-y-2 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{person.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      <span>{person.industry}</span>
                    </div>
                  </div>

                  {person.mutualConnections > 0 && (
                    <div className="pt-3 border-t">
                      <p className="text-xs text-gray-600">
                        <span className="font-semibold">{person.mutualConnections}</span> mutual connections
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredPeople.length === 0 && (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900">Trending in Your Network</h3>
            </div>
            <div className="space-y-3">
              <div className="p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <p className="font-medium text-sm text-gray-900">#RemoteWork</p>
                <p className="text-xs text-gray-600">234 people talking about this</p>
              </div>
              <div className="p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <p className="font-medium text-sm text-gray-900">#CareerGrowth</p>
                <p className="text-xs text-gray-600">189 people talking about this</p>
              </div>
              <div className="p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                <p className="font-medium text-sm text-gray-900">#TechInnovation</p>
                <p className="text-xs text-gray-600">156 people talking about this</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-lg shadow-sm p-5 text-white">
            <Users className="w-8 h-8 mb-3" />
            <h3 className="font-semibold mb-2">Grow Your Network</h3>
            <p className="text-sm text-green-100 mb-4">
              Connect with professionals in your industry to expand your opportunities.
            </p>
            <button className="w-full px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-colors font-medium">
              Find People
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 mt-4">
            <h3 className="font-semibold text-gray-900 mb-3">Suggested Groups</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded flex-shrink-0"></div>
                <div>
                  <p className="font-medium text-sm text-gray-900">Tech Professionals Network</p>
                  <p className="text-xs text-gray-600">24.5K members</p>
                </div>
              </div>
              <div className="flex items-start gap-3 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded flex-shrink-0"></div>
                <div>
                  <p className="font-medium text-sm text-gray-900">Product Management Hub</p>
                  <p className="text-xs text-gray-600">18.2K members</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
