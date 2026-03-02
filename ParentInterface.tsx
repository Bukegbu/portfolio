import { useState } from 'react';
import { LayoutDashboard, Brain, Lightbulb, Settings, LogOut } from 'lucide-react';
import { DashboardTab } from './parent/DashboardTab';
import { InsightsTab } from './parent/InsightsTab';
import { GuidanceTab } from './parent/GuidanceTab';
import { SettingsTab } from './parent/SettingsTab';

interface ParentInterfaceProps {
  childName: string;
  ageRange: '4-7' | '8-12';
  onLogout: () => void;
}

type TabType = 'dashboard' | 'insights' | 'guidance' | 'settings';

export function ParentInterface({ childName, ageRange, onLogout }: ParentInterfaceProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const tabs = [
    { id: 'dashboard' as TabType, icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'insights' as TabType, icon: Brain, label: 'Insights' },
    { id: 'guidance' as TabType, icon: Lightbulb, label: 'Guidance' },
    { id: 'settings' as TabType, icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-1">Parent Dashboard</h1>
              <p className="text-gray-600">
                Understanding {childName}'s emotional patterns
              </p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Exit to Child View</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 -mb-px">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                    isActive
                      ? 'border-purple-500 text-purple-700 bg-purple-50'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'dashboard' && <DashboardTab childName={childName} />}
        {activeTab === 'insights' && <InsightsTab />}
        {activeTab === 'guidance' && <GuidanceTab />}
        {activeTab === 'settings' && <SettingsTab childName={childName} ageRange={ageRange} />}
      </div>
    </div>
  );
}
