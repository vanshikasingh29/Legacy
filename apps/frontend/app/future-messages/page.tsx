'use client';

import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import {
  Mail, Plus, Lock, Unlock, Clock, Send, Calendar, User,
  ChevronRight, Gift, Heart, Key, Timer, Sparkles, AlertCircle
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn, formatDate, getCountdown } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const mockFutureMessages = [
  { id: '1', recipientName: 'Emma Johnson', recipient: 'emma@email.com', subject: 'On Your 21st Birthday', messageText: 'My dearest Emma,\n\nAs you read this on your 21st birthday, know that I wanted to be among the first to wish you well. I hope you know how proud I am of the person you\'ve become...\n\nWith all my love,\nDad', unlockDate: '2039-04-22', status: 'locked', mediaUrl: null },
  { id: '2', recipientName: 'Sarah Johnson', recipient: 'sarah@email.com', subject: 'Our 25th Anniversary', messageText: 'My beautiful Sarah,\n\nIf you\'re reading this, we\'ve made it to our silver anniversary. I wanted to capture something in this moment that transcends time...', unlockDate: '2041-07-08', status: 'locked', mediaUrl: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg' },
  { id: '3', recipientName: 'Sarah Johnson', recipient: 'sarah@email.com', subject: 'Our Wedding Day - A Time Capsule', messageText: 'The day we said "I do" was just the beginning. I\'m writing this from our honeymoon suite...', unlockDate: '2018-07-08', status: 'unlocked', mediaUrl: null },
  { id: '4', recipientName: 'Grandchildren', recipient: 'future@family.com', subject: 'A Message From the Past', messageText: 'To my future grandchildren,\n\nI write this not knowing your names, your faces, or what wonders the world holds when you read this...', unlockDate: '2050-01-01', status: 'locked', mediaUrl: null },
  { id: '5', recipientName: 'Myself', recipient: 'me@email.com', subject: 'Open in 10 Years', messageText: 'Dear future me,\n\nI hope this letter finds you well. I\'m 34 as I write this, filled with dreams and fears...', unlockDate: '2034-09-15', status: 'locked', mediaUrl: null },
];

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  isExpired: boolean;
}

