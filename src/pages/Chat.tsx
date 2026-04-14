import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Input } from '@/src/components/ui/Input';
import { Button } from '@/src/components/ui/Button';
import { VirtualDoctor } from '@/src/components/doctor/VirtualDoctor';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { getGeminiResponse } from '@/src/lib/gemini';
import { db, auth, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

export const Chat = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'chats', auth.currentUser.uid, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      if (msgs.length === 0) {
        setMessages([{
          role: 'assistant',
          content: "Hello! I'm Dr. Healix, your AI medical assistant. How can I help you today? Please remember that I am an AI and not a replacement for professional medical advice.",
          timestamp: new Date()
        }]);
      } else {
        setMessages(msgs);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `chats/${auth.currentUser?.uid}/messages`);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !auth.currentUser) return;

    const userText = input;
    setInput('');
    setIsLoading(true);

    try {
      // Save user message to Firestore
      await addDoc(collection(db, 'chats', auth.currentUser.uid, 'messages'), {
        role: 'user',
        content: userText,
        senderId: auth.currentUser.uid,
        timestamp: serverTimestamp()
      });

      const history = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const response = await getGeminiResponse(userText, history);

      // Save assistant message to Firestore
      await addDoc(collection(db, 'chats', auth.currentUser.uid, 'messages'), {
        role: 'assistant',
        content: response,
        senderId: 'ai-doctor',
        timestamp: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `chats/${auth.currentUser.uid}/messages`);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-12rem)]">
      {/* 3D Doctor View */}
      <div className="lg:col-span-1 space-y-6">
        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-blue-500" size={20} />
              Dr. Healix
            </CardTitle>
            <CardDescription>AI-Powered 3D Virtual Assistant</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-center gap-6">
            <VirtualDoctor />
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-xs text-blue-700 font-medium leading-relaxed">
                  "I can help you understand symptoms, suggest specialists, or explain hospital procedures. Just type your question in the chat."
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['Symptom Check', 'Find Doctor', 'Lab Results', 'Billing Help'].map(topic => (
                  <Button key={topic} variant="outline" size="sm" className="text-[10px]" onClick={() => setInput(topic)}>
                    {topic}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chat Interface */}
      <Card className="lg:col-span-2 flex flex-col overflow-hidden">
        <CardHeader className="border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Consultation Chat</CardTitle>
              <CardDescription>Real-time interaction with AI</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Online</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                  msg.role === 'user' ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                )}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                  msg.role === 'user' 
                    ? "bg-blue-600 text-white rounded-tr-none" 
                    : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"
                )}>
                  <div className="prose prose-sm max-w-none prose-slate">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <div className="flex gap-4 max-w-[85%] mr-auto">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <Bot size={16} />
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-100 rounded-tl-none flex gap-1">
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </CardContent>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <Input 
              placeholder="Describe your symptoms or ask a question..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="bg-white"
            />
            <Button type="submit" disabled={isLoading || !input.trim()} size="icon">
              <Send size={18} />
            </Button>
          </form>
          <p className="text-[10px] text-center text-slate-400 mt-2">
            AI can make mistakes. Check important info.
          </p>
        </div>
      </Card>
    </div>
  );
};

import { cn } from '@/src/lib/utils';
