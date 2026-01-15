import React, { useState } from 'react';
import { useAyurveda, CalendarRemedy } from '@/context/AyurvedaContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Textarea } from '@/app/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Badge } from '@/app/components/ui/badge';
import { Calendar, Upload, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

export const AICalendar: React.FC = () => {
  const { calendarRemedies, setCalendarRemedies, drinks, yogaPoses, timeSlots, checkSafety, userProfile } = useAyurveda();
  const [jsonInput, setJsonInput] = useState('');
  const [currentDay, setCurrentDay] = useState(1);

  const decodeJSON = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!parsed.remedies || !Array.isArray(parsed.remedies)) {
        toast.error('Invalid JSON format. Expected { "remedies": [...] }');
        return;
      }

      const newRemedies: CalendarRemedy[] = [];

      parsed.remedies.forEach((remedy: any) => {
        const { day, time, id } = remedy;
        const type = id.startsWith('D') ? 'drink' : id.startsWith('P') ? 'yoga' : null;

        if (!type) {
          console.warn(`Unknown remedy ID format: ${id}`);
          return;
        }

        newRemedies.push({
          day: parseInt(day) || 1,
          timeSlot: time,
          remedyId: id,
          type,
          completed: false,
        });
      });

      setCalendarRemedies(newRemedies);
      toast.success(`Successfully decoded ${newRemedies.length} remedies`);
      setJsonInput('');
    } catch (error) {
      toast.error('Failed to parse JSON. Please check your format.');
    }
  };

  const getDayRemedies = (day: number) => {
    return calendarRemedies.filter((r) => r.day === day);
  };

  const syncToGoogleCalendar = () => {
    const events = calendarRemedies.map((remedy) => {
      const remedyData = remedy.type === 'drink'
        ? drinks.find((d) => d.id === remedy.remedyId)
        : yogaPoses.find((p) => p.id === remedy.remedyId);
      const timeSlot = timeSlots[remedy.timeSlot as keyof typeof timeSlots];
      
      return `${timeSlot?.label}: ${remedyData?.name || remedy.remedyId}`;
    });

    toast.info('Google Calendar integration coming soon!');
  };

  const exampleJSON = {
    remedies: [
      { day: 1, time: 'T01', id: 'D001' },
      { day: 1, time: 'T02', id: 'P005' },
      { day: 1, time: 'T03', id: 'D019' },
      { day: 2, time: 'T01', id: 'D002' },
      { day: 2, time: 'T04', id: 'P016' },
    ],
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl text-[#3A3A3A] mb-2 flex items-center gap-3">
          <Calendar className="w-10 h-10 text-[#8DAA91]" />
          AI Calendar & Decoder
        </h1>
        <p className="text-[#717182]">Import and manage your weekly Ayurvedic wellness schedule</p>
      </div>

      {/* JSON Input Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#3A3A3A]">
            <Upload className="w-5 h-5 text-[#8DAA91]" />
            Import Remedies (JSON)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Textarea
                placeholder='Paste your JSON payload here, e.g.: { "remedies": [{"day": 1, "time": "T01", "id": "D001"}, ...] }'
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                rows={6}
                className="font-mono text-sm"
              />
            </div>
            <div className="flex items-center justify-between">
              <Button onClick={decodeJSON} className="bg-[#8DAA91] hover:bg-[#6B8E6F] text-white">
                Decode & Import
              </Button>
              <Button
                variant="outline"
                onClick={() => setJsonInput(JSON.stringify(exampleJSON, null, 2))}
              >
                Load Example
              </Button>
            </div>

            {/* Legend */}
            <div className="mt-4 p-4 bg-[#F5F5DC] rounded-lg">
              <h4 className="text-sm text-[#3A3A3A] mb-3">Time Slot Reference:</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {Object.entries(timeSlots).map(([key, slot]) => (
                  <div key={key} className="flex items-start gap-2">
                    <Badge variant="outline" className="text-xs">{key}</Badge>
                    <div>
                      <div className="text-[#3A3A3A]">{slot.label}</div>
                      <div className="text-[#717182] text-xs">{slot.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Calendar */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-[#3A3A3A]">Weekly Schedule</CardTitle>
            {calendarRemedies.length > 0 && (
              <Button
                variant="outline"
                onClick={syncToGoogleCalendar}
                className="text-[#8DAA91] border-[#8DAA91]"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Sync to Google Calendar
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={currentDay.toString()} onValueChange={(v) => setCurrentDay(parseInt(v))}>
            <TabsList className="grid grid-cols-7 mb-6">
              {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                <TabsTrigger key={day} value={day.toString()}>
                  Day {day}
                </TabsTrigger>
              ))}
            </TabsList>

            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <TabsContent key={day} value={day.toString()}>
                {getDayRemedies(day).length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-[#717182]">No remedies scheduled for Day {day}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {getDayRemedies(day).map((remedy, idx) => {
                      const remedyData = remedy.type === 'drink'
                        ? drinks.find((d) => d.id === remedy.remedyId)
                        : yogaPoses.find((p) => p.id === remedy.remedyId);
                      const timeSlot = timeSlots[remedy.timeSlot as keyof typeof timeSlots];
                      const safety = remedy.type === 'drink' 
                        ? checkSafety(remedy.remedyId, userProfile.allergies)
                        : { safe: true, warnings: [] };

                      return (
                        <div
                          key={idx}
                          className={`p-4 rounded-lg border-2 ${
                            safety.safe 
                              ? 'bg-white border-[rgba(141,170,145,0.3)]' 
                              : 'bg-red-50 border-red-200'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-[#8DAA91] text-white">
                                  {timeSlot?.time} - {timeSlot?.label}
                                </Badge>
                                <Badge variant="outline">
                                  {remedy.type === 'drink' ? '🍵 Drink' : '🧘 Yoga'}
                                </Badge>
                              </div>
                              <h3 className="text-lg text-[#3A3A3A] mb-1">
                                {remedyData?.name || remedy.remedyId}
                              </h3>
                              {remedy.type === 'drink' && remedyData && (
                                <p className="text-sm text-[#717182] mb-2">
                                  {(remedyData as any).benefits}
                                </p>
                              )}
                              {remedy.type === 'yoga' && remedyData && (
                                <p className="text-sm text-[#717182] mb-2">
                                  {(remedyData as any).english} - {(remedyData as any).benefits}
                                </p>
                              )}
                              {!safety.safe && (
                                <div className="flex items-start gap-2 mt-2 text-sm text-red-600">
                                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <strong>Allergy Warning:</strong> {safety.warnings.join(', ')}
                                  </div>
                                </div>
                              )}
                            </div>
                            {safety.safe && (
                              <CheckCircle className="w-6 h-6 text-[#8DAA91]" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
