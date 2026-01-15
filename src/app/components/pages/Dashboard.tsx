import React from 'react';
import { useAyurveda } from '@/context/AyurvedaContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Star, ArrowRight, CheckCircle2, Calendar, MessageCircle } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { userProfile, calendarRemedies, toggleRemedyCompletion, starRating, drinks, yogaPoses, timeSlots } = useAyurveda();

  // Get today's remedies
  const todayRemedies = calendarRemedies.filter((r) => r.day === 1);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl text-[#3A3A3A] mb-2">
              Welcome, {userProfile.name} 🙏
            </h1>
            <p className="text-[#717182]">Your Ayurvedic wellness journey continues</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-lg shadow-sm border border-[rgba(141,170,145,0.2)]">
            <Star className="w-6 h-6 text-[#8DAA91] fill-[#8DAA91]" />
            <span className="text-2xl text-[#3A3A3A]">{starRating}/5</span>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-[#8DAA91] to-[#6B8E6F] text-white cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl mb-2">Start Assessment</h3>
                <p className="text-sm opacity-90 mb-4">
                  Take a dosha assessment to personalize your wellness plan
                </p>
                <Button
                  onClick={() => onNavigate('profile')}
                  className="bg-white text-[#8DAA91] hover:bg-[#F5F5DC]"
                >
                  Begin Now <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              <Calendar className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#B8CDB8] to-[#8DAA91] text-white cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl mb-2">Ask Chat Guru</h3>
                <p className="text-sm opacity-90 mb-4">
                  Get personalized Ayurvedic advice from our AI wellness guide
                </p>
                <Button
                  onClick={() => onNavigate('chat')}
                  className="bg-white text-[#8DAA91] hover:bg-[#F5F5DC]"
                >
                  Start Chat <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              <MessageCircle className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#3A3A3A]">
            <CheckCircle2 className="w-6 h-6 text-[#8DAA91]" />
            Today's Wellness Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todayRemedies.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-[#717182] mb-4">No remedies scheduled for today</p>
              <Button onClick={() => onNavigate('calendar')} className="bg-[#8DAA91] hover:bg-[#6B8E6F] text-white">
                Set Up Calendar
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {todayRemedies.map((remedy) => {
                const remedyData =
                  remedy.type === 'drink'
                    ? drinks.find((d) => d.id === remedy.remedyId)
                    : yogaPoses.find((p) => p.id === remedy.remedyId);
                const timeSlot = timeSlots[remedy.timeSlot as keyof typeof timeSlots];

                return (
                  <div
                    key={`${remedy.timeSlot}-${remedy.remedyId}`}
                    className="flex items-center gap-4 p-4 bg-[#F5F5DC] rounded-lg"
                  >
                    <Checkbox
                      checked={remedy.completed}
                      onCheckedChange={() =>
                        toggleRemedyCompletion(remedy.day, remedy.timeSlot, remedy.remedyId)
                      }
                      id={`remedy-${remedy.remedyId}`}
                    />
                    <div className="flex-1">
                      <label
                        htmlFor={`remedy-${remedy.remedyId}`}
                        className={`cursor-pointer ${remedy.completed ? 'line-through text-[#717182]' : 'text-[#3A3A3A]'}`}
                      >
                        <div>
                          <span className="text-sm text-[#8DAA91]">{timeSlot?.label}</span>
                        </div>
                        <div className="font-medium">
                          {remedyData?.name || remedy.remedyId}
                        </div>
                      </label>
                    </div>
                    <span className="text-xs px-3 py-1 bg-white rounded-full text-[#717182]">
                      {remedy.type === 'drink' ? '🍵 Drink' : '🧘 Yoga'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dosha Balance Summary */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-[#3A3A3A]">Your Dosha Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">💨</div>
                <div className="text-sm text-[#717182] mb-2">Vata</div>
                <div className="text-2xl text-[#8DAA91]">{userProfile.doshaBalance.vata}%</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🔥</div>
                <div className="text-sm text-[#717182] mb-2">Pitta</div>
                <div className="text-2xl text-[#8DAA91]">{userProfile.doshaBalance.pitta}%</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🌍</div>
                <div className="text-sm text-[#717182] mb-2">Kapha</div>
                <div className="text-2xl text-[#8DAA91]">{userProfile.doshaBalance.kapha}%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
