'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Image, Plus, Search, Filter, Sparkles, Heart, MapPin, Calendar,
  Upload, FileText, AudioWaveform, Send, Tag, ChevronDown
} from 'lucide-react';
import { useState, useRef } from 'react';
import { cn, getEmotionColor, formatDate } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const mockMemories = [
  { id: '1', title: 'Grandma\'s Kitchen', description: 'Sunday mornings making cookies with grandmother. The smell of vanilla and her warm laughter still echo in my heart.', mediaUrl: 'https://images.pexels.com/photos/23764/pexels-photo-23764.jpeg', mediaType: 'image', emotion: 'nostalgia', location: 'Chicago, IL', date: '1995-04-15', tags: ['family', 'cooking', 'childhood'] },
  { id: '2', title: 'First Road Trip', description: 'Driving across the country with my best friend after graduation. Windows down, music up, endless possibilities ahead.', mediaUrl: 'https://images.pexels.com/photos/6992/forest-trees-northwestisbest-oregon.JPG', mediaType: 'image', emotion: 'joy', location: 'Pacific Northwest', date: '2008-06-20', tags: ['travel', 'friendship', 'graduation'] },
  { id: '3', title: 'Wedding Day Vows', description: 'Standing under the oak tree, hands trembling, saying the words that changed everything.', mediaUrl: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg', mediaType: 'image', emotion: 'love', location: 'Napa Valley', date: '2015-09-08', tags: ['wedding', 'love', 'milestone'] },
  { id: '4', title: 'First Snow with Emma', description: 'Her eyes lighting up as snowflakes fell for the first time. Pure wonder captured in a moment.', mediaUrl: 'https://images.pexels.com/photos/35819/children-snow-winter-happy.jpg', mediaType: 'image', emotion: 'joy', location: 'Minnesota', date: '2019-12-12', tags: ['parenthood', 'family', 'winter'] },
  { id: '5', title: 'Grandpa\'s Stories', description: 'Evenings on the porch listening to his tales of the old country. His voice was history itself.', mediaUrl: null, mediaType: 'audio', emotion: 'gratitude', location: 'St. Louis, MO', date: '1998-07-04', tags: ['family', 'history', 'oral-tradition'] },
  { id: '6', title: 'Graduation Achievement', description: 'Walking across that stage, diplomas in hand, knowing the journey was just beginning.', mediaUrl: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg', mediaType: 'image', emotion: 'pride', location: 'Madison, WI', date: '2012-05-18', tags: ['achievement', 'education', 'milestone'] },
  { id: '7', title: 'Mountain Summit', description: 'Reaching the peak after hours of climbing. The world spread out below, silence overwhelming.', mediaUrl: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg', mediaType: 'image', emotion: 'wonder', location: 'Colorado Rockies', date: '2020-08-15', tags: ['adventure', 'nature', 'achievement'] },
  { id: '8', title: 'Morning Coffee Ritual', description: 'Simple moments that became sacred. The aroma, the routine, the quiet before the day begins.', mediaUrl: 'https://images.pexels.com/photos/373885/pexels-photo-373885.jpeg', mediaType: 'image', emotion: 'peace', location: 'Home', date: '2017-03-01', tags: ['daily-life', 'rituals', 'peace'] },
];

const aiPrompts = [
  "Who was present during this moment?",
  "What sounds, smells, or sensations do you associate with this memory?",
  "How did this experience shape who you became?",
  "What would you want your grandchildren to know about this moment?",
  "Is there a lesson from this experience that has stayed with you?",
  "What emotions come up when you think about this memory now?",
];

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function MemoriesPage() {
  const [selectedMemory, setSelectedMemory] = useState<any | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterEmotion, setFilterEmotion] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAITyping, setIsAITyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredMemories = mockMemories.filter((memory) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!memory.title.toLowerCase().includes(query) && !memory.description?.toLowerCase().includes(query)) {
        return false;
      }
    }
    if (filterEmotion && memory.emotion !== filterEmotion) {
      return false;
    }
    return true;
  });

  const startAIConversation = (memory: any) => {
    setSelectedMemory(memory);
    setShowAIModal(true);
    const initialMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: `This memory of "${memory.title}" sounds beautiful. ${memory.description?.slice(0, 100) || ''}... Can you tell me more about who was present during this moment?`,
      timestamp: new Date(),
    };
    setMessages([initialMessage]);
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsAITyping(true);

    setTimeout(() => {
      const randomPrompt = aiPrompts[Math.floor(Math.random() * aiPrompts.length)];
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Thank you for sharing that. ${randomPrompt}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsAITyping(false);
    }, 1500);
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
                  <Image className="w-8 h-8 text-heritage-400" />
                  Memory Vault
                </h1>
                <p className="text-muted-foreground mt-1">
                  Preserve and explore your precious moments
                </p>
              </div>
              <Button
                className="bg-heritage-600 hover:bg-heritage-700"
                onClick={() => setShowUploadModal(true)}
              >
                <Upload className="mr-2 w-4 h-4" />
                Add Memory
              </Button>
            </div>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 flex gap-4"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search memories, emotions, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-muted border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="min-w-[150px] border-border text-foreground hover:bg-muted">
                  <Filter className="mr-2 w-4 h-4" />
                  {filterEmotion ? `Emotion: ${filterEmotion}` : 'Filter by Emotion'}
                  <ChevronDown className="ml-2 w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card border-border">
                <DropdownMenuItem onClick={() => setFilterEmotion(null)} className="text-foreground hover:bg-muted">
                  All Emotions
                </DropdownMenuItem>
                {['joy', 'nostalgia', 'love', 'gratitude', 'pride', 'wonder', 'peace', 'hope'].map((emotion) => (
                  <DropdownMenuItem key={emotion} onClick={() => setFilterEmotion(emotion)} className="text-foreground hover:bg-muted">
                    <Badge className={cn('mr-2', getEmotionColor(emotion))}>
                      {emotion}
                    </Badge>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </motion.div>

          {/* Memory Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredMemories.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="legacy-card overflow-hidden cursor-pointer h-full">
                  <div className="relative aspect-video">
                    {memory.mediaUrl ? (
                      <img
                        src={memory.mediaUrl}
                        alt={memory.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-wisdom-500/30 to-heritage-500/30 flex items-center justify-center">
                        {memory.mediaType === 'audio' ? (
                          <AudioWaveform className="w-16 h-16 text-wisdom-400" />
                        ) : (
                          <FileText className="w-16 h-16 text-heritage-400" />
                        )}
                      </div>
                    )}
                    {memory.emotion && (
                      <Badge className={cn('absolute top-3 left-3', getEmotionColor(memory.emotion))}>
                        <Heart className="w-3 h-3 mr-1" />
                        {memory.emotion}
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 bg-white/90 text-foreground hover:bg-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            startAIConversation(memory);
                          }}
                        >
                          <Sparkles className="mr-2 w-4 h-4" />
                          AI Assist
                        </Button>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2 line-clamp-1">
                      {memory.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {memory.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        {memory.date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(memory.date, 'MMM yyyy')}
                          </span>
                        )}
                      </div>
                      {memory.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {memory.location}
                        </span>
                      )}
                    </div>
                    {memory.tags && memory.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {memory.tags.slice(0, 3).map((tag: string) => (
                          <Badge key={tag} variant="outline" className="text-xs bg-muted border-border text-muted-foreground">
                            <Tag className="w-2 h-2 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Upload Modal */}
          <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
            <DialogContent className="max-w-2xl bg-card border-border">
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-foreground">Add New Memory</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Preserve a precious moment in your life
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="border-2 border-dashed border-heritage-500/50 rounded-xl p-8 text-center hover:border-heritage-400 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-heritage-400" />
                  <p className="font-medium text-foreground">Drop your media here</p>
                  <p className="text-sm text-muted-foreground">or click to browse</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Supports images, videos, audio, and documents
                  </p>
                </div>
                <div className="space-y-4">
                  <Input placeholder="Memory title" className="bg-muted border-border text-foreground placeholder:text-muted-foreground" />
                  <Textarea placeholder="Describe this memory. Who was there? What happened? How did you feel?" className="min-h-[120px] bg-muted border-border text-foreground placeholder:text-muted-foreground" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="Location" className="bg-muted border-border text-foreground placeholder:text-muted-foreground" />
                    <Input type="date" className="bg-muted border-border text-foreground" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 bg-heritage-600 hover:bg-heritage-700">
                    Save Memory
                  </Button>
                  <Button variant="outline" className="flex-1 border-border text-foreground hover:bg-muted" onClick={() => setShowUploadModal(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* AI Assistant Modal */}
          <Dialog open={showAIModal} onOpenChange={setShowAIModal}>
            <DialogContent className="max-w-3xl h-[70vh] p-0 bg-card border-border">
              <div className="flex h-full">
                {/* Memory Panel */}
                <div className="w-1/3 border-r border-border bg-muted/50 p-4">
                  {selectedMemory && (
                    <>
                      <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                        {selectedMemory.mediaUrl ? (
                          <img
                            src={selectedMemory.mediaUrl}
                            alt={selectedMemory.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-wisdom-500/30 to-heritage-500/30 flex items-center justify-center">
                            <AudioWaveform className="w-12 h-12 text-wisdom-400" />
                          </div>
                        )}
                      </div>
                      <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                        {selectedMemory.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {selectedMemory.description}
                      </p>
                      <div className="space-y-2 text-sm">
                        {selectedMemory.location && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {selectedMemory.location}
                          </div>
                        )}
                        {selectedMemory.date && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {formatDate(selectedMemory.date, 'MMMM d, yyyy')}
                          </div>
                        )}
                      </div>
                      {selectedMemory.emotion && (
                        <Badge className={cn('mt-3', getEmotionColor(selectedMemory.emotion))}>
                          <Heart className="w-3 h-3 mr-1" />
                          {selectedMemory.emotion}
                        </Badge>
                      )}
                    </>
                  )}
                </div>

                {/* Chat Panel */}
                <div className="flex-1 flex flex-col">
                  <DialogHeader className="p-4 border-b border-border">
                    <DialogTitle className="flex items-center gap-2 font-display text-foreground">
                      <Sparkles className="w-5 h-5 text-wisdom-400" />
                      AI Memory Assistant
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                      Let&apos;s explore this memory together
                    </DialogDescription>
                  </DialogHeader>
                  <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                    <div className="space-y-4">
                      {messages.map((msg) => (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn(
                            'max-w-[85%] p-4 rounded-2xl',
                            msg.role === 'user'
                              ? 'ml-auto bg-heritage-600 text-white'
                              : 'mr-auto bg-muted text-foreground'
                          )}
                        >
                          {msg.content}
                        </motion.div>
                      ))}
                      {isAITyping && (
                        <div className="flex gap-1 p-4 bg-muted rounded-2xl max-w-[85%]">
                          <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                            className="w-2 h-2 bg-heritage-400 rounded-full"
                          />
                          <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                            className="w-2 h-2 bg-heritage-400 rounded-full"
                          />
                          <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                            className="w-2 h-2 bg-heritage-400 rounded-full"
                          />
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                  <div className="p-4 border-t border-border">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Share your thoughts about this memory..."
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        className="flex-1 bg-muted border-border text-foreground placeholder:text-muted-foreground"
                      />
                      <Button onClick={sendMessage} className="bg-heritage-600 hover:bg-heritage-700">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex gap-2 mt-3">
                      {aiPrompts.slice(0, 3).map((prompt, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          size="sm"
                          className="text-xs h-auto py-1.5 border-border text-foreground hover:bg-muted"
                          onClick={() => {
                            setInputMessage(prompt);
                          }}
                        >
                          {prompt.length > 30 ? prompt.slice(0, 30) + '...' : prompt}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
}
