import React, { useState } from 'react';
import { useAyurveda } from '@/context/AyurvedaContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { MessageCircle, Send, Heart, Bot, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/app/components/ui/dialog';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const ChatGuru: React.FC = () => {
  const { addSuggestion, userProfile } = useAyurveda();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Namaste ${userProfile.name}! 🙏 I am your Ayurvedic Chat Guru. I can provide personalized wellness advice based on your dosha balance and health goals. How may I assist you today?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [messageToSave, setMessageToSave] = useState<Message | null>(null);
  const [suggestionTitle, setSuggestionTitle] = useState('');

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Dosha-specific responses
    if (lowerMessage.includes('vata') || lowerMessage.includes('anxiety') || lowerMessage.includes('stress')) {
      return `For Vata balance and stress relief, I recommend:\n\n1. Warm Ashwagandha Latte (D004) - Take this in the morning to ground your energy\n2. Practice Balasana (Child's Pose - P005) daily for 5 minutes\n3. Apply warm sesame oil massage before bed\n4. Drink warm Ginger Tea (D002) throughout the day\n\nVata types benefit from warmth, routine, and calming practices.`;
    }

    if (lowerMessage.includes('pitta') || lowerMessage.includes('anger') || lowerMessage.includes('heat')) {
      return `For Pitta balance and cooling, I suggest:\n\n1. Cooling Mint Cooler (D013) in the afternoon\n2. Practice Paschimottanasana (Seated Forward Bend - P009)\n3. Avoid spicy foods and opt for sweet, bitter tastes\n4. Rose Water Drink (D020) can help calm Pitta fire\n\nPitta types need cooling, calming practices and moderate exercise.`;
    }

    if (lowerMessage.includes('kapha') || lowerMessage.includes('weight') || lowerMessage.includes('energy')) {
      return `For Kapha balance and energy boost:\n\n1. Trikatu Tea (D035) in the morning to stimulate metabolism\n2. Practice Surya Namaskar (Sun Salutations) with poses like Bhujangasana (Cobra - P004)\n3. Vigorous exercise like Virabhadrasana (Warrior poses - P006, P007)\n4. Reduce heavy, oily foods; favor light, warm meals\n\nKapha types benefit from stimulation, movement, and warmth.`;
    }

    // Sleep issues
    if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia')) {
      return `For better sleep quality:\n\n1. Nutmeg Milk (D051) 30 minutes before bed\n2. Passionflower Tea (D100) for relaxation\n3. Practice Viparita Karani (Legs-Up-The-Wall - P043) for 10 minutes\n4. Establish a consistent bedtime routine\n5. Avoid screens 1 hour before sleep\n\nThese remedies calm the nervous system and promote restful sleep.`;
    }

    // Digestion
    if (lowerMessage.includes('digestion') || lowerMessage.includes('bloat') || lowerMessage.includes('stomach')) {
      return `For digestive health:\n\n1. CCF Tea (Cumin, Coriander, Fennel - D019) before meals\n2. Warm Cumin Water (D007) first thing in the morning\n3. Practice Vajrasana (Thunderbolt Pose - P020) after meals\n4. Eat your largest meal at midday when digestive fire is strongest\n5. Avoid cold drinks with meals\n\nThese practices strengthen Agni (digestive fire).`;
    }

    // Immunity
    if (lowerMessage.includes('immun') || lowerMessage.includes('cold') || lowerMessage.includes('sick')) {
      return `To boost immunity:\n\n1. Golden Turmeric Milk (D001) daily\n2. Tulsi Ginger Tea (D079) with honey\n3. Giloy Juice (D021) in the morning\n4. Practice Pranayama (breathing exercises)\n5. Get adequate sleep and manage stress\n\nThese remedies strengthen Ojas (vital immunity).`;
    }

    // Default response
    return `Based on your dosha balance:\n- Vata: ${userProfile.doshaBalance.vata}%\n- Pitta: ${userProfile.doshaBalance.pitta}%\n- Kapha: ${userProfile.doshaBalance.kapha}%\n\nI recommend:\n\n1. Start your day with warm lemon water\n2. Practice gentle yoga suited to your dosha\n3. Follow an Ayurvedic daily routine (Dinacharya)\n4. Eat according to your constitution\n\nCould you tell me more about what specific issue you'd like help with? (e.g., sleep, digestion, energy, stress)`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const handleSaveMessage = (message: Message) => {
    setMessageToSave(message);
    setSuggestionTitle('');
    setSaveDialogOpen(true);
  };

  const confirmSave = () => {
    if (messageToSave && suggestionTitle.trim()) {
      addSuggestion({
        title: suggestionTitle,
        content: messageToSave.content,
        source: 'Chat Guru Advice',
      });
      toast.success('Saved to Suggestions');
      setSaveDialogOpen(false);
      setMessageToSave(null);
      setSuggestionTitle('');
    } else {
      toast.error('Please enter a title');
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-4xl text-[#3A3A3A] mb-2 flex items-center gap-3">
          <MessageCircle className="w-10 h-10 text-[#8DAA91]" />
          Chat Guru
        </h1>
        <p className="text-[#717182]">Your AI-powered Ayurvedic wellness guide</p>
      </div>

      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#3A3A3A]">
            <Bot className="w-6 h-6 text-[#8DAA91]" />
            Ayurvedic Wellness Advisor
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-[#8DAA91] flex items-center justify-center flex-shrink-0 text-white">
                      <Bot className="w-5 h-5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[70%] rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-[#8DAA91] text-white'
                        : 'bg-[#F5F5DC] text-[#3A3A3A]'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    {message.role === 'assistant' && (
                      <div className="mt-2 pt-2 border-t border-[rgba(141,170,145,0.2)]">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSaveMessage(message)}
                          className="text-[#8DAA91] hover:text-[#6B8E6F] hover:bg-white"
                        >
                          <Heart className="w-4 h-4 mr-2" />
                          Save to Suggestions
                        </Button>
                      </div>
                    )}
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-[#6B8E6F] flex items-center justify-center flex-shrink-0 text-white">
                      <UserIcon className="w-5 h-5" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t border-[rgba(141,170,145,0.2)]">
            <div className="flex gap-2">
              <Input
                placeholder="Ask about your wellness, doshas, remedies..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                className="bg-[#8DAA91] hover:bg-[#6B8E6F] text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Dialog */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save to Suggestions</DialogTitle>
            <DialogDescription>
              Give this remedy a title so you can find it easily later
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder="e.g., Remedy for Better Sleep"
              value={suggestionTitle}
              onChange={(e) => setSuggestionTitle(e.target.value)}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmSave} className="bg-[#8DAA91] hover:bg-[#6B8E6F] text-white">
              <Heart className="w-4 h-4 mr-2" />
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