export default function FutureMessagesPage() {
  const [messages, setMessages] = useState(mockFutureMessages);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [countdowns, setCountdowns] = useState<Record<string, CountdownTime>>({});
  const [filterStatus, setFilterStatus] = useState<'all' | 'locked' | 'unlocked'>('all');

  // Update countdowns every minute
  useEffect(() => {
    const interval = setInterval(() => {
      const newCountdowns: Record<string, CountdownTime> = {};
      messages.forEach((msg) => {
        newCountdowns[msg.id] = getCountdown(msg.unlockDate);
      });
      setCountdowns(newCountdowns);
    }, 1000);

    // Initial set
    const initialCountdowns: Record<string, CountdownTime> = {};
    messages.forEach((msg) => {
      initialCountdowns[msg.id] = getCountdown(msg.unlockDate);
    });
    setCountdowns(initialCountdowns);

    return () => clearInterval(interval);
  }, [messages]);

  const filteredMessages = messages.filter((msg) => {
    if (filterStatus === 'all') return true;
    return msg.status === filterStatus;
  });

  const lockedCount = messages.filter((m) => m.status === 'locked').length;
  const unlockedCount = messages.filter((m) => m.status === 'unlocked').length;

  const [newMessage, setNewMessage] = useState({
    recipientName: '',
    recipient: '',
    subject: '',
    messageText: '',
    unlockDate: '',
  });

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-[280px] flex-1">
        <Header />

        <div className="p-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-display font-semibold text-ink flex items-center gap-3">
                  <Mail className="w-8 h-8 text-memory-500" />
                  Future Messages
                </h1>
                <p className="text-muted-foreground mt-1">
                  Time capsules for your loved ones
                </p>
              </div>
              <Button
                className="bg-memory-500 hover:bg-memory-600 text-white"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus className="mr-2 w-4 h-4" />
                Create Message
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <Card className="legacy-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-memory-100 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-memory-600" />
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-ink">{messages.length}</p>
                    <p className="text-sm text-muted-foreground">Total Messages</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="legacy-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-legacy-100 flex items-center justify-center">
                    <Lock className="w-6 h-6 text-legacy-600" />
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-ink">{lockedCount}</p>
                    <p className="text-sm text-muted-foreground">Locked</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="legacy-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-heritage-100 flex items-center justify-center">
                    <Unlock className="w-6 h-6 text-heritage-600" />
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-ink">{unlockedCount}</p>
                    <p className="text-sm text-muted-foreground">Unlocked</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={filterStatus === 'all' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('all')}
              className={filterStatus === 'all' ? 'bg-memory-500 hover:bg-memory-600' : ''}
            >
              All
            </Button>
            <Button
              variant={filterStatus === 'locked' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('locked')}
              className={filterStatus === 'locked' ? 'bg-legacy-500 hover:bg-legacy-600' : ''}
            >
              <Lock className="mr-2 w-4 h-4" />
              Locked
            </Button>
            <Button
              variant={filterStatus === 'unlocked' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('unlocked')}
              className={filterStatus === 'unlocked' ? 'bg-heritage-500 hover:bg-heritage-600' : ''}
            >
              <Unlock className="mr-2 w-4 h-4" />
              Unlocked
            </Button>
          </div>

          {/* Messages Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMessages.map((message, index) => {
                const countdown = countdowns[message.id] || { days: 0, hours: 0, minutes: 0, isExpired: false };
                const isLocked = message.status === 'locked' && !countdown.isExpired;

                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className={cn(
                        'legacy-card overflow-hidden transition-all duration-300 cursor-pointer',
                        isLocked && 'bg-gradient-to-br from-legacy-50/50 to-memory-50/30 border-legacy-200'
                      )}
                      onClick={() => setSelectedMessage(message)}
                    >
                      {/* Card Header */}
                      <div className={cn(
                        'p-4 border-b',
                        isLocked ? 'bg-gradient-to-r from-legacy-100/50 to-memory-50/50' : 'bg-heritage-50'
                      )}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className={cn(
                              'w-10 h-10 rounded-xl flex items-center justify-center shadow-md',
                              isLocked ? 'bg-legacy-200' : 'bg-heritage-200'
                            )}>
                              {isLocked ? (
                                <Lock className="w-5 h-5 text-legacy-700" />
                              ) : (
                                <Unlock className="w-5 h-5 text-heritage-700" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-medium text-ink">{message.subject}</p>
                                <Badge variant="outline" className={cn(
                                  'text-xs capitalize',
                                  isLocked ? 'border-legacy-300 text-legacy-700' : 'border-heritage-300 text-heritage-700'
                                )}>
                                  {message.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                                <User className="w-3 h-3" />
                                To: {message.recipientName}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <CardContent className="p-4">
                        {/* Countdown Timer for locked messages */}
                        {isLocked && (
                          <div className="mb-4 p-4 rounded-xl bg-white/50 border border-legacy-100">
                            <div className="flex items-center gap-2 mb-2">
                              <Timer className="w-4 h-4 text-legacy-600" />
                              <span className="text-sm font-medium text-legacy-700">Time Until Unlock</span>
                            </div>
                            <div className="grid grid-cols-3 gap-3 text-center">
                              <div className="p-2 rounded-lg bg-legacy-50">
                                <p className="text-2xl font-semibold text-legacy-600">{countdown.days}</p>
                                <p className="text-xs text-legacy-500">Days</p>
                              </div>
                              <div className="p-2 rounded-lg bg-legacy-50">
                                <p className="text-2xl font-semibold text-legacy-600">{countdown.hours}</p>
                                <p className="text-xs text-legacy-500">Hours</p>
                              </div>
                              <div className="p-2 rounded-lg bg-legacy-50">
                                <p className="text-2xl font-semibold text-legacy-600">{countdown.minutes}</p>
                                <p className="text-xs text-legacy-500">Minutes</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Message Preview */}
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                          {isLocked ? (
                            <span className="flex items-center gap-2 text-legacy-600">
                              <Key className="w-4 h-4" />
                              This message is sealed until {formatDate(message.unlockDate, 'MMMM d, yyyy')}
                            </span>
                          ) : (
                            message.messageText
                          )}
                        </p>

                        {/* Unlock Date */}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {isLocked ? 'Unlocks' : 'Unlocked'}: {formatDate(message.unlockDate)}
                          </div>
                          {!isLocked && (
                            <Button variant="ghost" size="sm" className="h-6 text-heritage-600">
                              Read <ChevronRight className="ml-1 w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Create Modal */}
          <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="font-display text-2xl flex items-center gap-2">
                  <Gift className="w-6 h-6 text-memory-500" />
                  Create Future Message
                </DialogTitle>
                <DialogDescription>
                  Write a time capsule message that will unlock on a future date
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Recipient Name</label>
                    <Input placeholder="e.g., Emma Johnson" className="bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Recipient Email</label>
                    <Input type="email" placeholder="email@example.com" className="bg-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input placeholder="e.g., On Your 21st Birthday" className="bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm-medium">Your Message</label>
                  <Textarea
                    placeholder="Write your heartfelt message to your future recipient..."
                    className="min-h-[200px] bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Unlock Date
                  </label>
                  <Input type="date" className="bg-white" />
                  <p className="text-xs text-muted-foreground">
                    The message will be locked until this date
                  </p>
                </div>
                <div className="flex gap-3 pt-4">
                  <Button className="flex-1 bg-memory-500 hover:bg-memory-600">
                    <Lock className="mr-2 w-4 h-4" />
                    Seal Message
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => setShowCreateModal(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Read Message Modal */}
          <Dialog
            open={!!selectedMessage && selectedMessage.status === 'unlocked'}
            onOpenChange={() => setSelectedMessage(null)}
          >
            {selectedMessage && (
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">{selectedMessage.subject}</DialogTitle>
                  <DialogDescription>
                    From: You &bull; To: {selectedMessage.recipientName}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 mt-4">
                  {selectedMessage.mediaUrl && (
                    <img src={selectedMessage.mediaUrl} alt="Attachment" className="w-full rounded-xl" />
                  )}
                  <div className="p-6 rounded-xl bg-parchment text-ink leading-relaxed whitespace-pre-wrap">
                    {selectedMessage.messageText}
                  </div>
                </div>
              </DialogContent>
            )}
          </Dialog>
        </div>
      </main>
    </div>
  );
}
