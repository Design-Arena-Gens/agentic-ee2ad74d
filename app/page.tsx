"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share2, Send, MoreHorizontal, Bookmark, TrendingUp, Users, Briefcase } from "lucide-react";

interface Post {
  id: number;
  author: string;
  title: string;
  company: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
  saved: boolean;
}

export default function FeedPage() {
  const [sortBy, setSortBy] = useState("recent");
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: "Sarah Johnson",
      title: "Senior Product Manager",
      company: "TechCorp Inc.",
      time: "2h ago",
      content: "Excited to share that our team just launched a new feature that improves user engagement by 40%! 🚀 Big thanks to everyone who contributed to this milestone. The key was focusing on user feedback and iterating quickly. #ProductManagement #TeamWork",
      likes: 234,
      comments: 45,
      shares: 12,
      liked: false,
      saved: false,
    },
    {
      id: 2,
      author: "Michael Chen",
      title: "Software Engineer",
      company: "CloudSystems",
      time: "5h ago",
      content: "Just completed my AWS Solutions Architect certification! 🎉 The journey was challenging but incredibly rewarding. Happy to share study resources with anyone preparing for the exam. Feel free to reach out!",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
      likes: 456,
      comments: 89,
      shares: 34,
      liked: true,
      saved: false,
    },
    {
      id: 3,
      author: "Emily Rodriguez",
      title: "UX Designer",
      company: "DesignLab Studio",
      time: "1d ago",
      content: "Sharing some insights from our recent user research project. Key takeaway: Simplicity wins every time. Users don't want more features, they want better experiences. Here are 5 principles we follow:\n\n1. Clear hierarchy\n2. Consistent patterns\n3. Accessible design\n4. Fast interactions\n5. Meaningful feedback\n\n#UXDesign #UserResearch",
      likes: 789,
      comments: 123,
      shares: 56,
      liked: false,
      saved: true,
    },
    {
      id: 4,
      author: "David Park",
      title: "Marketing Director",
      company: "GrowthHub",
      time: "2d ago",
      content: "Our latest campaign achieved 250% ROI! Here's what worked:\n\n✅ Personalized content\n✅ Multi-channel approach\n✅ Data-driven decisions\n✅ A/B testing everything\n\nMarketing is equal parts art and science. Would love to hear your successful strategies!",
      likes: 567,
      comments: 78,
      shares: 23,
      liked: false,
      saved: false,
    },
  ]);

  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");

  const handleLike = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleSave = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, saved: !post.saved }
        : post
    ));
  };

  const handleCreatePost = () => {
    if (newPostContent.trim()) {
      const newPost: Post = {
        id: posts.length + 1,
        author: "You",
        title: "Professional",
        company: "Your Company",
        time: "Just now",
        content: newPostContent,
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false,
        saved: false,
      };
      setPosts([newPost, ...posts]);
      setNewPostContent("");
      setShowCreatePost(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm p-4 sticky top-6">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-xl font-bold">
                JD
              </div>
              <h3 className="font-semibold text-gray-900">John Doe</h3>
              <p className="text-sm text-gray-600">Software Engineer</p>
            </div>
            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Profile views</span>
                <span className="text-blue-600 font-semibold">142</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Post impressions</span>
                <span className="text-blue-600 font-semibold">2,341</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Connections</span>
                <span className="text-blue-600 font-semibold">487</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-6">
          {/* Create Post Card */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                JD
              </div>
              <button
                onClick={() => setShowCreatePost(true)}
                className="flex-1 text-left px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-colors"
              >
                Start a post...
              </button>
            </div>
          </div>

          {/* Create Post Modal */}
          {showCreatePost && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg max-w-xl w-full p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">Create a post</h2>
                  <button
                    onClick={() => setShowCreatePost(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="What do you want to talk about?"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[150px] resize-none"
                />
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={handleCreatePost}
                    disabled={!newPostContent.trim()}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Sort Options */}
          <div className="bg-white rounded-lg shadow-sm p-3 mb-4">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setSortBy("recent")}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  sortBy === "recent"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Recent
              </button>
              <button
                onClick={() => setSortBy("top")}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  sortBy === "top"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <TrendingUp className="w-4 h-4 inline mr-1" />
                Top
              </button>
              <button
                onClick={() => setSortBy("following")}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  sortBy === "following"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Users className="w-4 h-4 inline mr-1" />
                Following
              </button>
            </div>
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-sm">
                {/* Post Header */}
                <div className="p-4 flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                      {post.author.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{post.author}</h3>
                      <p className="text-sm text-gray-600">{post.title} at {post.company}</p>
                      <p className="text-xs text-gray-500">{post.time}</p>
                    </div>
                  </div>
                  <button className="text-gray-500 hover:text-gray-700">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>

                {/* Post Content */}
                <div className="px-4 pb-3">
                  <p className="text-gray-800 whitespace-pre-line">{post.content}</p>
                </div>

                {/* Post Image */}
                {post.image && (
                  <div className="w-full">
                    <img
                      src={post.image}
                      alt="Post content"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}

                {/* Engagement Stats */}
                <div className="px-4 py-2 flex justify-between text-sm text-gray-600 border-t">
                  <span>{post.likes} likes</span>
                  <div className="flex gap-3">
                    <span>{post.comments} comments</span>
                    <span>{post.shares} shares</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-4 py-2 flex justify-around border-t">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors ${
                      post.liked ? "text-red-600" : "text-gray-600"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${post.liked ? "fill-current" : ""}`} />
                    <span className="font-medium">Like</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-medium">Comment</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span className="font-medium">Share</span>
                  </button>
                  <button
                    onClick={() => handleSave(post.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors ${
                      post.saved ? "text-blue-600" : "text-gray-600"
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${post.saved ? "fill-current" : ""}`} />
                    <span className="font-medium">Save</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm p-4 sticky top-6">
            <h3 className="font-semibold text-gray-900 mb-4">Trending Topics</h3>
            <div className="space-y-4">
              <div className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                <p className="text-sm font-medium text-gray-900">#RemoteWork</p>
                <p className="text-xs text-gray-600">12.4K posts</p>
              </div>
              <div className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                <p className="text-sm font-medium text-gray-900">#AI</p>
                <p className="text-xs text-gray-600">28.9K posts</p>
              </div>
              <div className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                <p className="text-sm font-medium text-gray-900">#CareerGrowth</p>
                <p className="text-xs text-gray-600">8.2K posts</p>
              </div>
              <div className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                <p className="text-sm font-medium text-gray-900">#WebDevelopment</p>
                <p className="text-xs text-gray-600">15.6K posts</p>
              </div>
              <div className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                <p className="text-sm font-medium text-gray-900">#Leadership</p>
                <p className="text-xs text-gray-600">19.3K posts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
