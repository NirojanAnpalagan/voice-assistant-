
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Message, ChatMessage, BookingDetails } from './types';
import { SYSTEM_INSTRUCTION, PACKAGES } from './constants';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import VoiceControl from './components/VoiceControl';
import BookingModal from './components/BookingModal';
import PackageShowcase from './components/PackageShowcase';

// FIX: Define types for Web Speech API to avoid TypeScript errors. These types are not present in default DOM typings.
interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  start(): void;
  stop(): void;
  onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => any) | null;
  onend: ((this: SpeechRecognition, ev: Event) => any) | null;
  onerror: ((this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => any) | null;
}

interface SpeechRecognitionStatic {
  new (): SpeechRecognition;
}

// Polyfill for browser compatibility
// FIX: Use a different name for the variable to avoid conflicting with the SpeechRecognition interface type,
// and cast window to `any` to access browser-specific APIs not in default typings.
const SpeechRecognitionAPI: SpeechRecognitionStatic | undefined =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
let recognition: SpeechRecognition | null = null;
if (SpeechRecognitionAPI) {
  recognition = new SpeechRecognitionAPI();
  recognition.continuous = true;
  recognition.lang = 'en-US';
  recognition.interimResults = true;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Welcome to NJ Cinematic Universe! I'm your personal assistant. How can I help you with your wedding photography and videography needs today?",
      sender: 'ai',
    },
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const aiRef = useRef<GoogleGenAI | null>(null);

  useEffect(() => {
    if (process.env.API_KEY) {
      aiRef.current = new GoogleGenAI({ apiKey: process.env.API_KEY });
    } else {
      console.error("API_KEY environment variable not set.");
    }
  }, []);

  const handleBookingSubmit = (details: BookingDetails) => {
    console.log('Booking Submitted:', details);
    setIsBookingModalOpen(false);
    const bookingConfirmation = `Thank you, ${details.name}! Your consultation request has been received. We will contact you soon at ${details.email} or ${details.phone} to discuss your ${details.eventType} on ${details.eventDate}.`;
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text: bookingConfirmation, sender: 'ai' },
    ]);
  };
  
  const processToolCall = (text: string) => {
      try {
        const toolCall = JSON.parse(text);
        if (toolCall.tool_code === "open_booking_form") {
          setIsBookingModalOpen(true);
          return "Sure, please fill out this form to book a consultation and I'll get that scheduled for you.";
        }
      } catch (error) {
        // Not a tool call, just regular text
      }
      return text;
  };

  const generateResponse = useCallback(async (prompt: string, history: ChatMessage[]) => {
    if (!aiRef.current) {
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), text: "Sorry, the AI service is not configured. Please check the API key.", sender: 'ai' },
      ]);
      return;
    }
    setIsAiResponding(true);
    
    try {
      const chat = aiRef.current.chats.create({
        model: 'gemini-2.5-flash',
        history,
        config: { systemInstruction: SYSTEM_INSTRUCTION },
      });
      const response = await chat.sendMessage({ message: prompt });
      const rawText = response.text;
      
      const processedText = processToolCall(rawText);

      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), text: processedText, sender: 'ai' },
      ]);

      if (!isMuted) {
        speak(processedText);
      }
    } catch (error) {
      console.error('Error generating response:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: "I'm having trouble connecting right now. Please try again in a moment.",
          sender: 'ai',
        },
      ]);
    } finally {
      setIsAiResponding(false);
    }
  }, [isMuted]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = (text: string) => {
    if (text.trim() === '') return;
    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);

    const history: ChatMessage[] = messages.map((msg) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));
    
    generateResponse(text, history);
  };

  const toggleRecording = () => {
    if (!recognition) return;
    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      recognition.start();
      setIsRecording(true);
    }
  };

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interimTranscript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript) {
        handleSend(finalTranscript);
      }
    };
    
    recognition.onend = () => {
        setIsRecording(false);
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
    };
    
    return () => {
      if (recognition) {
        recognition.stop();
      }
      window.speechSynthesis.cancel();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleMute = () => {
      setIsMuted(prev => {
          const newMutedState = !prev;
          if (newMutedState) {
              window.speechSynthesis.cancel();
              setIsSpeaking(false);
          }
          return newMutedState;
      });
  }

  return (
    <div className="flex flex-col h-screen font-sans bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800">
      <Header />
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <main className="flex-1 flex flex-col p-4 md:p-6">
          <ChatWindow messages={messages} isAiResponding={isAiResponding} />
          <VoiceControl
            onSend={handleSend}
            isRecording={isRecording}
            toggleRecording={toggleRecording}
            isMuted={isMuted}
            toggleMute={toggleMute}
            isSpeaking={isSpeaking}
          />
        </main>
        <aside className="w-full md:w-1/3 lg:w-1/4 bg-black bg-opacity-20 p-4 overflow-y-auto border-l border-purple-700/30">
          <PackageShowcase packages={PACKAGES} onBook={() => setIsBookingModalOpen(true)} />
        </aside>
      </div>
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onSubmit={handleBookingSubmit}
      />
    </div>
  );
};

export default App;
