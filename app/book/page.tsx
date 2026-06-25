'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  BookOpen, Sparkles, Play, ChevronLeft, ChevronRight,
  Calendar, Download, Share2, RefreshCw, Edit3,
  CheckCircle, Clock
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const chapters = [
  { id: 1, title: 'Origins & Early Years', ageRange: { min: 0, max: 5 }, status: 'complete' },
  { id: 2, title: 'Childhood Adventures', ageRange: { min: 5, max: 10 }, status: 'complete' },
  { id: 3, title: 'Growing Pains & Lessons', ageRange: { min: 11, max: 14 }, status: 'complete' },
  { id: 4, title: 'High School Years', ageRange: { min: 15, max: 18 }, status: 'complete' },
  { id: 5, title: 'College & Independence', ageRange: { min: 18, max: 25 }, status: 'generating' },
  { id: 6, title: 'Early Career', ageRange: { min: 25, max: 30 }, status: 'pending' },
  { id: 7, title: 'Building a Family', ageRange: { min: 30, max: 40 }, status: 'pending' },
  { id: 8, title: 'Reflections & Wisdom', ageRange: { min: 40, max: 50 }, status: 'pending' },
];

const mockChapterContent = {
  id: 1,
  title: 'Origins & Early Years',
  content: `
# Beginnings

The story of John Doe began on a crisp March morning in 1990, in the quiet suburbs of Chicago. Little did anyone know that this ordinary beginning would blossom into an extraordinary journey.

## The Early Days

The first memories are fragments—golden sunlight streaming through kitchen windows, the warm scent of grandmother's cookies, and the gentle hum of lullabies. These early years were shaped by love, surrounded by a family that would become the foundation for everything to come.

My parents, Margaret and Robert Johnson, were my first heroes. Mom with her endless patience and dad with his quiet strength. They weren't perfect, but they were perfectly mine.

### A House Full of Stories

Our home was modest, but it was rich with something that couldn't be bought—tradition. Every Sunday, we gathered around the dinner table. No phones, no distractions, just us and the stories that had been passed down through generations.

These were the formative years, the ones that plant seeds so deep they grow without us even knowing. Little moments, big lessons:
- The time I fell off my bike and mom didn't just kiss it better—she taught me to get back up.
- That Christmas when we couldn't afford much, and somehow it felt the most magical of all.
- The stories of grandfather's journey to America, which I didn't understand until years later.

## Looking Back

Five years might seem short, but in the story of a life, those first five years lay the groundwork for everything. They taught me that love doesn't need explanations, that family shows up, and that the simplest moments often carry the deepest meanings.

As I write this, looking back from the vantage point of the present, I'm grateful for those early days—for the simple joys, the safe harbor of home, and the foundation that would support every adventure to come.
  `,
  stats: {
    memoriesIncluded: 12,
    words: 450,
    timelineEvents: 8,
  },
};

