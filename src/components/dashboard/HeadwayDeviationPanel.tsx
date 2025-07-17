"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import OpenLayersMap from '@/components/OpenLayersMap'; // Import the new map component

const HeadwayDeviationPanel = () => {
  const [date, setDate] = useState<Date | undefined>(new Date("2025-06-23T00:00:00"));
  const [dayType, setDayType] = useState('weekday');
  const [timeOfDay, setTimeOfDay] = useState('day');
  const [grc, setGrc] = useState('all');

  // Mock data for points on the map (Singapore coordinates)
  const singaporePoints = [
    { id: 'p1', lon: 103.851959, lat: 1.290270, color: 'red' }, // Marina Bay Sands area
    { id: 'p2', lon: 103.819836, lat: 1.352083, color: 'green' }, // Orchard Road area
    { id: 'p3', lon: 103.8638, lat: 1.3096, color: 'blue' }, // Bugis area
    { id: 'p4', lon: 103.7764, lat: 1.3059, color: 'orange' }, // Jurong East area
    { id: 'p5', lon: 103.9894, lat: 1.3678, color: 'purple' }, // Changi Airport area
  ];

  return (
    <div className="glass-card p-4 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-ginny-orange mb-3 flex items-center">
        <span className="w-3 h-3 bg-ginny-orange rounded-full mr-2"></span>
        HEADWAY DEVIATION
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <div>
          <label className="block text-gray-400 text-sm mb-2">Week Start from:</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal bg-ginny-blue/30 border-ginny-teal/30 text-white hover:bg-ginny-blue/50",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "MM/dd/yyyy") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-ginny-dark border-ginny-teal/30">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Day Type</label>
          <div className="flex flex-col space-y-1">
            <label className="flex items-center text-white">
              <input
                type="radio"
                name="dayType"
                value="weekday"
                checked={dayType === 'weekday'}
                onChange={(e) => setDayType(e.target.value)}
                className="mr-2 accent-ginny-teal"
              />
              Weekday
            </label>
            <label className="flex items-center text-white">
              <input
                type="radio"
                name="dayType"
                value="weekend"
                checked={dayType === 'weekend'}
                onChange={(e) => setDayType(e.target.value)}
                className="mr-2 accent-ginny-teal"
              />
              Weekend
            </label>
          </div>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Time of Day</label>
          <div className="flex flex-col space-y-1">
            <label className="flex items-center text-white">
              <input
                type="radio"
                name="timeOfDay"
                value="day"
                checked={timeOfDay === 'day'}
                onChange={(e) => setTimeOfDay(e.target.value)}
                className="mr-2 accent-ginny-teal"
              />
              Day (Before 5pm)
            </label>
            <label className="flex items-center text-white">
              <input
                type="radio"
                name="timeOfDay"
                value="night"
                checked={timeOfDay === 'night'}
                onChange={(e) => setTimeOfDay(e.target.value)}
                className="mr-2 accent-ginny-teal"
              />
              Night (After 5pm)
            </label>
          </div>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">GRC</label>
          <Select value={grc} onValueChange={setGrc}>
            <SelectTrigger className="w-full bg-ginny-blue/30 border-ginny-teal/30 text-white">
              <SelectValue placeholder="(All)" />
            </SelectTrigger>
            <SelectContent className="bg-ginny-dark border-ginny-teal/30 text-white">
              <SelectItem value="all">(All)</SelectItem>
              <SelectItem value="north">North</SelectItem>
              <SelectItem value="south">South</SelectItem>
              <SelectItem value="east">East</SelectItem>
              <SelectItem value="west">West</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex-1 relative min-h-[300px] lg:min-h-[380px]">
        <OpenLayersMap
          center={[103.8198, 1.3521]} // Center of Singapore
          zoom={11}
          points={singaporePoints}
          className="rounded-md overflow-hidden" // Apply styling to the map container
        />
      </div>
      <div className="text-right text-gray-400 text-xs mt-4">
        Last Update: 28 June 2025, 6:20AM
      </div>
    </div>
  );
};

export default HeadwayDeviationPanel;