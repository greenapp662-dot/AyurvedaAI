import React, { useState } from 'react';
import { useAyurveda } from '@/context/AyurvedaContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Library, Search, AlertTriangle } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';

export const HerbalLibrary: React.FC = () => {
  const { drinks, checkSafety, userProfile } = useAyurveda();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDrinks = drinks.filter(
    (drink) =>
      drink.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drink.benefits.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drink.ingredients.some((ing) => ing.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl text-[#3A3A3A] mb-2 flex items-center gap-3">
          <Library className="w-10 h-10 text-[#8DAA91]" />
          Herbal Library
        </h1>
        <p className="text-[#717182]">100 Ayurvedic herbal drinks and their benefits</p>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#717182]" />
            <Input
              placeholder="Search by name, benefits, or ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Drinks Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#3A3A3A]">
            {filteredDrinks.length} Herbal Drinks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-24">ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Benefits</TableHead>
                  <TableHead>Ingredients</TableHead>
                  <TableHead>Warnings</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDrinks.map((drink) => {
                  const safety = checkSafety(drink.id, userProfile.allergies);
                  return (
                    <TableRow key={drink.id}>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          {drink.id}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-[#3A3A3A]">
                        {drink.name}
                      </TableCell>
                      <TableCell className="text-[#717182] text-sm">
                        {drink.benefits}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {drink.ingredients.map((ingredient, idx) => (
                            <Badge
                              key={idx}
                              variant="secondary"
                              className="text-xs bg-[#F5F5DC] text-[#3A3A3A]"
                            >
                              {ingredient}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {!safety.safe ? (
                          <div className="flex items-center gap-2 text-red-600">
                            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                            <div className="text-xs">
                              {safety.warnings.map((warning, idx) => (
                                <div key={idx}>{warning}</div>
                              ))}
                            </div>
                          </div>
                        ) : drink.allergens.length > 0 ? (
                          <div className="text-xs text-[#717182]">
                            Contains: {drink.allergens.join(', ')}
                          </div>
                        ) : (
                          <span className="text-xs text-[#8DAA91]">Safe</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {filteredDrinks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#717182]">No drinks found matching your search</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
