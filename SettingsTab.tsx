import { SettingsPanel } from '../SettingsPanel';
import { HowThisHelps } from '../HowThisHelps';
import { Baby, Key, Info } from 'lucide-react';

interface SettingsTabProps {
  childName: string;
  ageRange: '4-7' | '8-12';
}

export function SettingsTab({ childName, ageRange }: SettingsTabProps) {
  const handleChangePIN = () => {
    const confirm = window.confirm(
      'To change your PIN, you will need to re-authenticate. Continue?'
    );
    if (confirm) {
      // Simple demo: just show alert
      alert('PIN change functionality would go here in production version');
    }
  };

  const handleEditProfile = () => {
    alert('Profile editing would allow changing child name and age range');
  };

  return (
    <div className="space-y-6">
      {/* Child Profile Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-100 rounded-xl p-3">
            <Baby className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl">Child Profile</h3>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4 mb-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Name</p>
              <p className="text-lg">{childName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Age Range</p>
              <p className="text-lg">{ageRange} years</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleEditProfile}
          className="w-full bg-purple-500 hover:bg-purple-600 text-white rounded-lg px-6 py-3 transition-colors"
        >
          Edit Profile
        </button>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 rounded-xl p-3">
            <Key className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl">Security</h3>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          Your parent PIN protects access to emotional data and insights.
        </p>

        <button
          onClick={handleChangePIN}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-6 py-3 transition-colors"
        >
          Change Parent PIN
        </button>
      </div>

      {/* Privacy & Data Management */}
      <SettingsPanel />

      {/* Educational Information */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-100 rounded-xl p-3">
            <Info className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl">About This App</h3>
        </div>
        
        <HowThisHelps />
      </div>

      {/* App Information */}
      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
        <p className="text-sm text-gray-600 mb-2">
          Cup Phone v1.0
        </p>
        <p className="text-xs text-gray-500">
          Designed with Ethical AI and Human-Centred Design principles
        </p>
      </div>
    </div>
  );
}
