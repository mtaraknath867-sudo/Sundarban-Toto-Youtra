export interface BookingData {
  name: string;
  phone: string;
  date: string;
  time: string;
  route: string;
  passengers: number;
  notes?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum RouteOption {
  NAMKHANA_TO_BAKKHALI = 'Namkhana Station to Bakkhali (Toto)',
  NAMKHANA_TO_MOUSUNI = 'Namkhana Station to Mousuni Island (Toto)',
  SIGHTSEEING = 'Full Day Sightseeing (Toto)',
  HOTEL_BAKKHALI = 'Hotel Booking - Bakkhali (Low Budget)',
  HOTEL_MOUSUNI = 'Hotel/Tent Booking - Mousuni (Low Budget)'
}