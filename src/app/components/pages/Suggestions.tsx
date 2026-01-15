import React from 'react';
import { useAyurveda } from '@/context/AyurvedaContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Heart, Trash2, MessageCircle } from 'lucide-react';
import Masonry from 'react-responsive-masonry';

export const Suggestions: React.FC = () => {
  const { savedSuggestions, removeSuggestion } = useAyurveda();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl text-[#3A3A3A] mb-2 flex items-center gap-3">
          <Heart className="w-10 h-10 text-[#8DAA91] fill-[#8DAA91]" />
          Saved Suggestions
        </h1>
        <p className="text-[#717182]">Your personalized AI remedies and wellness advice</p>
      </div>

      {savedSuggestions.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <Heart className="w-16 h-16 text-[#8DAA91] mx-auto mb-4 opacity-50" />
            <h3 className="text-xl text-[#3A3A3A] mb-2">No Saved Suggestions Yet</h3>
            <p className="text-[#717182] mb-6">
              Save remedies from Chat Guru to build your personal wellness vault
            </p>
          </CardContent>
        </Card>
      ) : (
        <Masonry columnsCount={3} gutter="24px">
          {savedSuggestions.map((suggestion) => (
            <Card
              key={suggestion.id}
              className="hover:shadow-lg transition-shadow border-l-4 border-l-[#8DAA91]"
            >
              <CardHeader>
                <CardTitle className="text-lg text-[#3A3A3A] flex items-start justify-between gap-2">
                  <span className="flex-1">{suggestion.title}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSuggestion(suggestion.id)}
                    className="text-[#d4183d] hover:text-[#d4183d] hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-3">
                  <div className="flex items-center gap-2 text-sm text-[#717182] mb-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>{suggestion.source}</span>
                  </div>
                  <p className="text-[#3A3A3A] whitespace-pre-wrap">{suggestion.content}</p>
                </div>
                <div className="text-xs text-[#717182] pt-3 border-t border-[rgba(141,170,145,0.2)]">
                  Saved on {new Date(suggestion.timestamp).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </Masonry>
      )}
    </div>
  );
};
