'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Users, Plus, Heart, Link2, User, Search,
  Sparkles, ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const mockRelationships = [
  { id: '1', personName: 'Margaret Johnson', type: 'mother', photoUrl: 'https://images.pexels.com/photos/35888/amazon-woman-tear-rain.jpg', notes: 'My rock and inspiration. Taught me resilience through her own example.', connectedMemories: 12 },
  { id: '2', personName: 'Robert Johnson', type: 'father', photoUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg', notes: 'Showed me the value of hard work and integrity.', connectedMemories: 8 },
  { id: '3', personName: 'Sarah Johnson', type: 'spouse', photoUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg', notes: 'My partner in everything. Every beautiful moment has been with her.', connectedMemories: 24 },
  { id: '4', personName: 'Dr. Susan Chen', type: 'mentor', photoUrl: 'https://images.pexels.com/photo-5452201/pexels-photo-5452201.jpeg', notes: 'Guided my career and believed in me when I didn\'t.', connectedMemories: 5 },
  { id: '5', personName: 'Michael Torres', type: 'friend', photoUrl: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg', notes: 'Best friend since childhood. Our adventures are legendary.', connectedMemories: 15 },
  { id: '6', personName: 'Emma Johnson', type: 'child', photoUrl: 'https://images.pexels.com/photos/35888/amazon-woman-tear-rain.jpg', notes: 'My daughter, my heart walking outside my body.', connectedMemories: 18 },
];

const relationshipColors: Record<string, string> = {
  mother: 'bg-legacy-500',
  father: 'bg-memory-500',
  spouse: 'bg-legacy-600',
  sibling: 'bg-heritage-400',
  child: 'bg-heritage-500',
  mentor: 'bg-wisdom-500',
  friend: 'bg-memory-400',
  colleague: 'bg-muted',
  grandparent: 'bg-wisdom-400',
};

const relationshipLabels: Record<string, string> = {
  mother: 'Mother',
  father: 'Father',
  spouse: 'Spouse',
  sibling: 'Sibling',
  child: 'Child',
  mentor: 'Mentor',
  friend: 'Friend',
  colleague: 'Colleague',
  grandparent: 'Grandparent',
};

const mockLinkedMemories = [
  { id: '1', title: 'Sunday Kitchen Traditions', date: '1995-04-15', thumbnail: 'https://images.pexels.com/photos/23764/pexels-photo-23764.jpeg' },
  { id: '2', title: 'Her Famous Apple Pie Recipe', date: '1998-11-20', thumbnail: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg' },
  { id: '3', title: 'The Day She Taught Me to Drive', date: '2005-06-10', thumbnail: 'https://images.pexels.com/photos/9002592/pexels-photo-9002592.jpeg' },
];

export default function RelationshipsPage() {
  const [selectedRelationship, setSelectedRelationship] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredRelationships = mockRelationships.filter((r) =>
    r.personName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group relationships by type
  const groupedRelationships = filteredRelationships.reduce((acc, r) => {
    const type = r.type;
    if (!acc[type]) acc[type] = [];
    acc[type].push(r);
    return acc;
  }, {} as Record<string, typeof mockRelationships>);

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
                  <Users className="w-8 h-8 text-heritage-400" />
                  Relationship Network
                </h1>
                <p className="text-muted-foreground mt-1">
                  The people who shaped your story
                </p>
              </div>
              <Button
                className="bg-heritage-600 hover:bg-heritage-700"
                onClick={() => setShowAddModal(true)}
              >
                <Plus className="mr-2 w-4 h-4" />
                Add Connection
              </Button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Network Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="legacy-card">
                <CardHeader>
                  <CardTitle className="font-display text-foreground flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-wisdom-400" />
                    Your Network
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Visual map of your important connections
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Interactive Node Graph */}
                  <div className="relative h-[500px] bg-gradient-to-br from-heritage-500/10 via-muted to-wisdom-500/10 rounded-2xl overflow-hidden border border-border">
                    {/* SVG Lines connecting nodes */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      <defs>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#5ab03d" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
                        </linearGradient>
                      </defs>
                      {/* Lines from center (You) to others */}
                      <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="url(#lineGradient)" strokeWidth="2" />
                      <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="url(#lineGradient)" strokeWidth="2" />
                      <line x1="50%" y1="50%" x2="25%" y2="70%" stroke="url(#lineGradient)" strokeWidth="2" />
                      <line x1="50%" y1="50%" x2="75%" y2="70%" stroke="url(#lineGradient)" strokeWidth="2" />
                      <line x1="50%" y1="50%" x2="15%" y2="50%" stroke="url(#lineGradient)" strokeWidth="2" />
                      <line x1="50%" y1="50%" x2="85%" y2="50%" stroke="url(#lineGradient)" strokeWidth="2" />
                    </svg>

                    {/* Center Node (You) */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: 'spring' }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-heritage-500 to-heritage-700 flex items-center justify-center shadow-xl border-4 border-card">
                        <div className="text-center text-white">
                          <User className="w-8 h-8 mx-auto" />
                          <span className="text-xs font-medium">You</span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Relationship Nodes */}
                    {mockRelationships.map((relationship, index) => {
                      const positions = [
                        { left: '20%', top: '25%' },
                        { left: '80%', top: '25%' },
                        { left: '25%', top: '70%' },
                        { left: '75%', top: '70%' },
                        { left: '15%', top: '50%' },
                        { left: '85%', top: '50%' },
                      ];
                      const pos = positions[index % positions.length];
                      const color = relationshipColors[relationship.type] || 'bg-muted';

                      return (
                        <motion.div
                          key={relationship.id}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                          style={{ left: pos.left, top: pos.top }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
                          onClick={() => setSelectedRelationship(relationship)}
                          whileHover={{ scale: 1.1 }}
                        >
                          <div className={cn(
                            'w-16 h-16 rounded-full p-0.5 shadow-lg border-2 border-card',
                            color
                          )}>
                            <Avatar className="w-full h-full">
                              <AvatarImage src={relationship.photoUrl} />
                              <AvatarFallback className="bg-muted text-foreground">
                                {relationship.personName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="text-center mt-1">
                            <p className="text-xs font-medium text-foreground truncate w-20">
                              {relationship.personName.split(' ')[0]}
                            </p>
                            <Badge variant="outline" className="text-[10px] bg-card/80 mt-0.5 border-border text-muted-foreground">
                              {relationshipLabels[relationship.type]}
                            </Badge>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Relationship List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="legacy-card h-full">
                <CardHeader>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search connections..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-muted border-border text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-6">
                      {Object.entries(groupedRelationships).map(([type, relations]) => (
                        <div key={type}>
                          <h3 className="text-sm font-medium text-muted-foreground mb-2 capitalize flex items-center gap-2">
                            {relationshipLabels[type] || type}
                            <span className="text-xs bg-muted px-2 py-0.5 rounded-full border border-border">
                              {relations.length}
                            </span>
                          </h3>
                          <div className="space-y-2">
                            {relations.map((r) => (
                              <motion.div
                                key={r.id}
                                whileHover={{ x: 5 }}
                                className={cn(
                                  'flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors',
                                  selectedRelationship?.id === r.id
                                    ? 'bg-heritage-500/20 border border-heritage-500/30'
                                    : 'hover:bg-muted border border-transparent'
                                )}
                                onClick={() => setSelectedRelationship(r)}
                              >
                                <Avatar className="w-10 h-10">
                                  <AvatarImage src={r.photoUrl} />
                                  <AvatarFallback className={cn('text-white', relationshipColors[r.type])}>
                                    {r.personName.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm text-foreground truncate">
                                    {r.personName}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {r.connectedMemories} memories
                                  </p>
                                </div>
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Selected Relationship Detail */}
          {selectedRelationship && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {/* Details */}
              <Card className="legacy-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={selectedRelationship.photoUrl} />
                      <AvatarFallback className={cn('text-white', relationshipColors[selectedRelationship.type])}>
                        {selectedRelationship.personName.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-xl font-display font-semibold text-foreground">
                          {selectedRelationship.personName}
                        </h2>
                        <Badge className={cn('text-white', relationshipColors[selectedRelationship.type])}>
                          {relationshipLabels[selectedRelationship.type]}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4">
                        {selectedRelationship.notes}
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-heritage-600 hover:bg-heritage-700">
                          <Plus className="mr-1 w-4 h-4" />
                          Add Memory
                        </Button>
                        <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted">
                          <Link2 className="mr-1 w-4 h-4" />
                          Link Memory
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Linked Memories */}
              <Card className="legacy-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg text-foreground flex items-center gap-2">
                    <Heart className="w-5 h-5 text-legacy-400" />
                    Shared Memories
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Moments involving {selectedRelationship.personName.split(' ')[0]}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3">
                    {mockLinkedMemories.map((memory) => (
                      <motion.div
                        key={memory.id}
                        whileHover={{ scale: 1.05 }}
                        className="aspect-square rounded-xl overflow-hidden cursor-pointer relative group"
                      >
                        <img
                          src={memory.thumbnail}
                          alt={memory.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <p className="text-white text-center text-xs px-2 font-medium">
                            {memory.title}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full mt-4 text-heritage-400 hover:text-heritage-300 hover:bg-muted">
                    View all {selectedRelationship.connectedMemories} memories
                    <ChevronRight className="ml-1 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
