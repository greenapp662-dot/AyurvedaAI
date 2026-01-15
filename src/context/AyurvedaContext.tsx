import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import ayurvedaData from '@/data/ayurveda-data.json';

export interface UserProfile {
  name: string;
  doshaBalance: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  allergies: string[];
  goals: string[];
  assessmentHistory: Array<{
    date: string;
    vata: number;
    pitta: number;
    kapha: number;
  }>;
}

export interface SavedSuggestion {
  id: string;
  title: string;
  content: string;
  source: string;
  timestamp: string;
}

export interface CalendarRemedy {
  day: number;
  timeSlot: string;
  remedyId: string;
  type: 'drink' | 'yoga';
  completed: boolean;
}

interface AyurvedaContextType {
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  savedSuggestions: SavedSuggestion[];
  addSuggestion: (suggestion: Omit<SavedSuggestion, 'id' | 'timestamp'>) => void;
  removeSuggestion: (id: string) => void;
  calendarRemedies: CalendarRemedy[];
  setCalendarRemedies: (remedies: CalendarRemedy[]) => void;
  toggleRemedyCompletion: (day: number, timeSlot: string, remedyId: string) => void;
  starRating: number;
  drinks: typeof ayurvedaData.drinks;
  yogaPoses: typeof ayurvedaData.yogaPoses;
  timeSlots: typeof ayurvedaData.timeSlots;
  checkSafety: (remedyId: string, userAllergies: string[]) => { safe: boolean; warnings: string[] };
}

const AyurvedaContext = createContext<AyurvedaContextType | undefined>(undefined);

export const useAyurveda = () => {
  const context = useContext(AyurvedaContext);
  if (!context) {
    throw new Error('useAyurveda must be used within AyurvedaProvider');
  }
  return context;
};

export const AyurvedaProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('ayurveda-profile');
    return saved
      ? JSON.parse(saved)
      : {
          name: 'Guest',
          doshaBalance: { vata: 33, pitta: 33, kapha: 34 },
          allergies: [],
          goals: [],
          assessmentHistory: [],
        };
  });

  const [savedSuggestions, setSavedSuggestions] = useState<SavedSuggestion[]>(() => {
    const saved = localStorage.getItem('ayurveda-suggestions');
    return saved ? JSON.parse(saved) : [];
  });

  const [calendarRemedies, setCalendarRemedies] = useState<CalendarRemedy[]>(() => {
    const saved = localStorage.getItem('ayurveda-calendar');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('ayurveda-profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('ayurveda-suggestions', JSON.stringify(savedSuggestions));
  }, [savedSuggestions]);

  useEffect(() => {
    localStorage.setItem('ayurveda-calendar', JSON.stringify(calendarRemedies));
  }, [calendarRemedies]);

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...profile }));
  };

  const addSuggestion = (suggestion: Omit<SavedSuggestion, 'id' | 'timestamp'>) => {
    const newSuggestion: SavedSuggestion = {
      ...suggestion,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    setSavedSuggestions((prev) => [newSuggestion, ...prev]);
  };

  const removeSuggestion = (id: string) => {
    setSavedSuggestions((prev) => prev.filter((s) => s.id !== id));
  };

  const toggleRemedyCompletion = (day: number, timeSlot: string, remedyId: string) => {
    setCalendarRemedies((prev) =>
      prev.map((remedy) =>
        remedy.day === day && remedy.timeSlot === timeSlot && remedy.remedyId === remedyId
          ? { ...remedy, completed: !remedy.completed }
          : remedy
      )
    );
  };

  // Calculate star rating based on completed remedies
  const starRating = Math.min(
    5,
    Math.floor(
      (calendarRemedies.filter((r) => r.completed).length / Math.max(calendarRemedies.length, 1)) * 5
    )
  );

  // Check if a remedy is safe based on user allergies
  const checkSafety = (remedyId: string, userAllergies: string[]) => {
    const drink = ayurvedaData.drinks.find((d) => d.id === remedyId);
    if (!drink) return { safe: true, warnings: [] };

    const warnings: string[] = [];
    drink.allergens.forEach((allergen) => {
      if (userAllergies.includes(allergen)) {
        warnings.push(`Contains ${allergen}`);
      }
    });

    return {
      safe: warnings.length === 0,
      warnings,
    };
  };

  return (
    <AyurvedaContext.Provider
      value={{
        userProfile,
        updateUserProfile,
        savedSuggestions,
        addSuggestion,
        removeSuggestion,
        calendarRemedies,
        setCalendarRemedies,
        toggleRemedyCompletion,
        starRating,
        drinks: ayurvedaData.drinks,
        yogaPoses: ayurvedaData.yogaPoses,
        timeSlots: ayurvedaData.timeSlots,
        checkSafety,
      }}
    >
      {children}
    </AyurvedaContext.Provider>
  );
};
