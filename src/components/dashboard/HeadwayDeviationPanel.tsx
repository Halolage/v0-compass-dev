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

const HeadwayDeviationPanel = () => {
  const [date, setDate] = useState<Date | undefined>(new Date("2025-06-23T00:00:00"));
  const [dayType, setDayType] = useState('weekday');
  const [timeOfDay, setTimeOfDay] = useState('day');
  const [grc, setGrc] = useState('all');

  return (
    <div className="glass-card p-3 h-full flex flex-col"> {/* Reduced p-4 to p-3 */}
      <h2 className="text-xl font-semibold text-ginny-orange mb-2 flex items-center"> {/* Reduced mb-3 to mb-2 */}
        <span className="w-3 h-3 bg-ginny-orange rounded-full mr-2"></span>
        HEADWAY DEVIATION
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3"> {/* Reduced mb-4 to mb-3 */}
        <div>
          <label className="block text-gray-400 text-sm mb-1">Week Start from:</label> {/* Reduced mb-2 to mb-1 */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal bg-ginny-blue/30 border-ginny-teal/30 text-white hover:bg-ginny-blue/50 h-9", // Reduced height from h-10 to h-9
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
          <label className="block text-gray-400 text-sm mb-1">Day Type</label> {/* Reduced mb-2 to mb-1 */}
          <div className="flex flex-col space-y-0.5"> {/* Reduced space-y-1 to space-y-0.5 */}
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
          <label className="block text-gray-400 text-sm mb-1">Time of Day</label> {/* Reduced mb-2 to mb-1 */}
          <div className="flex flex-col space-y-0.5"> {/* Reduced space-y-1 to space-y-0.5 */}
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
          <label className="block text-gray-400 text-sm mb-1">GRC</label> {/* Reduced mb-2 to mb-1 */}
          <Select value={grc} onValueChange={setGrc}>
            <SelectTrigger className="w-full bg-ginny-blue/30 border-ginny-teal/30 text-white h-9"> {/* Reduced height from h-10 to h-9 */}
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

      <div className="flex-1 relative min-h-[250px] lg:min-h-[300px]"> {/* Reduced min-h from 300px to 250px and lg:min-h from 380px to 300px */}
        <img
          src="/lovable-uploads/singapore-map.png"
          alt="Headway Deviation Map"
          className="absolute inset-0 w-full h-full object-contain"
        />
      </div>
      <div className="text-right text-gray-400 text-xs mt-3"> {/* Reduced mt-4 to mt-3 */}
        Last Update: 28 June 2025, 6:20AM
      </div>
    </div>
  );
};

export default HeadwayDeviationPanel;