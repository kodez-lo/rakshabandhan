import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Flame, ShieldCheck, HeartHandshake, Crown, Heart, Plus, Bookmark, Calendar } from 'lucide-react';
import { MEMORY_STORIES } from '../data/rakhiData';
import { UserMemory } from '../types';
import { soundManager } from '../utils/audio';
import { readMemories, writeMemories } from '../utils/storage';

export const MemorySection: React.FC = () => {
  const [userMemories, setUserMemories] = useState<UserMemory[]>(() => readMemories<UserMemory>());

  const [newTitle, setNewTitle] = useState('');
  const [newStory, setNewStory] = useState('');
  const [newYear, setNewYear] = useState(String(new Date().getFullYear()));
  const [newAuthor, setNewAuthor] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  React.useEffect(() => {
    writeMemories(userMemories);
  }, [userMemories]);

  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-5 h-5 text-[#F5C451]" />,
    Flame: <Flame className="w-5 h-5 text-[#E11D48]" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#A855F7]" />,
    HeartHandshake: <HeartHandshake className="w-5 h-5 text-[#F43F5E]" />,
    Crown: <Crown className="w-5 h-5 text-[#D4AF37]" />,
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStory.trim()) return;

    soundManager.playSparkleCelebration();
    const created: UserMemory = {
      id: `mem-${Date.now()}`,
      title: newTitle.trim(),
      story: newStory.trim(),
      year: newYear.trim() || 'Timeless',
      author: newAuthor.trim() || 'Anonymous Siblings'
    };

    setUserMemories((current) => [created, ...current]);
    setNewTitle('');
    setNewStory('');
    setNewAuthor('');
    setIsAdding(false);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#D4AF37', '#F5C451', '#8F1239']
    });
  };

  return (
    <section id="memories" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center space-x-2 px-4 py-1 rounded-full bg-[#8F1239]/30 border border-[#D4AF37]/30 text-xs font-mono tracking-widest text-[#F5C451] uppercase">
          <Heart className="w-3.5 h-3.5 text-[#F5C451] fill-[#F5C451]" />
          <span>NOSTALGIA & EMOTION</span>
        </div>

        <h2 className="font-decorative text-3xl sm:text-5xl font-extrabold tracking-wide text-[#FFF7E6]">
          MORE THAN <span className="gold-gradient-text">A THREAD.</span>
        </h2>

        <p className="text-sm sm:text-base text-[#FFF7E6]/80 max-w-xl mx-auto leading-relaxed">
          Rakhi is not merely a woven thread—it is the living archive of our laughter, childhood mischief, silent tears, and an unspoken promise that stands the test of time.
        </p>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
        {MEMORY_STORIES.map((chapter) => (
          <div
            key={chapter.id}
            className="glass-gold-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(212,175,55,0.2)] relative overflow-hidden group"
          >
            {/* Top Chapter Tag & Icon */}
            <div className="flex justify-between items-center relative z-10">
              <span className="text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-[#1F0A14] border border-[#D4AF37]/30 text-[#F5C451]">
                {chapter.tag}
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#0A0508] border border-[#D4AF37]/30 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                {iconMap[chapter.iconName] || <Sparkles className="w-5 h-5 text-[#F5C451]" />}
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-2 relative z-10">
              <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#FFF7E6] group-hover:text-[#F5C451] transition-colors leading-snug">
                {chapter.title}
              </h3>
              <p className="text-xs text-[#F5C451]/80 font-medium">
                {chapter.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-[#FFF7E6]/75 leading-relaxed pt-1">
                {chapter.description}
              </p>
            </div>

            {/* Quote Footer */}
            <div className="pt-3 border-t border-[#D4AF37]/20 relative z-10">
              <p className="font-serif-luxury text-xs text-[#FFF7E6]/90 italic leading-relaxed">
                {chapter.quote}
              </p>
            </div>
          </div>
        ))}

        {/* Action Card: Add Memory Capsule */}
        <div className="glass-gold-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-2 border-dashed border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all bg-gradient-to-br from-[#1F0A14]/70 to-[#0A0508]/90 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-[#8F1239] to-[#D4AF37] p-0.5 flex items-center justify-center shadow-lg">
            <div className="w-full h-full rounded-2xl bg-[#0A0508] flex items-center justify-center">
              <Bookmark className="w-6 h-6 text-[#F5C451]" />
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="font-serif-luxury font-bold text-lg text-[#FFF7E6]">
              Your Sacred Sibling Memory
            </h3>
            <p className="text-xs text-[#FFF7E6]/70 leading-relaxed">
              Capture a private memory, unforgettable secret joke, or childhood adventure in this digital time capsule.
            </p>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#F5C451] text-[#0A0508] font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center space-x-2 shadow-md hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>{isAdding ? 'Close Editor' : 'Write A Sibling Memory'}</span>
          </button>
        </div>
      </div>

      {/* Memory Form Drawer */}
      {isAdding && (
        <div className="max-w-2xl mx-auto glass-gold-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/40 shadow-2xl space-y-4 mb-16 animate-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-center border-b border-[#D4AF37]/20 pb-3">
            <h4 className="font-serif-luxury font-bold text-base text-[#FFF7E6] flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#F5C451]" />
              <span>Record New Sibling Memory</span>
            </h4>
            <span className="text-xs text-[#F5C451]/80 font-mono">TIME CAPSULE</span>
          </div>

          <form onSubmit={handleAddMemory} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#F5C451]">Memory Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. The Treehouse Adventure"
                  className="w-full px-3 py-2 bg-[#0A0508] border border-[#D4AF37]/30 rounded-xl text-xs text-[#FFF7E6] focus:outline-none focus:border-[#F5C451]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#F5C451]">Year / Era</label>
                <input
                  type="text"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                  placeholder="e.g. 2019"
                  className="w-full px-3 py-2 bg-[#0A0508] border border-[#D4AF37]/30 rounded-xl text-xs text-[#FFF7E6] focus:outline-none focus:border-[#F5C451]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#F5C451]">The Story / What Happened?</label>
              <textarea
                rows={3}
                required
                value={newStory}
                onChange={(e) => setNewStory(e.target.value)}
                placeholder="Tell the funny, touching or memorable story..."
                className="w-full p-3 bg-[#0A0508] border border-[#D4AF37]/30 rounded-xl text-xs text-[#FFF7E6] focus:outline-none focus:border-[#F5C451] resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#F5C451]">Your Names</label>
              <input
                type="text"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                placeholder="e.g. Priya & Rohit"
                className="w-full px-3 py-2 bg-[#0A0508] border border-[#D4AF37]/30 rounded-xl text-xs text-[#FFF7E6] focus:outline-none focus:border-[#F5C451]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8F1239] via-[#D4AF37] to-[#8F1239] text-[#0A0508] font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 fill-[#0A0508]" />
              <span>Save To RakhiVerse Capsule</span>
            </button>
          </form>
        </div>
      )}

      {/* User Captured Memories List */}
      {userMemories.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Bookmark className="w-4 h-4 text-[#F5C451]" />
            <h4 className="font-serif-luxury font-bold text-base text-[#FFF7E6]">
              Your Personal Sibling Capsules ({userMemories.length})
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userMemories.map((mem) => (
              <div
                key={mem.id}
                className="p-5 rounded-2xl bg-[#14080E]/80 border border-[#D4AF37]/30 space-y-2 relative shadow-lg"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#F5C451]">{mem.title}</span>
                  <span className="text-[10px] font-mono text-[#FFF7E6]/50 flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-[#D4AF37]" />
                    <span>{mem.year}</span>
                  </span>
                </div>
                <p className="text-xs text-[#FFF7E6]/80 leading-relaxed italic">
                  "{mem.story}"
                </p>
                <div className="text-[10px] font-mono text-[#FFF7E6]/50 text-right pt-1">
                  — {mem.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
