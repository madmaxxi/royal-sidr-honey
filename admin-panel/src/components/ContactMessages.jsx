import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mail, Reply, Trash2 } from 'lucide-react';

const ContactMessages = () => {
  const [messages] = useState([
    {
      id: 1,
      name: 'Ahmed Hassan',
      email: 'ahmed@example.com',
      subject: 'Inquiry about bulk orders',
      message: 'I am interested in purchasing Sidr honey in bulk for my restaurant. Can you provide pricing for 50kg?',
      created_at: '2024-01-15 10:30',
      is_read: false
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      subject: 'Product quality question',
      message: 'How can I verify the authenticity of your Sidr honey? Do you provide certificates?',
      created_at: '2024-01-14 15:45',
      is_read: true
    }
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
        <p className="text-gray-600">Manage customer inquiries</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Messages</CardTitle>
          <CardDescription>Customer contact form submissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {message.name.charAt(0)}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold">{message.name}</h3>
                        <Badge variant={message.is_read ? 'outline' : 'default'}>
                          {message.is_read ? 'Read' : 'New'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{message.email}</p>
                      <p className="text-sm font-medium mt-1">{message.subject}</p>
                      <p className="text-sm text-gray-700 mt-2 bg-gray-50 p-2 rounded">
                        {message.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">{message.created_at}</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-1">
                    <Button size="sm" variant="outline">
                      <Reply className="w-3 h-3 mr-1" />
                      Reply
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600">
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactMessages;

