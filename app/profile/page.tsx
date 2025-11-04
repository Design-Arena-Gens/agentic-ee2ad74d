"use client";

import { useState } from "react";
import { MapPin, Briefcase, Calendar, Edit3, Award, BookOpen, Users, TrendingUp, ExternalLink } from "lucide-react";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="space-y-4">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Cover Photo */}
          <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row gap-4 -mt-16 mb-4">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-white flex items-center justify-center text-white text-4xl font-bold">
                JD
              </div>
              <div className="flex-1 mt-16 md:mt-20">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">John Doe</h1>
                    <p className="text-lg text-gray-700">Senior Software Engineer</p>
                    <p className="text-gray-600">TechCorp Inc.</p>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit Profile
                  </button>
                </div>

                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    San Francisco, CA
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    Full-time
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined January 2020
                  </div>
                </div>

                <div className="flex gap-6 mt-4 pt-4 border-t">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">487</p>
                    <p className="text-sm text-gray-600">Connections</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">2.3K</p>
                    <p className="text-sm text-gray-600">Followers</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">142</p>
                    <p className="text-sm text-gray-600">Profile Views</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
          <p className="text-gray-700 leading-relaxed">
            Passionate software engineer with 8+ years of experience building scalable web applications.
            Specialized in React, Node.js, and cloud technologies. Love solving complex problems and
            mentoring junior developers. Always eager to learn new technologies and contribute to
            open-source projects.
          </p>
        </div>

        {/* Experience Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Experience
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded flex-shrink-0"></div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Senior Software Engineer</h3>
                <p className="text-gray-700">TechCorp Inc.</p>
                <p className="text-sm text-gray-600">Jan 2021 - Present · 4 years</p>
                <p className="text-sm text-gray-600 mt-2">San Francisco, CA · Full-time</p>
                <p className="text-gray-700 mt-3">
                  Leading development of microservices architecture. Improved system performance by 40%
                  through optimization and caching strategies. Mentoring team of 5 junior engineers.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">React</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">Node.js</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">AWS</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded flex-shrink-0"></div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Software Engineer</h3>
                <p className="text-gray-700">StartupXYZ</p>
                <p className="text-sm text-gray-600">Jun 2018 - Dec 2020 · 2.5 years</p>
                <p className="text-sm text-gray-600 mt-2">San Francisco, CA · Full-time</p>
                <p className="text-gray-700 mt-3">
                  Built core features for SaaS platform serving 10K+ users. Implemented CI/CD pipeline
                  reducing deployment time by 60%.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">JavaScript</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">Python</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">Docker</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Education
          </h2>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded flex-shrink-0"></div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Bachelor of Science in Computer Science</h3>
              <p className="text-gray-700">Stanford University</p>
              <p className="text-sm text-gray-600">2014 - 2018</p>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {["React", "Node.js", "TypeScript", "JavaScript", "Python", "AWS", "Docker", "Kubernetes",
              "GraphQL", "PostgreSQL", "MongoDB", "Git", "CI/CD", "Agile"].map((skill) => (
              <span key={skill} className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 cursor-pointer transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Certifications
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-900">AWS Solutions Architect - Professional</h3>
                <p className="text-gray-700">Amazon Web Services</p>
                <p className="text-sm text-gray-600">Issued Dec 2023</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-900">Professional Scrum Master I</h3>
                <p className="text-gray-700">Scrum.org</p>
                <p className="text-sm text-gray-600">Issued Jun 2022</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Activity Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="pb-4 border-b last:border-b-0 last:pb-0">
              <p className="text-gray-900 mb-2">
                Shared an article: "10 Best Practices for Microservices Architecture"
              </p>
              <p className="text-sm text-gray-600">2 days ago · 234 impressions</p>
            </div>
            <div className="pb-4 border-b last:border-b-0 last:pb-0">
              <p className="text-gray-900 mb-2">
                Commented on: "The Future of Web Development"
              </p>
              <p className="text-sm text-gray-600">5 days ago · 89 impressions</p>
            </div>
            <div className="pb-4 border-b last:border-b-0 last:pb-0">
              <p className="text-gray-900 mb-2">
                Posted: "Excited to share that our team just launched a new feature!"
              </p>
              <p className="text-sm text-gray-600">1 week ago · 567 impressions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
