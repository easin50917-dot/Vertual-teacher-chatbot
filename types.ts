
export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum MadrasaInfo {
  NAME = "আটুলিয়া সোহরাবিয়া দাখিল মাদ্রাসা",
  SECTIONS = "ইবতেদায়ি, দাখিল, হিফজ, নুরানি",
  LOCATION = "আটুলিয়া, সাতক্ষীরা"
}
