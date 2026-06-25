'use client';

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

// Mock data for demonstration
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

const mockGrowthData = [
  { month: 'Jan', memories: 4, wisdom: 2 },
  { month: 'Feb', memories: 6, wisdom: 3 },
  { month: 'Mar', memories: 8, wisdom: 4 },
  { month: 'Apr', memories: 5, wisdom: 3 },
  { month: 'May', memories: 9, wisdom: 5 },
  { month: 'Jun', memories: 11, wisdom: 6 },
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-heritage-600 via-heritage-500 to-memory-500 p-8 text-white shadow-elegant">
              <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-heritage-100 mb-2 font-medium">Welcome back</p>
                  <h1 className="text-4xl font-display font-semibold mb-4">
                    Continue building your legacy, John.
                  </h1>
                  <p className="text-heritage-100 max-w-lg mb-6">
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
                className="absolute right-0 bottom-0 w-96 h-96 opacity-20"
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
            {[
              { label: 'Memories', value: mockStats.memories, icon: Image, color: 'memory' },
              { label: 'Milestones', value: mockStats.milestones, icon: Clock, color: 'heritage' },
              { label: 'Connections', value: mockStats.connections, icon: Users, color: 'legacy' },
              { label: 'Wisdom', value: mockStats.wisdomEntries, icon: BookHeart, color: 'wisdom' },
              { label: 'Pending', value: mockStats.pendingMessages, icon: Mail, color: 'gold' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="legacy-card p-6"
              >
                <div className={`w-10 h-10 rounded-xl bg-${stat.color}-100 flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                </div>
                <p className="text-3xl font-semibold text-ink">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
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
                    <CardTitle className="text-xl font-display">Recent Memories</CardTitle>
                    <CardDescription>Your latest preserved moments</CardDescription>
                  </div>
                  <Link href="/memories">
                    <Button variant="ghost" size="sm" className="text-heritage-600 hover:text-heritage-700">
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
                        className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
                      >
                        <img
                          src={memory.thumbnail}
                          alt={memory.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                    <CardTitle className="text-lg font-display">Your Core Values</CardTitle>
                    <CardDescription>What matters most to you</CardDescription>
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
                            className="bg-heritage-100 text-heritage-700 hover:bg-heritage-200 px-3 py-1"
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
                    <CardTitle className="text-lg font-display flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-heritage-500" />
                      Growth Tracker
                    </CardTitle>
                    <CardDescription>Your preservation journey</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Memories saved</span>
                          <span className="font-medium">47/100</span>
                        </div>
                        <Progress value={47} className="h-2 bg-parchment" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Wisdom recorded</span>
                          <span className="font-medium">18/50</span>
                        </div>
                        <Progress value={36} className="h-2 bg-parchment" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Connections mapped</span>
                          <span className="font-medium">12/20</span>
                        </div>
                        <Progress value={60} className="h-2 bg-parchment" />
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
                <CardTitle className="text-lg font-display flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-heritage-500" />
                  Upcoming Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  {mockUpcomingEvents.map((event, i) => (
                    <motion.div
                      key={event.id}
                      whileHover={{ scale: 1.02 }}
                      className="flex-1 p-4 rounded-xl bg-gradient-to-br from-heritage-50 to-memory-50 border border-heritage-200"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-heritage-100 flex items-center justify-center">
                          {event.type === 'celebration' ? (
                            <Sparkles className="w-6 h-6 text-heritage-600" />
                          ) : (
                            <Mail className="w-6 h-6 text-memory-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-ink">{event.title}</p>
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
            <Card className="legacy-card bg-gradient-to-br from-wisdom-50 to-heritage-50 border-wisdom-200">
              <CardContent className="py-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-wisdom-500 to-wisdom-600 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-ink">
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
