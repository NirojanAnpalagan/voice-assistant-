
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}


export interface Package {
  name: string;
  team: string;
  coverage: string;
  album: string;
  video: string;
  frames: string;
  icon: React.ElementType;
}

export interface BookingDetails {
    name: string;
    phone: string;
    email: string;
    eventDate: string;
    eventType: string;
    package: string;
    location: string;
    notes: string;
}
