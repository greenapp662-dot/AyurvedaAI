import React, { useState } from 'react';
import { useAyurveda } from '../../context/AyurvedaContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Lightbulb, Search, Camera } from 'lucide-react';

export const YogaStudio: React.FC = () => {
  const { yogaPoses } = useAyurveda();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPoses = yogaPoses.filter(
    (pose) =>
      pose.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pose.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pose.benefits.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl text-[#3A3A3A] mb-2 flex items-center gap-3">
          <Lightbulb className="w-10 h-10 text-[#8DAA91]" />
          Yoga Studio
        </h1>
        <p className="text-[#717182]">60 yoga poses for your Ayurvedic practice</p>
      </div>

      {/* Pose Detection Placeholder */}
      <Card className="mb-8 bg-gradient-to-br from-[#8DAA91] to-[#6B8E6F] text-white">
        <CardContent className="p-8 text-center">
          <Camera className="w-16 h-16 mx-auto mb-4 opacity-80" />
          <h3 className="text-2xl mb-2">Yoga Pose Detection</h3>
          <p className="opacity-90 mb-4">
            Future OpenCV integration for real-time pose detection and correction
          </p>
          <div className="inline-block px-4 py-2 bg-white/20 rounded-lg text-sm">
            Coming Soon
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#717182]" />
          <Input
            placeholder="Search poses by name, benefits, or dosha..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Poses Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPoses.map((pose) => (
          <Card key={pose.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-3xl mb-2">🧘</div>
                  <CardTitle className="text-lg text-[#3A3A3A] mb-1">
                    {pose.name}
                  </CardTitle>
                  <p className="text-sm text-[#717182]">{pose.english}</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {pose.id}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-[#8DAA91]">Benefits:</span>
                  <p className="text-sm text-[#3A3A3A]">{pose.benefits}</p>
                </div>
                <div>
                  <span className="text-sm text-[#8DAA91]">Best for:</span>
                  <div className="mt-1">
                    {pose.dosha === 'All' ? (
                      <Badge className="bg-[#8DAA91] text-white">All Doshas</Badge>
                    ) : (
                      <Badge className="bg-[#B8CDB8] text-[#3A3A3A]">{pose.dosha}</Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPoses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#717182]">No poses found matching your search</p>
        </div>
      )}
    </div>
  );
};
