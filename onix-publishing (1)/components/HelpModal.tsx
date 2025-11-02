
import React, { useState, useRef, useEffect } from 'react';
import { askAI } from '../services/geminiService';
import { X, Send, Bot, User, Loader } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Message = {
  sender: 'user' | 'ai';
  text: string;
};

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: '¡Hola! Soy tu asistente de IA. ¿Cómo puedo ayudarte con tus dudas sobre la industria musical hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await askAI(input);
      const aiMessage: Message = { sender: 'ai', text: aiResponse };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error al contactar la IA:', error);
      const errorMessage: Message = { sender: 'ai', text: 'Lo siento, he tenido un problema al procesar tu pregunta. Por favor, inténtalo de nuevo.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col border border-gray-700">
        <header className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <Bot className="text-indigo-400" size={24}/>
            <h2 className="text-lg font-semibold text-white">Asistente Musical IA</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
              {msg.sender === 'ai' && <div className="flex-shrink-0 bg-gray-700 p-2 rounded-full"><Bot size={20} className="text-indigo-300"/></div>}
              <div className={`max-w-md p-3 rounded-xl ${msg.sender === 'ai' ? 'bg-gray-700 text-gray-200' : 'bg-indigo-600 text-white'}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
               {msg.sender === 'user' && <div className="flex-shrink-0 bg-gray-700 p-2 rounded-full"><User size={20} className="text-gray-300"/></div>}
            </div>
          ))}
           {isLoading && (
            <div className="flex items-start gap-3">
               <div className="flex-shrink-0 bg-gray-700 p-2 rounded-full"><Bot size={20} className="text-indigo-300"/></div>
              <div className="max-w-md p-3 rounded-xl bg-gray-700 text-gray-200 flex items-center gap-2">
                <Loader className="animate-spin" size={20} />
                <span>Pensando...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-4 border-t border-gray-700">
          <div className="flex items-center gap-2 bg-gray-700 rounded-lg p-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pregunta sobre publishing, regalías, PROs..."
              className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none px-2"
              disabled={isLoading}
            />
            <button onClick={handleSend} disabled={isLoading || input.trim() === ''} className="bg-indigo-600 p-2 rounded-md text-white disabled:bg-indigo-800 disabled:cursor-not-allowed hover:bg-indigo-500 transition-colors">
              <Send size={20} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default HelpModal;
