"use client";

import { useState } from "react";
import { Bell, UserPlus, Briefcase, MessageCircle, Heart, Share2, TrendingUp, Settings } from "lucide-react";

interface Notification {
  id: number;
  type: "connection" | "job" | "message" | "like" | "comment" | "share";
  sender: string;
  content: string;
  time: string;
  read: boolean;
  avatar: string;
}

export default function NotificationsPage() {
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "connection",
      sender: "Sarah Johnson",
      content: "accepted your connection request",
      time: "5m ago",
      read: false,
      avatar: "SJ",
    },
    {
      id: 2,
      type: "job",
      sender: "TechCorp Inc.",
      content: "posted a new job that matches your profile: Senior Software Engineer",
      time: "1h ago",
      read: false,
      avatar: "TC",
    },
    {
      id: 3,
      type: "like",
      sender: "Michael Chen",
      content: "liked your post about product management",
      time: "2h ago",
      read: true,
      avatar: "MC",
    },
    {
      id: 4,
      type: "comment",
      sender: "Emily Rodriguez",
      content: "commented on your post: Great insights!",
      time: "3h ago",
      read: true,
      avatar: "ER",
    },
    {
      id: 5,
      type: "message",
      sender: "David Park",
      content: "sent you a message",
      time: "5h ago",
      read: false,
      avatar: "DP",
    },
    {
      id: 6,
      type: "share",
      sender: "Jennifer Lee",
      content: "shared your article about remote work",
      time: "1d ago",
      read: true,
      avatar: "JL",
    },
    {
      id: 7,
      type: "connection",
      sender: "Robert Taylor",
      content: "sent you a connection request",
      time: "2d ago",
      read: true,
      avatar: "RT",
    },
    {
      id: 8,
      type: "job",
      sender: "DesignLab Studio",
      content: "Your job application for UX Designer is under review",
      time: "2d ago",
      read: true,
      avatar: "DL",
    },
  ]);

  const handleMarkAsRead = (notificationId: number) => {
    setNotifications(notifications.map(notification =>
      notification.id === notificationId
        ? { ...notification, read: true }
        : notification
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "connection":
        return <UserPlus className="w-5 h-5 text-blue-600" />;
      case "job":
        return <Briefcase className="w-5 h-5 text-green-600" />;
      case "message":
        return <MessageCircle className="w-5 h-5 text-purple-600" />;
      case "like":
        return <Heart className="w-5 h-5 text-red-600" />;
      case "comment":
        return <MessageCircle className="w-5 h-5 text-blue-600" />;
      case "share":
        return <Share2 className="w-5 h-5 text-green-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const filteredNotifications = filter === "all"
    ? notifications
    : notifications.filter(n => !n.read);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-sm">
        {/* Header */}
        <div className="p-5 border-b">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  filter === "unread"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Unread
                {unreadCount > 0 && (
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    filter === "unread" ? "bg-white text-blue-600" : "bg-blue-600 text-white"
                  }`}>
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>

            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Mark all as read
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="divide-y">
          {filteredNotifications.length === 0 ? (
            <div className="p-12 text-center">
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {filter === "unread" ? "No unread notifications" : "No notifications"}
              </h3>
              <p className="text-gray-600">
                {filter === "unread"
                  ? "You're all caught up!"
                  : "We'll notify you when something new happens"}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-5 hover:bg-gray-50 transition-colors cursor-pointer ${
                  !notification.read ? "bg-blue-50" : ""
                }`}
                onClick={() => handleMarkAsRead(notification.id)}
              >
                <div className="flex gap-4">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {notification.avatar}
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1">
                      {getIcon(notification.type)}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-gray-900">
                        <span className="font-semibold">{notification.sender}</span>
                        {" "}
                        {notification.content}
                      </p>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 ml-2 mt-2"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
