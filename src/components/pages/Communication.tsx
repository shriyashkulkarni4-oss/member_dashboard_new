import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Textarea } from "../ui/textarea";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { MessageSquare, Bell, Send, Pin, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { toast } from "sonner@2.0.3";
import { ScrollArea } from "../ui/scroll-area";

interface Message {
  id: string;
  sender: string;
  role: string;
  message: string;
  timestamp: string;
  type: "message" | "announcement";
  pinned?: boolean;
}

interface CommunicationProps {
  groupName: string;
}

export function Communication({ groupName }: CommunicationProps) {
  const [newMessage, setNewMessage] = useState("");

  const announcements: Message[] = [
    {
      id: "1",
      sender: "Lakshmi Reddy",
      role: "President",
      message: "Reminder: Next group meeting on Sunday, Nov 11 at 2:00 PM. Please attend on time. We will discuss new loan applications and review quarterly performance.",
      timestamp: "2 days ago",
      type: "announcement",
      pinned: true
    },
    {
      id: "2",
      sender: "Meena Patel",
      role: "Treasurer",
      message: "Monthly savings collection has been completed. Thank you all for your timely contributions. Total group savings now stands at ₹6.75 Lakhs!",
      timestamp: "5 days ago",
      type: "announcement",
      pinned: false
    },
    {
      id: "3",
      sender: "Radha Sharma",
      role: "Secretary",
      message: "Financial literacy workshop scheduled for Nov 15. Special guest speaker from the bank will discuss investment options. All members are encouraged to attend.",
      timestamp: "1 week ago",
      type: "announcement",
      pinned: true
    }
  ];

  const messages: Message[] = [
    {
      id: "1",
      sender: "Anjali Kumar",
      role: "Member",
      message: "Thank you everyone for supporting my loan application last month. My tailoring business is doing well!",
      timestamp: "1 hour ago",
      type: "message"
    },
    {
      id: "2",
      sender: "Priya Singh",
      role: "Member",
      message: "Does anyone know if we can apply for a loan for home repairs? I need to fix my roof before the rainy season.",
      timestamp: "3 hours ago",
      type: "message"
    },
    {
      id: "3",
      sender: "Lakshmi Reddy",
      role: "President",
      message: "Yes Priya, home improvement is an approved loan category. You can apply during the next meeting. Bring cost estimates.",
      timestamp: "2 hours ago",
      type: "message"
    },
    {
      id: "4",
      sender: "Sunita Joshi",
      role: "Member",
      message: "Can we discuss increasing the monthly savings amount? I think we're ready to save more.",
      timestamp: "5 hours ago",
      type: "message"
    },
    {
      id: "5",
      sender: "Meena Patel",
      role: "Treasurer",
      message: "That's a great suggestion Sunita! Let's add it to the agenda for the next meeting. We'll take a group vote.",
      timestamp: "4 hours ago",
      type: "message"
    },
    {
      id: "6",
      sender: "Kavita Desai",
      role: "Member",
      message: "I completed the Financial Literacy module on budgeting. Highly recommended for everyone!",
      timestamp: "1 day ago",
      type: "message"
    },
    {
      id: "7",
      sender: "Neha Gupta",
      role: "Member",
      message: "My daughter got admission to college! Thank you all for the support over the years. This wouldn't have been possible without the group.",
      timestamp: "1 day ago",
      type: "message"
    },
    {
      id: "8",
      sender: "Geeta Nair",
      role: "Member",
      message: "Congratulations Neha! This is wonderful news! 🎉",
      timestamp: "1 day ago",
      type: "message"
    }
  ];

  const handleSendMessage = () => {
    if (!newMessage.trim()) {
      toast.error("Please enter a message");
      return;
    }
    toast.success("Message sent successfully!");
    setNewMessage("");
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "president":
        return "bg-purple-100 text-purple-800";
      case "secretary":
        return "bg-blue-100 text-blue-800";
      case "treasurer":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl text-gray-900 mb-2">Group Communication</h2>
        <p className="text-gray-600">Stay connected with {groupName} members</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unread Messages</p>
                <p className="text-2xl text-gray-900">5</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Announcements</p>
                <p className="text-2xl text-gray-900">{announcements.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Bell className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Members</p>
                <p className="text-2xl text-gray-900">12</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Communication Tabs */}
      <Tabs defaultValue="messages" className="space-y-4">
        <TabsList>
          <TabsTrigger value="messages" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Messages
          </TabsTrigger>
          <TabsTrigger value="announcements" className="gap-2">
            <Bell className="w-4 h-4" />
            Announcements
            {announcements.filter(a => a.pinned).length > 0 && (
              <Badge className="ml-2 bg-orange-100 text-orange-800">
                {announcements.filter(a => a.pinned).length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Messages Tab */}
        <TabsContent value="messages" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {/* Message Feed */}
            <Card>
              <CardHeader>
                <CardTitle>Group Discussion</CardTitle>
                <CardDescription>Chat with your group members</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <Avatar className="w-10 h-10 flex-shrink-0">
                          <AvatarFallback className="bg-teal-100 text-teal-700 text-sm">
                            {getInitials(message.sender)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-gray-900">{message.sender}</span>
                            <Badge className={`${getRoleColor(message.role)} text-xs`}>
                              {message.role}
                            </Badge>
                            <span className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="w-3 h-3" />
                              {message.timestamp}
                            </span>
                          </div>
                          <p className="text-gray-700 text-sm break-words">{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="pt-4 border-t">
                  <div className="flex gap-3">
                    <Textarea
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      rows={2}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} className="gap-2 self-end">
                      <Send className="w-4 h-4" />
                      Send
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Announcements Tab */}
        <TabsContent value="announcements" className="space-y-4">
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <Card key={announcement.id} className={announcement.pinned ? "border-orange-300 bg-orange-50/30" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-3 flex-1">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-teal-100 text-teal-700">
                          {getInitials(announcement.sender)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <CardTitle className="text-lg">{announcement.sender}</CardTitle>
                          <Badge className={getRoleColor(announcement.role)}>
                            {announcement.role}
                          </Badge>
                          {announcement.pinned && (
                            <Badge className="bg-orange-100 text-orange-800 gap-1">
                              <Pin className="w-3 h-3" />
                              Pinned
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-700">{announcement.message}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{announcement.timestamp}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Communication Guidelines */}
      <Card className="border-teal-200 bg-teal-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-teal-600" />
            Communication Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Be respectful and supportive towards all group members</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Keep discussions related to group activities and financial matters</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Check announcements regularly for important updates</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Respond to queries from fellow members when you can help</span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-600">•</span>
              <span>Share your success stories to motivate others</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
