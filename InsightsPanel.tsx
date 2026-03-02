import { Lightbulb, BookOpen, Users, Calendar, Info } from 'lucide-react';
import { useState } from 'react';
import { HowThisHelps } from './HowThisHelps';

const insights = [
  {
    id: 1,
    type: 'alert',
    icon: Lightbulb,
    title: 'Pattern Detected',
    description: 'Your child tends to feel sad around 3:00 PM on weekdays.',
    advice: 'Consider scheduling a fun activity or snack time after school to help with the transition.',
    color: 'bg-orange-50 border-orange-200 text-orange-900',
    iconColor: 'text-orange-500',
  },
  {
    id: 2,
    type: 'positive',
    icon: Calendar,
    title: 'Weekend Success',
    description: 'Emotions were consistently positive over the weekend.',
    advice: 'Family activities on Saturday showed the strongest positive response. Try to maintain similar quality time during weekdays.',
    color: 'bg-green-50 border-green-200 text-green-900',
    iconColor: 'text-green-500',
  },
  {
    id: 3,
    type: 'suggestion',
    icon: BookOpen,
    title: 'Communication Tip',
    description: 'Try using emotion check-ins as conversation starters.',
    advice: 'Ask "I see you felt sad at 3pm, what happened?" to encourage open dialogue about their feelings.',
    color: 'bg-blue-50 border-blue-200 text-blue-900',
    iconColor: 'text-blue-500',
  },
  {
    id: 4,
    type: 'resources',
    icon: Users,
    title: 'Recommended Activity',
    description: 'Based on current patterns, consider mindfulness exercises.',
    advice: 'Try 5-minute breathing exercises together after school to help manage transition stress.',
    color: 'bg-purple-50 border-purple-200 text-purple-900',
    iconColor: 'text-purple-500',
  },
];

export function InsightsPanel() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white shadow-lg">
        <h2 className="text-xl mb-2">AI Insights</h2>
        <p className="text-sm text-blue-100">Personalized recommendations based on your child's emotional patterns</p>
      </div>

      {/* Info Button */}
      <button
        onClick={() => setShowHelp(!showHelp)}
        className="w-full bg-purple-100 hover:bg-purple-200 text-purple-900 rounded-lg p-4 flex items-center justify-center gap-2 transition-colors border-2 border-purple-300"
      >
        <Info className="w-5 h-5" />
        <span>How Multiple Emotions Help Non-Verbal Children</span>
      </button>

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowHelp(false)}>
          <div className="max-w-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <HowThisHelps />
            <button
              onClick={() => setShowHelp(false)}
              className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white rounded-lg p-4 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {insights.map((insight) => {
        const Icon = insight.icon;
        return (
          <div
            key={insight.id}
            className={`${insight.color} rounded-lg p-5 border-2 shadow-sm hover:shadow-md transition-shadow`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className={`${insight.iconColor} flex-shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-medium">{insight.title}</h3>
            </div>
            
            <p className="text-sm mb-3 opacity-80">
              {insight.description}
            </p>
            
            <div className="bg-white bg-opacity-50 rounded p-3 text-sm">
              <p className="text-xs opacity-75 mb-1">💡 Action Item:</p>
              <p>{insight.advice}</p>
            </div>
          </div>
        );
      })}

      {/* Weekly Summary */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="mb-4">Weekly Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Happy moments</span>
            <span className="text-sm">26 times</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '62%' }}></div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Sad moments</span>
            <span className="text-sm">7 times</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-400 h-2 rounded-full" style={{ width: '17%' }}></div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Angry moments</span>
            <span className="text-sm">4 times</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-red-400 h-2 rounded-full" style={{ width: '10%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
