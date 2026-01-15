import React, { useState } from 'react';
import { useAyurveda } from '@/context/AyurvedaContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Progress } from '@/app/components/ui/progress';
import { User, Target, AlertCircle, History } from 'lucide-react';

const AVAILABLE_ALLERGIES = ['Lactose', 'Gluten', 'Nuts', 'Ragweed'];
const AVAILABLE_GOALS = ['Weight Loss', 'Mental Peace', 'Physical Strength'];

export const Profile: React.FC = () => {
  const { userProfile, updateUserProfile } = useAyurveda();
  const [name, setName] = useState(userProfile.name);

  const handleNameUpdate = () => {
    updateUserProfile({ name });
  };

  const toggleAllergy = (allergy: string) => {
    const newAllergies = userProfile.allergies.includes(allergy)
      ? userProfile.allergies.filter((a) => a !== allergy)
      : [...userProfile.allergies, allergy];
    updateUserProfile({ allergies: newAllergies });
  };

  const toggleGoal = (goal: string) => {
    const newGoals = userProfile.goals.includes(goal)
      ? userProfile.goals.filter((g) => g !== goal)
      : [...userProfile.goals, goal];
    updateUserProfile({ goals: newGoals });
  };

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'vata':
        return '#8DAA91';
      case 'pitta':
        return '#D4A574';
      case 'kapha':
        return '#6B8E6F';
      default:
        return '#8DAA91';
    }
  };

  const simulateAssessment = () => {
    const vata = Math.floor(Math.random() * 40) + 20;
    const pitta = Math.floor(Math.random() * 40) + 20;
    const kapha = 100 - vata - pitta;

    updateUserProfile({
      doshaBalance: { vata, pitta, kapha },
      assessmentHistory: [
        ...userProfile.assessmentHistory,
        {
          date: new Date().toISOString(),
          vata,
          pitta,
          kapha,
        },
      ],
    });
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl text-[#3A3A3A] mb-2">Your Profile</h1>
        <p className="text-[#717182]">Manage your health information and wellness goals</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#3A3A3A]">
              <User className="w-5 h-5 text-[#8DAA91]" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleNameUpdate} className="bg-[#8DAA91] hover:bg-[#6B8E6F] text-white">
                  Save
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Goals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#3A3A3A]">
              <Target className="w-5 h-5 text-[#8DAA91]" />
              Wellness Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {AVAILABLE_GOALS.map((goal) => (
                <div key={goal} className="flex items-center gap-3">
                  <Checkbox
                    checked={userProfile.goals.includes(goal)}
                    onCheckedChange={() => toggleGoal(goal)}
                    id={`goal-${goal}`}
                  />
                  <label htmlFor={`goal-${goal}`} className="cursor-pointer text-[#3A3A3A]">
                    {goal}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Dosha Balance */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#3A3A3A]">Dosha Balance Assessment</CardTitle>
              <Button onClick={simulateAssessment} className="bg-[#8DAA91] hover:bg-[#6B8E6F] text-white">
                Take Assessment
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Vata */}
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#E8E8D5"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke={getDoshaColor('vata')}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(userProfile.doshaBalance.vata / 100) * 352} 352`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-3xl">💨</div>
                    <div className="text-2xl text-[#8DAA91]">{userProfile.doshaBalance.vata}%</div>
                  </div>
                </div>
                <h3 className="text-lg text-[#3A3A3A]">Vata</h3>
                <p className="text-sm text-[#717182] mt-1">Air & Space</p>
              </div>

              {/* Pitta */}
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#E8E8D5"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke={getDoshaColor('pitta')}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(userProfile.doshaBalance.pitta / 100) * 352} 352`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-3xl">🔥</div>
                    <div className="text-2xl text-[#D4A574]">{userProfile.doshaBalance.pitta}%</div>
                  </div>
                </div>
                <h3 className="text-lg text-[#3A3A3A]">Pitta</h3>
                <p className="text-sm text-[#717182] mt-1">Fire & Water</p>
              </div>

              {/* Kapha */}
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#E8E8D5"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke={getDoshaColor('kapha')}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(userProfile.doshaBalance.kapha / 100) * 352} 352`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-3xl">🌍</div>
                    <div className="text-2xl text-[#6B8E6F]">{userProfile.doshaBalance.kapha}%</div>
                  </div>
                </div>
                <h3 className="text-lg text-[#3A3A3A]">Kapha</h3>
                <p className="text-sm text-[#717182] mt-1">Earth & Water</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Allergy Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#3A3A3A]">
              <AlertCircle className="w-5 h-5 text-[#8DAA91]" />
              Allergy Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {AVAILABLE_ALLERGIES.map((allergy) => (
                <div key={allergy} className="flex items-center gap-3">
                  <Checkbox
                    checked={userProfile.allergies.includes(allergy)}
                    onCheckedChange={() => toggleAllergy(allergy)}
                    id={`allergy-${allergy}`}
                  />
                  <label htmlFor={`allergy-${allergy}`} className="cursor-pointer text-[#3A3A3A]">
                    {allergy}
                  </label>
                </div>
              ))}
            </div>
            {userProfile.allergies.length > 0 && (
              <div className="mt-4 p-3 bg-[#F5F5DC] rounded-lg">
                <p className="text-sm text-[#717182]">
                  <strong>Note:</strong> Remedies containing these allergens will be flagged throughout the app.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Assessment History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#3A3A3A]">
              <History className="w-5 h-5 text-[#8DAA91]" />
              Assessment History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userProfile.assessmentHistory.length === 0 ? (
              <p className="text-[#717182] text-center py-4">No assessments yet</p>
            ) : (
              <div className="space-y-3">
                {userProfile.assessmentHistory.slice(-5).reverse().map((assessment, idx) => (
                  <div key={idx} className="p-3 bg-[#F5F5DC] rounded-lg">
                    <div className="text-sm text-[#717182] mb-2">
                      {new Date(assessment.date).toLocaleDateString()}
                    </div>
                    <div className="flex gap-4 text-xs">
                      <span>V: {assessment.vata}%</span>
                      <span>P: {assessment.pitta}%</span>
                      <span>K: {assessment.kapha}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
