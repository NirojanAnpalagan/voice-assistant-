
import React, { useState } from 'react';

interface VoiceControlProps {
  onSend: (text: string) => void;
  isRecording: boolean;
  toggleRecording: () => void;
  isMuted: boolean;
  toggleMute: () => void;
  isSpeaking: boolean;
}

const VoiceControl: React.FC<VoiceControlProps> = ({ onSend, isRecording, toggleRecording, isMuted, toggleMute, isSpeaking }) => {
  const [inputText, setInputText] = useState('');

  const handleSendClick = () => {
    if (inputText.trim()) {
      onSend(inputText);
      setInputText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendClick();
    }
  };

  return (
    <div className="p-4 bg-black bg-opacity-20 mt-auto rounded-lg">
      <div className="flex items-center space-x-4">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={isRecording ? "Listening..." : "Type your message or use the mic..."}
          className="flex-1 bg-gray-800 border border-gray-600 rounded-full py-3 px-6 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
        />
        <button
          onClick={handleSendClick}
          className="bg-indigo-600 text-white rounded-full p-3 hover:bg-indigo-500 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
          disabled={!inputText.trim()}
        >
          <i className="fas fa-paper-plane"></i>
        </button>
        <button
          onClick={toggleRecording}
          className={`relative rounded-full p-4 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${
            isRecording ? 'bg-red-600 text-white focus:ring-red-500' : 'bg-purple-600 text-white hover:bg-purple-500 focus:ring-purple-500'
          }`}
        >
          {isRecording && <div className="absolute inset-0 bg-red-500 rounded-full animate-ping"></div>}
          <i className="fas fa-microphone"></i>
        </button>
        <button onClick={toggleMute} className="text-gray-400 hover:text-white transition-colors">
            {isSpeaking ? (
                 <i className="fa-solid fa-waveform-lines text-purple-400 text-2xl"></i>
            ) : isMuted ? (
                <i className="fas fa-volume-mute text-2xl"></i>
            ) : (
                <i className="fas fa-volume-up text-2xl"></i>
            )}
        </button>
      </div>
    </div>
  );
};

export default VoiceControl;
