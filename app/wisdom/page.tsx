'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import {
  BookHeart, Plus, Sparkles, Calendar, Tag,
  Pen, Quote, MessageSquare, Heart, Clock, Archive
} from 'lucide-react';
import { useState } from 'react';
import { cn, formatDate } from '@/lib/utils';

const monthlyPrompts = [
  'What did you learn this month that surprised you?',
  'What advice would you give to your younger self?',
  'What moment are you most grateful for this year?',
  'How have you grown through challenges you faced?',
  'What tradition or value do you want to pass down?',
  'Describe a moment when you felt truly alive.',
  'What lesson did you learn from a mistake?',
  'Who has been most influential in your life and why?',
  'What would you want your grandchildren to know about you?',
  'How do you want to be remembered?',
  'What has been your greatest achievement so far?',
  'What brings you the most joy and why?',
];

const mockWisdomEntries = [
  { id: '1', promptQuestion: 'What did you learn this month that surprised you?', lessonLearned: 'I learned that vulnerability is not weakness. Opening up about my struggles to a friend actually strengthened our bond.', advice: 'Don\'t be afraid to show your true self. The people who matter will appreciate your authenticity.', reflection: 'This realization changed how I approach relationships.', tags: ['relationships', 'growth', 'authenticity'], createdAt: '2024-01-15' },
  { id: '2', promptQuestion: 'What advice would you give to your younger self?', lessonLearned: 'Every failure was a stepping stone, not a roadblock.', advice: 'Take more risks. Fear of failure held me back from so many opportunities. The worst that happens is you learn something new.', reflection: 'Looking back, the moments I hesitated are the ones I regret most.', tags: ['advice', 'growth', 'courage'], createdAt: '2024-02-10' },
  { id: '3', promptQuestion: 'What tradition or value do you want to pass down?', lessonLearned: 'Sunday dinners with family created our strongest bonds.', advice: 'Prioritize family time over work. Those moments of connection are what we remember, not the extra hours at the office.', reflection: 'The meals themselves weren\'t special—it was the consistency and presence that mattered.', tags: ['family', 'traditions', 'values'], createdAt: '2024-03-05' },
  { id: '4', promptQuestion: 'How have you grown through challenges?', lessonLearned: 'My biggest challenge was losing my job unexpectedly.', advice: 'When life knocks you down, give yourself time to grieve, then get back up. Every ending is a new beginning.', reflection: 'That difficult time taught me resilience I never knew I had.', tags: ['resilience', 'career', 'growth'], createdAt: '2024-04-20' },
  { id: '5', promptQuestion: 'What brings you the most joy?', lessonLearned: 'Simple moments with loved ones bring the most happiness.', advice: 'Invest in relationships, not possessions. The memories we create together are our real wealth.', reflection: 'I used to chase success—now I chase moments of connection.', tags: ['joy', 'relationships', 'perspective'], createdAt: '2024-05-12' },
];

const currentMonthIndex = new Date().getMonth();

