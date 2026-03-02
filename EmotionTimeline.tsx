import { Clock } from 'lucide-react';

const timelineData = [
  { time: '8:00 AM', emotion: '😊', color: 'bg-yellow-100 border-yellow-400', label: 'Happy - Morning routine' },
  { time: '12:00 PM', emotion: '😐', color: 'bg-green-100 border-green-400', label: 'Okay - Lunch time' },
  { time: '3:00 PM', emotion: '😢', color: 'bg-blue-100 border-blue-400', label: 'Sad - After school', alert: true },
  { time: '6:00 PM', emotion: '❤️', color: 'bg-pink-100 border-pink-400', label: 'Loved - Family time' },
  { time: '8:00 PM', emotion: '😊', color: 'bg-yellow-100 border-yellow-400', label: 'Happy - Bedtime' },
];

export function EmotionTimeline() {
  return (
    <div className="space-y-4">
      {timelineData.map((entry, index) => (
        <div key={index} className="flex items-start gap-4">
          {/* Time */}
          <div className="flex items-center gap-2 w-24 flex-shrink-0">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{entry.time}</span>
          </div>

          {/* Timeline dot */}
          <div className="relative flex-shrink-0">
            <div className={`w-12 h-12 rounded-full ${entry.color} border-2 flex items-center justify-center text-2xl`}>
              {entry.emotion}
            </div>
            {index < timelineData.length - 1 && (
              <div className="absolute left-1/2 top-12 w-0.5 h-8 bg-gray-200 -translate-x-1/2" />
            )}
          </div>

          {/* Content */}
          <div className={`flex-1 p-4 rounded-lg border-2 ${entry.color} ${entry.alert ? 'ring-2 ring-orange-300' : ''}`}>
            <p className="text-sm">{entry.label}</p>
            {entry.alert && (
              <div className="mt-2 text-xs text-orange-700 bg-orange-50 rounded px-2 py-1 inline-block">
                ⚠️ Pattern detected
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
