"use client";

import { useState } from "react";
import { Search, Send, Paperclip, MoreVertical, Phone, Video, Check, CheckCheck, Image as ImageIcon } from "lucide-react";

interface Message {
  id: number;
  sender: "me" | "other";
  content: string;
  time: string;
  status: "sent" | "delivered" | "read";
  type: "text" | "image" | "file";
}

interface Chat {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isGroup: boolean;
  avatar: string;
}

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");

  const [chats, setChats] = useState<Chat[]>([
    {
      id: 1,
      name: "Sarah Johnson",
      lastMessage: "That sounds great! Let's schedule a call.",
      time: "2m ago",
      unread: 2,
      online: true,
      isGroup: false,
      avatar: "SJ",
    },
    {
      id: 2,
      name: "Product Team",
      lastMessage: "Michael: The new mockups are ready",
      time: "15m ago",
      unread: 0,
      online: false,
      isGroup: true,
      avatar: "PT",
    },
    {
      id: 3,
      name: "Alex Martinez",
      lastMessage: "Thanks for the feedback!",
      time: "1h ago",
      unread: 0,
      online: false,
      isGroup: false,
      avatar: "AM",
    },
    {
      id: 4,
      name: "Design Thinking Workshop",
      lastMessage: "You: See you all tomorrow at 10 AM",
      time: "3h ago",
      unread: 0,
      online: false,
      isGroup: true,
      avatar: "DT",
    },
    {
      id: 5,
      name: "Emily Chen",
      lastMessage: "Could you review my proposal?",
      time: "1d ago",
      unread: 1,
      online: true,
      isGroup: false,
      avatar: "EC",
    },
    {
      id: 6,
      name: "David Park",
      lastMessage: "The meeting went really well!",
      time: "2d ago",
      unread: 0,
      online: false,
      isGroup: false,
      avatar: "DP",
    },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "other",
      content: "Hey! How are you doing?",
      time: "10:30 AM",
      status: "read",
      type: "text",
    },
    {
      id: 2,
      sender: "me",
      content: "I'm doing great! Just finished the project proposal.",
      time: "10:32 AM",
      status: "read",
      type: "text",
    },
    {
      id: 3,
      sender: "other",
      content: "That's awesome! I'd love to take a look at it.",
      time: "10:35 AM",
      status: "read",
      type: "text",
    },
    {
      id: 4,
      sender: "me",
      content: "Sure! I'll send it over in a few minutes.",
      time: "10:36 AM",
      status: "read",
      type: "text",
    },
    {
      id: 5,
      sender: "other",
      content: "That sounds great! Let's schedule a call.",
      time: "10:38 AM",
      status: "delivered",
      type: "text",
    },
  ]);

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedChat) {
      const newMessage: Message = {
        id: messages.length + 1,
        sender: "me",
        content: messageInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "sent",
        type: "text",
      };
      setMessages([...messages, newMessage]);
      setMessageInput("");

      // Update chat last message
      setChats(chats.map(chat =>
        chat.id === selectedChat
          ? { ...chat, lastMessage: `You: ${messageInput}`, time: "Just now" }
          : chat
      ));
    }
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  return (
    <div className="h-[calc(100vh-80px)] max-w-7xl mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-sm h-full overflow-hidden flex">
        {/* Chat List Sidebar */}
        <div className="w-full md:w-96 border-r flex flex-col">
          {/* Search */}
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChat === chat.id ? "bg-blue-50" : ""
                }`}
              >
                <div className="flex gap-3">
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                      chat.isGroup ? "bg-gradient-to-br from-green-500 to-teal-500" : "bg-gradient-to-br from-blue-500 to-purple-500"
                    }`}>
                      {chat.avatar}
                    </div>
                    {chat.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
                      <span className="text-xs text-gray-500">{chat.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                  </div>
                  {chat.unread > 0 && (
                    <div className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                      {chat.unread}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        {selectedChat ? (
          <div className="hidden md:flex flex-1 flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                  selectedChatData?.isGroup ? "bg-gradient-to-br from-green-500 to-teal-500" : "bg-gradient-to-br from-blue-500 to-purple-500"
                }`}>
                  {selectedChatData?.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedChatData?.name}</h3>
                  <p className="text-xs text-gray-600">
                    {selectedChatData?.online ? "Online" : "Offline"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Phone className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Video className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <MoreVertical className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-xs lg:max-w-md ${message.sender === "me" ? "order-2" : "order-1"}`}>
                    <div
                      className={`rounded-2xl px-4 py-2 ${
                        message.sender === "me"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p>{message.content}</p>
                    </div>
                    <div className={`flex items-center gap-1 mt-1 text-xs text-gray-500 ${
                      message.sender === "me" ? "justify-end" : "justify-start"
                    }`}>
                      <span>{message.time}</span>
                      {message.sender === "me" && (
                        <span>
                          {message.status === "sent" && <Check className="w-3 h-3" />}
                          {message.status === "delivered" && <CheckCheck className="w-3 h-3" />}
                          {message.status === "read" && <CheckCheck className="w-3 h-3 text-blue-600" />}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2 items-center">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Paperclip className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ImageIcon className="w-5 h-5 text-gray-600" />
                </button>
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Send className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Select a conversation</h3>
              <p className="text-gray-600">Choose a chat to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