export default function BookPage() {
  const [selectedChapter, setSelectedChapter] = useState(chapters[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setSelectedChapter({
            ...selectedChapter,
            status: 'complete',
          });
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);
  };

  const handleGenerateAll = () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 300);
  };

  const statusConfig = {
    complete: { icon: CheckCircle, color: 'bg-heritage-500', textColor: 'text-heritage-400', label: 'Complete' },
    generating: { icon: Clock, color: 'bg-memory-500', textColor: 'text-memory-400', label: 'Generating...' },
    pending: { icon: Sparkles, color: 'bg-muted', textColor: 'text-muted-foreground', label: 'Pending' },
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
                  <BookOpen className="w-8 h-8 text-wisdom-400" />
                  AI Legacy Book
                </h1>
                <p className="text-muted-foreground mt-1">
                  Transform your memories into a beautiful biography
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                  <Edit3 className="mr-2 w-4 h-4" />
                  Customize
                </Button>
                <Button
                  className="bg-wisdom-600 hover:bg-wisdom-700"
                  onClick={handleGenerateAll}
                  disabled={isGenerating}
                >
                  <Sparkles className="mr-2 w-4 h-4" />
                  Generate Full Book
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Generation Progress */}
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <Card className="bg-gradient-to-r from-wisdom-500/20 to-heritage-500/20 border-wisdom-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-wisdom-500 flex items-center justify-center">
                      <RefreshCw className="w-5 h-5 text-white animate-spin" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-wisdom-300">
                        Generating your legacy story...
                      </p>
                      <Progress value={generationProgress} className="h-2 mt-2 bg-wisdom-500/20 [&>div]:bg-wisdom-500" />
                    </div>
                    <p className="text-sm text-wisdom-400">
                      {Math.round(generationProgress)}%
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chapter List */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <Card className="legacy-card">
                <CardHeader>
                  <CardTitle className="font-display text-foreground">Chapters</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Your biography, organized by life stage
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[500px] pr-2">
                    <div className="space-y-2">
                      {chapters.map((chapter, index) => {
                        const config = statusConfig[chapter.status as keyof typeof statusConfig];

                        return (
                          <motion.div
                            key={chapter.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={cn(
                              'p-4 rounded-xl cursor-pointer transition-all',
                              selectedChapter.id === chapter.id
                                ? 'bg-wisdom-500/20 border-2 border-wisdom-500/50'
                                : 'hover:bg-muted border-2 border-transparent'
                            )}
                            onClick={() => setSelectedChapter(chapter)}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-xs text-muted-foreground">
                                    Chapter {chapter.id}
                                  </span>
                                  <Badge
                                    variant="outline"
                                    className={cn('text-[10px] border-current', config.textColor)}
                                  >
                                    <config.icon className="w-2 h-2 mr-1" />
                                    {config.label}
                                  </Badge>
                                </div>
                                <p className="font-medium text-foreground">{chapter.title}</p>
                                <p className="text-xs text-muted-foreground">
                                  Ages {chapter.ageRange.min}-{chapter.ageRange.max}
                                </p>
                              </div>
                              <ChevronRight className={cn(
                                'w-4 h-4 transition-transform text-muted-foreground',
                                selectedChapter.id === chapter.id && 'transform rotate-90'
                              )} />
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </motion.div>

            {/* Book Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="legacy-card min-h-[600px]">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="font-display text-xl text-foreground">
                      {selectedChapter.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Ages {selectedChapter.ageRange.min}–{selectedChapter.ageRange.max}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {selectedChapter.status === 'pending' && (
                      <Button onClick={handleGenerate} disabled={isGenerating} className="bg-wisdom-600 hover:bg-wisdom-700">
                        <Play className="mr-2 w-4 h-4" />
                        Generate
                      </Button>
                    )}
                    {selectedChapter.status === 'complete' && (
                      <>
                        <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                          <Edit3 className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="bg-wisdom-600 hover:bg-wisdom-700">
                          <Download className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {selectedChapter.status === 'complete' ? (
                    <ScrollArea className="h-[450px]">
                      <div className="prose prose-lg max-w-none">
                        <div dangerouslySetInnerHTML={{
                          __html: mockChapterContent.content
                            .replace(/^# .+$/gm, (m) => `<h1 class="text-2xl font-display font-semibold text-foreground mb-4 mt-6">${m.slice(2)}</h1>`)
                            .replace(/^## .+$/gm, (m) => `<h2 class="text-xl font-display font-semibold text-foreground mb-3 mt-5">${m.slice(3)}</h2>`)
                            .replace(/^### .+$/gm, (m) => `<h3 class="text-lg font-semibold text-foreground mb-2 mt-4">${m.slice(4)}</h3>`)
                            .replace(/^- .+$/gm, (m) => `<li class="text-muted-foreground">${m.slice(2)}</li>`)
                            .replace(/\n\n/g, '</p><p class="text-muted-foreground mb-4">')
                            .replace(/\. /g, '.</p><p class="text-muted-foreground mb-4">')
                        }} />
                      </div>
                    </ScrollArea>
                  ) : selectedChapter.status === 'generating' ? (
                    <div className="flex flex-col items-center justify-center h-[450px] text-center">
                      <div className="w-16 h-16 rounded-full bg-wisdom-500/20 flex items-center justify-center mb-4">
                        <RefreshCw className="w-8 h-8 text-wisdom-400 animate-spin" />
                      </div>
                      <p className="font-medium text-foreground mb-2">Generating chapter...</p>
                      <p className="text-sm text-muted-foreground">
                        AI is crafting your story based on memories and timeline
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-[450px] text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <Sparkles className="w-8 h-8 text-wisdom-400" />
                      </div>
                      <p className="font-medium text-foreground mb-2">Ready to generate</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Click generate to create this chapter from your memories
                      </p>
                      <Button onClick={handleGenerate} disabled={isGenerating} className="bg-wisdom-600 hover:bg-wisdom-700">
                        <Play className="mr-2 w-4 h-4" />
                        Generate Chapter
                      </Button>
                    </div>
                  )}

                  {/* Chapter Stats */}
                  {selectedChapter.status === 'complete' && (
                    <div className="mt-6 pt-4 border-t border-border">
                      <div className="flex gap-8">
                        <div className="flex items-center gap-2">
                          <img src="https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg" className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="text-xs text-muted-foreground">Memory</p>
                            <p className="text-sm font-medium text-foreground">{mockChapterContent.stats.memoriesIncluded}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-heritage-400" />
                          <div>
                            <p className="text-xs text-muted-foreground">Events</p>
                            <p className="text-sm font-medium text-foreground">{mockChapterContent.stats.timelineEvents}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-wisdom-400" />
                          <div>
                            <p className="text-xs text-muted-foreground">Words</p>
                            <p className="text-sm font-medium text-foreground">{mockChapterContent.stats.words}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Book Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6"
          >
            <Card className="legacy-card bg-gradient-to-r from-heritage-500/20 to-wisdom-500/20 border-heritage-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-wisdom-500 to-heritage-500 flex items-center justify-center shadow-lg">
                      <BookOpen className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-lg text-foreground">
                        Your Legacy Story: A Biography
                      </h3>
                      <p className="text-muted-foreground">
                        {chapters.filter(c => c.status === 'complete').length} of {chapters.length} chapters complete
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                      <Share2 className="mr-2 w-4 h-4" />
                      Share Preview
                    </Button>
                    <Button className="bg-heritage-600 hover:bg-heritage-700">
                      <Download className="mr-2 w-4 h-4" />
                      Export Book
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
