'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Clock, Plus, ChevronLeft, ChevronRight, Calendar,
  GraduationCap, Heart, Briefcase, Baby, Plane, Trophy, Star
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const mockTimelineEvents = [
  { id: '1', type: 'birth', title: 'Born', date: '1990-03-15', description: 'Welcome to the world', color: 'heritage', icon: Baby },
  { id: '2', type: 'school', title: 'First Day of School', date: '1996-09-01', description: 'Started kindergarten at Sunrise Elementary', color: 'memory', icon: GraduationCap },
  { id: '3', type: 'graduation', title: 'High School Graduation', date: '2008-06-12', description: 'Graduated with honors from Lincoln High', color: 'heritage', icon: GraduationCap },
  { id: '4', type: 'career', title: 'First Job', date: '2008-08-20', description: 'Started working at the local library', color: 'wisdom', icon: Briefcase },
  { id: '5', type: 'graduation', title: 'College Graduation', date: '2012-05-18', description: 'Earned my Bachelor\'s in Computer Science', color: 'heritage', icon: GraduationCap },
  { id: '6', type: 'career', title: 'Dream Job', date: '2014-01-15', description: 'Landed my dream role at Tech Company', color: 'wisdom', icon: Briefcase },
  { id: '7', type: 'marriage', title: 'Got Married', date: '2016-07-08', description: 'The most beautiful day with Sarah', color: 'legacy', icon: Heart },
  { id: '8', type: 'parenthood', title: 'First Child Born', date: '2018-04-22', description: 'Emma arrived and changed everything', color: 'heritage', icon: Baby },
  { id: '9', type: 'achievement', title: 'Promoted to Director', date: '2021-11-30', description: 'Reached a major career milestone', color: 'gold', icon: Trophy },
  { id: '10', type: 'travel', title: 'Europe Trip', date: '2023-05-10', description: 'Three weeks exploring Italy and France', color: 'memory', icon: Plane },
];

const decades = [1990, 2000, 2010, 2020];

const getIconComponent = (type: string) => {
  const icons: Record<string, any> = {
    birth: Baby,
    school: GraduationCap,
    graduation: GraduationCap,
    career: Briefcase,
    marriage: Heart,
    parenthood: Baby,
    achievement: Trophy,
    travel: Plane,
    other: Star,
  };
  return icons[type] || Star;
};

const getColorClass = (color: string) => {
  const colors: Record<string, string> = {
    heritage: 'bg-heritage-500',
    memory: 'bg-memory-500',
    wisdom: 'bg-wisdom-500',
    legacy: 'bg-legacy-500',
    gold: 'bg-gold',
  };
  return colors[color] || 'bg-heritage-500';
};

export default function TimelinePage() {
  const [selectedDecade, setSelectedDecade] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

  const filteredEvents = selectedDecade
    ? mockTimelineEvents.filter((e) => {
        const year = new Date(e.date).getFullYear();
        return year >= selectedDecade && year < selectedDecade + 10;
      })
    : mockTimelineEvents;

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
                <h1 className="text-3xl font-display font-semibold text-foreground flex items-center gap-3">
                  <Clock className="w-8 h-8 text-heritage-400" />
                  Life Journey Map
                </h1>
                <p className="text-muted-foreground mt-1">
                  Your story, visualized through time
                </p>
              </div>
              <Button className="bg-heritage-600 hover:bg-heritage-700">
                <Plus className="mr-2 w-4 h-4" />
                Add Milestone
              </Button>
            </div>
          </motion.div>

          {/* Decade Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 justify-center">
              <Button variant="ghost" size="icon" className="rounded-full text-foreground hover:bg-muted">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="flex gap-3">
                <Button
                  variant={selectedDecade === null ? 'default' : 'outline'}
                  onClick={() => setSelectedDecade(null)}
                  className={selectedDecade === null ? 'bg-heritage-600 hover:bg-heritage-700' : 'border-border text-foreground'}
                >
                  All Time
                </Button>
                {decades.map((decade) => (
                  <Button
                    key={decade}
                    variant={selectedDecade === decade ? 'default' : 'outline'}
                    onClick={() => setSelectedDecade(decade)}
                    className={selectedDecade === decade ? 'bg-heritage-600 hover:bg-heritage-700' : 'border-border text-foreground'}
                  >
                    {decade}s
                  </Button>
                ))}
              </div>
              <Button variant="ghost" size="icon" className="rounded-full text-foreground hover:bg-muted">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>

          {/* Timeline Visual */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-heritage-400 via-memory-400 to-legacy-400 rounded-full" />

            {/* Events */}
            <div className="space-y-12 relative">
              {filteredEvents.map((event, index) => {
                const Icon = getIconComponent(event.type);
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className={`relative flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Card */}
                    <Card
                      className={cn(
                        'w-[calc(50%-60px)] legacy-card cursor-pointer transition-all duration-300 hover:scale-[1.02]',
                        selectedEvent?.id === event.id && 'ring-2 ring-heritage-500'
                      )}
                      onClick={() => setSelectedEvent(event)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={cn(
                            'w-12 h-12 rounded-xl flex items-center justify-center shadow-md',
                            getColorClass(event.color)
                          )}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="font-display text-lg font-semibold text-foreground">
                                {event.title}
                              </h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {event.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(event.date).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                                })}
                              </span>
                              {event.type && (
                                <Badge variant="outline" className="text-xs capitalize border-border">
                                  {event.type}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Center dot */}
                    <motion.div
                      whileHover={{ scale: 1.3 }}
                      className={cn(
                        'absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-card shadow-lg',
                        getColorClass(event.color)
                      )}
                    />

                    {/* Year label */}
                    <div className={cn(
                      'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(100%+40px)] text-center',
                    )}>
                      <Badge variant="outline" className="bg-card backdrop-blur-sm px-3 py-1 font-display border-border">
                        {new Date(event.date).getFullYear()}
                      </Badge>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Event Detail Modal */}
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Card className="w-[500px] max-w-[90vw] legacy-card">
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <div className={cn(
                        'w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg',
                        getColorClass(selectedEvent.color)
                      )}>
                        {(() => {
                          const Icon = getIconComponent(selectedEvent.type);
                          return <Icon className="w-10 h-10 text-white" />;
                        })()}
                      </div>
                      <h2 className="text-2xl font-display font-semibold text-foreground mb-2">
                        {selectedEvent.title}
                      </h2>
                      <p className="text-muted-foreground">{selectedEvent.description}</p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                        <Calendar className="w-5 h-5 text-heritage-400" />
                        <span className="text-sm text-foreground">
                          {new Date(selectedEvent.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-heritage-600 hover:bg-heritage-700">
                          Link Memory
                        </Button>
                        <Button variant="outline" className="flex-1 border-border">
                          Edit Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
