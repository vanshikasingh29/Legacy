'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import {
  Image, Clock, Users, BookHeart, Mail, TrendingUp,
  Sparkles, Heart, Calendar, ChevronRight, Plus
} from 'lucide-react';
import Link from 'next/link';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const mockStats = {
  memories: 47,
  milestones: 23,
  connections: 12,
  wisdomEntries: 18,
  pendingMessages: 3,
};

const mockRecentMemories = [
  { id: '1', title: 'Graduation Day 2010', emotion: 'pride', date: '2010-05-15', thumbnail: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg' },
  { id: '2', title: 'First Road Trip', emotion: 'joy', date: '2008-07-22', thumbnail: 'https://images.pexels.com/photos/235615/pexels-photo-235615.jpeg' },
  { id: '3', title: 'Wedding Moment', emotion: 'love', date: '2015-06-12', thumbnail: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg' },
];

const mockUpcomingEvents = [
  { id: '1', title: 'Grandmother\'s 85th Birthday', date: '2024-03-15', type: 'celebration' },
  { id: '2', title: 'Message unlocks for Sarah', date: '2024-04-01', type: 'message' },
];

const mockValues = ['Family', 'Creativity', 'Kindness', 'Learning', 'Adventure'];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function DashboardPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-[280px] flex-1">
        <Header />

        <div className="p-8">
          {/* Hero Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-heritage-600 via-heritage-500 to-memory-500 p-8 shadow-elegant">
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-white/80 mb-2 font-medium">Welcome back</p>
                  <h1 className="text-4xl font-display font-semibold mb-4 text-white">
                    Continue building your legacy, John.
                  </h1>
                  <p className="text-white/80 max-w-lg mb-6">
                    Every memory you preserve, every lesson you record, shapes the story that will inspire future generations.
                  </p>
                  <Button className="bg-white text-heritage-700 hover:bg-heritage-50 shadow-lg">
                    <Plus className="mr-2 w-4 h-4" />
                    Add a Memory
                  </Button>
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute right-0 bottom-0 w-96 h-96 opacity-10"
              >
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <path fill="white" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,87.1,-0.8C84.2,14.8,75.8,29.5,66.5,42.3C57.2,55.2,47.1,66.1,34.7,73.2C22.3,80.3,7.8,83.5,-6.5,82.1C-20.8,80.8,-34.9,74.9,-47.7,66.6C-60.5,58.3,-72.1,47.6,-78.8,34.5C-85.5,21.4,-87.4,5.9,-85.2,-9.4C-83,-24.7,-76.7,-39.9,-66.5,-51.8C-56.3,-63.7,-42.2,-72.3,-27.5,-77.6C-12.8,-82.9,2.6,-84.9,17.5,-81.5C32.4,-78.1,30.5,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={fadeInUp} className="legacy-card p-6">
              <div className="w-10 h-10 rounded-xl bg-memory-500/20 flex items-center justify-center mb-3">
                <Image className="w-5 h-5 text-memory-400" />
              </div>
              <p className="text-3xl font-semibold text-foreground">{mockStats.memories}</p>
              <p className="text-sm text-muted-foreground">Memories</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="legacy-card p-6">
              <div className="w-10 h-10 rounded-xl bg-heritage-500/20 flex items-center justify-center mb-3">
                <Clock className="w-5 h-5 text-heritage-400" />
              </div>
              <p className="text-3xl font-semibold text-foreground">{mockStats.milestones}</p>
              <p className="text-sm text-muted-foreground">Milestones</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="legacy-card p-6">
              <div className="w-10 h-10 rounded-xl bg-legacy-500/20 flex items-center justify-center mb-3">
                <Users className="w-5 h-5 text-legacy-400" />
              </div>
              <p className="text-3xl font-semibold text-foreground">{mockStats.connections}</p>
              <p className="text-sm text-muted-foreground">Connections</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="legacy-card p-6">
              <div className="w-10 h-10 rounded-xl bg-wisdom-500/20 flex items-center justify-center mb-3">
                <BookHeart className="w-5 h-5 text-wisdom-400" />
              </div>
              <p className="text-3xl font-semibold text-foreground">{mockStats.wisdomEntries}</p>
              <p className="text-sm text-muted-foreground">Wisdom</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="legacy-card p-6">
              <div className="w-10 h-10 rounded-xl bg-memory-400/20 flex items-center justify-center mb-3">
                <Mail className="w-5 h-5 text-memory-300" />
              </div>
              <p className="text-3xl font-semibold text-foreground">{mockStats.pendingMessages}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Memories */}
            <motion.div
              className="lg:col-span-2"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
            >
              <Card className="legacy-card">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-display text-foreground">Recent Memories</CardTitle>
                    <CardDescription className="text-muted-foreground">Your latest preserved moments</CardDescription>
                  </div>
                  <Link href="/memories">
                    <Button variant="ghost" size="sm" className="text-heritage-400 hover:text-heritage-300 hover:bg-heritage-500/10">
                      View all <ChevronRight className="ml-1 w-4 h-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {mockRecentMemories.map((memory, i) => (
                      <motion.div
                        key={memory.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border border-border"
                      >
                        <img
                          src={memory.thumbnail}
                          alt={memory.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <p className="text-white font-medium text-sm">{memory.title}</p>
                          <p className="text-white/70 text-xs">{memory.date}</p>
                        </div>
                        {memory.emotion && (
                          <div className="absolute top-2 right-2">
                            <Heart className="w-5 h-5 text-white drop-shadow-md" />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Core Values & Growth */}
            <div className="space-y-6">
              {/* Core Values */}
              <motion.div variants={fadeInUp} initial="initial" animate="animate">
                <Card className="legacy-card">
                  <CardHeader>
                    <CardTitle className="text-lg font-display text-foreground">Your Core Values</CardTitle>
                    <CardDescription className="text-muted-foreground">What matters most to you</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {mockValues.map((value, i) => (
                        <motion.div
                          key={value}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Badge
                            variant="secondary"
                            className="bg-heritage-500/20 text-heritage-300 border border-heritage-500/30 hover:bg-heritage-500/30 px-3 py-1"
                          >
                            {value}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Growth Tracker */}
              <motion.div variants={fadeInUp} initial="initial" animate="animate">
                <Card className="legacy-card">
                  <CardHeader>
                    <CardTitle className="text-lg font-display text-foreground flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-heritage-400" />
                      Growth Tracker
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">Your preservation journey</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Memories saved</span>
                          <span className="font-medium text-foreground">47/100</span>
                        </div>
                        <Progress value={47} className="h-2 bg-muted [&>div]:bg-heritage-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Wisdom recorded</span>
                          <span className="font-medium text-foreground">18/50</span>
                        </div>
                        <Progress value={36} className="h-2 bg-muted [&>div]:bg-wisdom-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Connections mapped</span>
                          <span className="font-medium text-foreground">12/20</span>
                        </div>
                        <Progress value={60} className="h-2 bg-muted [&>div]:bg-legacy-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Upcoming Events */}
          <motion.div
            className="mt-6"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <Card className="legacy-card">
              <CardHeader>
                <CardTitle className="text-lg font-display text-foreground flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-heritage-400" />
                  Upcoming Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  {mockUpcomingEvents.map((event, i) => (
                    <motion.div
                      key={event.id}
                      whileHover={{ scale: 1.02 }}
                      className="flex-1 p-4 rounded-xl bg-gradient-to-br from-heritage-500/20 to-memory-500/20 border border-heritage-500/30"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-heritage-500/30 flex items-center justify-center">
                          {event.type === 'celebration' ? (
                            <Sparkles className="w-6 h-6 text-heritage-400" />
                          ) : (
                            <Mail className="w-6 h-6 text-memory-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{event.title}</p>
                          <p className="text-sm text-muted-foreground">{event.date}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Assistant Prompt */}
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="legacy-card bg-gradient-to-br from-wisdom-500/20 to-heritage-500/20 border-wisdom-500/30">
              <CardContent className="py-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-wisdom-500 to-wisdom-600 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      AI Memory Assistant
                    </h3>
                    <p className="text-muted-foreground">
                      Who is someone you haven&apos;t connected with in a while? Let&apos;s create a memory together.
                    </p>
                  </div>
                  <Button className="bg-wisdom-600 hover:bg-wisdom-700 text-white">
                    Start Conversation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
