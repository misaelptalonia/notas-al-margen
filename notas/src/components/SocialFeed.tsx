import React, { useState } from 'react';
import { Post, Comment } from '../types';
import { MessageSquare, Heart, Send, PenTool, Share2, Award, User } from 'lucide-react';

interface SocialFeedProps {
  posts: Post[];
  onAddPost: (content: string) => void;
  onLikePost: (postId: string) => void;
  onAddComment: (postId: string, commentContent: string) => void;
  userRole: string;
}

export default function SocialFeed({ posts, onAddPost, onLikePost, onAddComment, userRole }: SocialFeedProps) {
  const [newPostContent, setNewPostContent] = useState('');
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    onAddPost(newPostContent);
    setNewPostContent('');
  };

  const handleCommentSubmit = (postId: string) => {
    const text = commentInputs[postId] || '';
    if (!text.trim()) return;
    onAddComment(postId, text);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto px-4 md:px-0">
      {/* Create Post Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 shadow-sm">
        <h3 className="text-stone-300 font-sans font-medium text-sm flex items-center gap-2 mb-3">
          <PenTool className="w-4 h-4 text-amber-500" />
          <span>Escribe una nota al margen para la comunidad</span>
        </h3>
        <form onSubmit={handlePostSubmit} className="space-y-3">
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="¿En qué estás pensando hoy? Comparte fragmentos de tu manuscrito, dudas estilísticas o recomendaciones..."
            className="w-full min-h-[100px] bg-stone-950 text-stone-200 border border-stone-800 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 rounded-lg p-3 text-sm resize-none outline-none transition-all placeholder:text-stone-600"
          />
          <div className="flex justify-between items-center pt-2 border-t border-stone-800/60">
            <span className="text-xs text-stone-500">
              Por cada publicación sumas <strong className="text-amber-500 font-medium">5 MargenCoins 🪙</strong>
            </span>
            <button
              type="submit"
              className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-sans font-bold text-xs py-2 px-4 rounded-md transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publicar</span>
            </button>
          </div>
        </form>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-stone-900 border border-stone-800 rounded-xl p-5 shadow-sm space-y-4 transition-all">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-stone-800"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-semibold text-sm text-stone-200">{post.author.name}</span>
                    <span className="text-[10px] bg-stone-800 text-amber-500 font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {post.author.role}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 font-mono">@{post.author.handle}</p>
                </div>
              </div>
              <span className="text-xs text-stone-500 font-mono">{post.timestamp}</span>
            </div>

            {/* Content */}
            <p className="text-stone-300 font-sans text-sm leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-6 pt-2 border-t border-stone-800/40 text-stone-400 text-xs">
              <button
                onClick={() => onLikePost(post.id)}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 ${
                  post.likedByMe ? 'text-rose-500 font-semibold' : 'hover:text-rose-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-rose-500' : ''}`} />
                <span>{post.likes} Me gusta</span>
              </button>

              <button
                onClick={() => setActiveCommentId(activeCommentId === post.id ? null : post.id)}
                className="flex items-center gap-1.5 hover:text-amber-500 transition-colors cursor-pointer py-1"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{post.comments.length} Comentarios</span>
              </button>

              <button className="flex items-center gap-1.5 hover:text-stone-200 transition-colors cursor-pointer py-1 ml-auto">
                <Share2 className="w-4 h-4" />
                <span>Compartir</span>
              </button>
            </div>

            {/* Comments Thread Area */}
            {activeCommentId === post.id && (
              <div className="pt-4 border-t border-stone-800 space-y-4 bg-stone-950/40 -mx-5 -mb-5 p-5 rounded-b-xl">
                {post.comments.length > 0 ? (
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {post.comments.map((comm) => (
                      <div key={comm.id} className="flex gap-2.5 items-start text-xs text-stone-300">
                        <img
                          src={comm.avatar}
                          alt={comm.author}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-full object-cover border border-stone-800"
                        />
                        <div className="bg-stone-900 border border-stone-800 rounded-lg p-2.5 flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-stone-200">{comm.author}</span>
                            <span className="text-[10px] text-stone-500">{comm.timestamp}</span>
                          </div>
                          <p className="text-stone-300 font-sans leading-relaxed">{comm.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-stone-500 italic text-center py-2">
                    Aún no hay anotaciones en el margen. ¡Escribe el primero!
                  </p>
                )}

                {/* Add Comment Input */}
                <div className="flex gap-2 text-xs pt-1">
                  <input
                    type="text"
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => {
                      const text = e.target.value;
                      setCommentInputs(prev => ({ ...prev, [post.id]: text }));
                    }}
                    placeholder="Escribe tu réplica en el margen..."
                    className="flex-1 bg-stone-900 border border-stone-800 focus:border-amber-600 rounded-lg py-2 px-3 text-stone-100 outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCommentSubmit(post.id);
                    }}
                  />
                  <button
                    onClick={() => handleCommentSubmit(post.id)}
                    className="bg-zinc-800 hover:bg-zinc-700 text-stone-200 p-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-amber-500" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
