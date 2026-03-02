import { Calendar, TrendingUp, Heart, AlertCircle } from 'lucide-react';
import { EmotionChart } from '../EmotionChart';
import { EmotionTimeline } from '../EmotionTimeline';
import { OverwhelmAlert } from '../OverwhelmAlert';
import { InsightsPanel } from '../InsightsPanel';

// Mock data for demonstration
const mockData = [
  { date: 'Mon', happy: 3, sad: 1, angry: 0, calm: 2, loved: 2, worried: 1 },
  { date: 'Tue', happy: 4, sad: 0, angry: 1, calm: 1, loved: 3, worried: 0 },
  { date: 'Wed', happy: 2, sad: 3, angry: 2, calm: 1, loved: 1, worried: 3 },
  { date: 'Thu', happy: 5, sad: 0, angry: 0, calm: 1, loved: 4, worried: 0 },
  { date: 'Fri', happy: 4, sad: 1, angry: 0, calm: 1, loved: 3, worried: 1 },
  { date: 'Sat', happy: 5, sad: 0, angry: 0, calm: 2, loved: 5, worried: 0 },
  { date: 'Sun', happy: 3, sad: 2, angry: 1, calm: 2, loved: 2, worried: 2 },
];

interface DashboardTabProps {
  childName: string;
}

export function DashboardTab({ childName }: DashboardTabProps) {
  // Calculate stats from localStorage
  const emotionalData = JSON.parse(localStorage.getItem('emotional_data') || '[]');
  const thisWeekData = emotionalData.filter((entry: any) => {
    const entryDate = new Date(entry.timestamp);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return entryDate >= weekAgo;
  });

  const overwhelmCount = thisWeekData.filter((entry: any) => entry.overwhelmed).length;
  const totalCheckIns = thisWeekData.length;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">This Week</span>
            <Calendar className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl mb-1">{totalCheckIns}</div>
          <p className="text-sm text-gray-500">Check-ins completed</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Mood Trend</span>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl mb-1">↑ 18%</div>
          <p className="text-sm text-gray-500">Positive emotions</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Top Emotion</span>
            <Heart className="w-5 h-5 text-pink-500" />
          </div>
          <div className="text-3xl mb-1">😊</div>
          <p className="text-sm text-gray-500">Happy (58%)</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Overwhelm</span>
            <AlertCircle className="w-5 h-5 text-orange-500" />
          </div>
          <div className="text-3xl mb-1">{overwhelmCount}</div>
          <p className="text-sm text-gray-500">
            {overwhelmCount === 0 ? 'None this week' : overwhelmCount === 1 ? 'Instance this week' : 'Instances this week'}
          </p>
        </div>
      </div>

      {/* Overwhelm Alert */}
      {overwhelmCount > 0 && <OverwhelmAlert count={overwhelmCount} />}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Emotion Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="mb-4">
              <h2 className="text-xl mb-1">Emotional Patterns</h2>
              <p className="text-sm text-gray-500">Last 7 days</p>
            </div>
            <EmotionChart data={mockData} />
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="mb-4">
              <h2 className="text-xl mb-1">Daily Timeline</h2>
              <p className="text-sm text-gray-500">When emotions are logged throughout the day</p>
            </div>
            <EmotionTimeline />
          </div>

          {/* Recent Check-ins */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4">Recent Check-ins</h2>
            <div className="space-y-3">
              {emotionalData.slice(-5).reverse().map((entry: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">
                      {entry.emotions.includes('happy') && '😊'}
                      {entry.emotions.includes('sad') && '😢'}
                      {entry.emotions.includes('angry') && '😠'}
                    </div>
                    <div>
                      <div className="flex gap-2 mb-1">
                        {entry.emotions.map((e: string) => (
                          <span key={e} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                            {e}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(entry.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  {entry.overwhelmed && (
                    <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs">
                      Overwhelm
                    </div>
                  )}
                </div>
              ))}
              {emotionalData.length === 0 && (
                <p className="text-center text-gray-500 py-8">No check-ins yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Insights */}
        <div className="lg:col-span-1">
          <InsightsPanel />
        </div>
      </div>
    </div>
  );
}