export default function WisdomPage() {
  const [promptIndex, setPromptIndex] = useState(currentMonthIndex);
  const [newEntry, setNewEntry] = useState({
    lessonLearned: '',
    advice: '',
    reflection: '',
  });
  const [showWriter, setShowWriter] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<any>(null);

  // Group entries by month
  const entriesByMonth = mockWisdomEntries.reduce((acc, entry) => {
    const month = new Date(entry.createdAt).toLocaleString('default', { month: 'long', year: 'numeric' });
    if (!acc[month]) acc[month] = [];
    acc[month].push(entry);
    return acc;
  }, {} as Record<string, typeof mockWisdomEntries>);

  // Stats
  const stats = {
    totalEntries: mockWisdomEntries.length,
    topTags: ['growth', 'relationships', 'advice'],
    currentStreak: 3,
    monthlyProgress: 75,
  };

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
                  <BookHeart className="w-8 h-8 text-wisdom-400" />
                  Wisdom Archive
                </h1>
                <p className="text-muted-foreground mt-1">
                  Your collected insights and life lessons
                </p>
              </div>
              <Button
                className="bg-wisdom-600 hover:bg-wisdom-700"
                onClick={() => setShowWriter(true)}
              >
                <Pen className="mr-2 w-4 h-4" />
                Write Wisdom
              </Button>
            </div>
          </motion.div>

          {/* Stats and Current Prompt */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Current Prompt Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="legacy-card bg-gradient-to-br from-wisdom-500/20 to-heritage-500/20 border-wisdom-500/30 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-wisdom-500 to-wisdom-600 flex items-center justify-center shadow-lg flex-shrink-0">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-wisdom-500/30 text-wisdom-300 border border-wisdom-500/40">
                          {new Date().toLocaleString('default', { month: 'long' })} Prompt
                        </Badge>
                        <div className="flex gap-1">
                          {monthlyPrompts.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setPromptIndex(i)}
                              className={cn(
                                'w-2 h-2 rounded-full transition-all',
                                promptIndex === i ? 'bg-wisdom-400' : 'bg-wisdom-700'
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <h2 className="text-2xl font-display text-foreground mb-4 leading-relaxed">
                        &ldquo;{monthlyPrompts[promptIndex]}&rdquo;
                      </h2>
                      <div className="flex gap-3">
                        <Button className="bg-wisdom-600 hover:bg-wisdom-700" onClick={() => setShowWriter(true)}>
                          <Pen className="mr-2 w-4 h-4" />
                          Write Now
                        </Button>
                        <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                          <Clock className="mr-2 w-4 h-4" />
                          Remind Me Later
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="legacy-card h-full">
                <CardHeader>
                  <CardTitle className="font-display text-lg text-foreground">Your Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 rounded-xl bg-wisdom-500/20">
                        <p className="text-3xl font-semibold text-wisdom-400">{stats.totalEntries}</p>
                        <p className="text-xs text-muted-foreground">Total Entries</p>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-heritage-500/20">
                        <p className="text-3xl font-semibold text-heritage-400">{stats.currentStreak}</p>
                        <p className="text-xs text-muted-foreground">Month Streak</p>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Monthly Goal</span>
                        <span className="text-foreground">{stats.monthlyProgress}%</span>
                      </div>
                      <Progress value={stats.monthlyProgress} className="h-2 bg-muted [&>div]:bg-wisdom-500" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Top Tags</p>
                      <div className="flex flex-wrap gap-2">
                        {stats.topTags.map((tag) => (
                          <Badge key={tag} variant="outline" className="capitalize border-border text-muted-foreground">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Writer Panel */}
          {showWriter && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <Card className="legacy-card bg-gradient-to-br from-card to-wisdom-500/10 border-wisdom-500/30">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-display text-foreground">New Wisdom Entry</CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {monthlyPrompts[promptIndex]}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setShowWriter(false)} className="text-foreground hover:bg-muted">
                      <span className="sr-only">Close</span>
                      X
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-muted rounded-xl p-4 mb-4 border border-border">
                    <div className="flex items-center gap-2 text-wisdom-400 mb-2">
                      <Quote className="w-4 h-4" />
                      <span className="font-medium text-sm">The Prompt</span>
                    </div>
                    <p className="text-foreground italic">{monthlyPrompts[promptIndex]}</p>
                  </div>
                  <Textarea
                    placeholder="What lesson did you learn? What insights emerged from this experience?"
                    className="min-h-[100px] bg-muted border-border text-foreground placeholder:text-muted-foreground"
                    value={newEntry.lessonLearned}
                    onChange={(e) => setNewEntry({ ...newEntry, lessonLearned: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Textarea
                      placeholder="What advice would you give to someone in a similar situation?"
                      className="min-h-[80px] bg-muted border-border text-foreground placeholder:text-muted-foreground"
                      value={newEntry.advice}
                      onChange={(e) => setNewEntry({ ...newEntry, advice: e.target.value })}
                    />
                    <Textarea
                      placeholder="How does this reflection change your perspective?"
                      className="min-h-[80px] bg-muted border-border text-foreground placeholder:text-muted-foreground"
                      value={newEntry.reflection}
                      onChange={(e) => setNewEntry({ ...newEntry, reflection: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-wisdom-600 hover:bg-wisdom-700">
                      <Archive className="mr-2 w-4 h-4" />
                      Save to Archive
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Entries Archive */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Timeline View */}
            <div className="lg:col-span-2">
              <Card className="legacy-card">
                <CardHeader>
                  <CardTitle className="font-display text-foreground">Your Wisdom Journey</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Entries organized by month
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[500px] pr-4">
                    {Object.entries(entriesByMonth).map(([month, entries]) => (
                      <div key={month} className="mb-8">
                        <h3 className="font-medium text-muted-foreground mb-4 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {month}
                        </h3>
                        <div className="space-y-4 ml-2 border-l-2 border-wisdom-500/30 pl-6">
                          {entries.map((entry, i) => (
                            <motion.div
                              key={entry.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className={cn(
                                'relative cursor-pointer transition-all duration-200',
                                selectedEntry?.id === entry.id && 'ring-2 ring-wisdom-500 rounded-xl'
                              )}
                              onClick={() => setSelectedEntry(entry)}
                              whileHover={{ x: 5 }}
                            >
                              {/* Dot */}
                              <div className="absolute -left-[25px] top-3 w-3 h-3 rounded-full bg-wisdom-500 ring-4 ring-wisdom-500/20" />
                              <Card className="legacy-card p-4">
                                <div className="flex items-start gap-3">
                                  <div className="flex-1">
                                    <p className="text-xs text-wisdom-400 mb-1">
                                      &ldquo;{entry.promptQuestion}&rdquo;
                                    </p>
                                    <p className="text-font-medium text-foreground mb-2">
                                      {entry.lessonLearned}
                                    </p>
                                    <div className="flex items-center gap-2">
                                      {entry.tags.slice(0, 2).map((tag) => (
                                        <Badge key={tag} variant="outline" className="text-xs capitalize border-border text-muted-foreground">
                                          {tag}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="text-right text-xs text-muted-foreground">
                                    {formatDate(entry.createdAt, 'MMM d')}
                                  </div>
                                </div>
                              </Card>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Selected Entry Detail */}
            <div>
              <Card className="legacy-card h-full">
                <CardHeader>
                  <CardTitle className="font-display text-foreground flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-wisdom-400" />
                    Full Entry
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedEntry ? (
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm font-medium text-wisdom-400 mb-2">The Question</p>
                        <p className="text-foreground italic bg-wisdom-500/10 p-3 rounded-lg border border-wisdom-500/20">
                          &ldquo;{selectedEntry.promptQuestion}&rdquo;
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-heritage-400 mb-2">What I Learned</p>
                        <p className="text-foreground">{selectedEntry.lessonLearned}</p>
                      </div>
                      {selectedEntry.advice && (
                        <div>
                          <p className="text-sm font-medium text-legacy-400 mb-2">My Advice</p>
                          <p className="text-foreground">{selectedEntry.advice}</p>
                        </div>
                      )}
                      {selectedEntry.reflection && (
                        <div>
                          <p className="text-sm font-medium text-memory-400 mb-2">My Reflection</p>
                          <p className="text-foreground">{selectedEntry.reflection}</p>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                        {selectedEntry.tags.map((tag: string) => (
                          <Badge key={tag} variant="secondary" className="capitalize bg-muted border border-border text-muted-foreground">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <BookHeart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Select an entry to view details</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
