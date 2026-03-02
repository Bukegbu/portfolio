import { useState } from 'react';
import { Baby, Calendar, Tag, CheckCircle } from 'lucide-react';

interface ChildProfile {
  name: string;
  ageRange: '4-7' | '8-12' | '';
  contextTags: string[];
}

interface ChildProfileSetupProps {
  onComplete: (profile: ChildProfile) => void;
  onBack: () => void;
}

const availableTags = [
  'School days',
  'Bedtime',
  'Mealtimes',
  'Social activities',
  'Transitions',
  'New environments',
];

export function ChildProfileSetup({ onComplete, onBack }: ChildProfileSetupProps) {
  const [profile, setProfile] = useState<ChildProfile>({
    name: '',
    ageRange: '',
    contextTags: [],
  });

  const toggleTag = (tag: string) => {
    setProfile(prev => ({
      ...prev,
      contextTags: prev.contextTags.includes(tag)
        ? prev.contextTags.filter(t => t !== tag)
        : [...prev.contextTags, tag]
    }));
  };

  const isValid = profile.name.trim() !== '' && profile.ageRange !== '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl mb-4">
            <Baby className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl mb-3">Create Child Profile</h1>
          <p className="text-gray-600">
            Set up a profile to personalize the experience
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl space-y-8">
          {/* Name Input */}
          <div>
            <label className="flex items-center gap-2 mb-3 text-gray-700">
              <Baby className="w-5 h-5 text-purple-500" />
              <span>Child's First Name or Nickname</span>
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Alex"
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
              maxLength={20}
            />
            <p className="text-xs text-gray-500 mt-2">
              For privacy, use only a first name or nickname. No photos or full names required.
            </p>
          </div>

          {/* Age Range Selector */}
          <div>
            <label className="flex items-center gap-2 mb-3 text-gray-700">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span>Age Range</span>
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setProfile(prev => ({ ...prev, ageRange: '4-7' }))}
                className={`p-6 rounded-xl border-2 transition-all ${
                  profile.ageRange === '4-7'
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'
                }`}
              >
                <div className="text-3xl mb-2">4–7</div>
                <div className="text-sm text-gray-600">Younger children</div>
                <div className="text-xs text-gray-500 mt-1">Simple interface</div>
              </button>
              <button
                onClick={() => setProfile(prev => ({ ...prev, ageRange: '8-12' }))}
                className={`p-6 rounded-xl border-2 transition-all ${
                  profile.ageRange === '8-12'
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'
                }`}
              >
                <div className="text-3xl mb-2">8–12</div>
                <div className="text-sm text-gray-600">Older children</div>
                <div className="text-xs text-gray-500 mt-1">+ Context options</div>
              </button>
            </div>
          </div>

          {/* Context Tags (Optional) */}
          <div>
            <label className="flex items-center gap-2 mb-3 text-gray-700">
              <Tag className="w-5 h-5 text-green-500" />
              <span>Helpful Context Tags</span>
              <span className="text-sm text-gray-500">(Optional)</span>
            </label>
            <p className="text-sm text-gray-600 mb-4">
              Select situations where emotional check-ins might be useful. This helps personalize insights.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {availableTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`p-3 rounded-lg border-2 transition-all text-sm ${
                    profile.contextTags.includes(tag)
                      ? 'border-green-500 bg-green-50 text-green-900'
                      : 'border-gray-200 hover:border-green-300 text-gray-700'
                  }`}
                >
                  {profile.contextTags.includes(tag) && <CheckCircle className="w-4 h-4 inline mr-1" />}
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-900">
              <strong>Privacy:</strong> This profile is stored locally on your device only. 
              No data is shared externally. You can modify or delete this profile at any time from Settings.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={onBack}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl p-4 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => onComplete(profile)}
              disabled={!isValid}
              className={`flex-1 rounded-xl p-4 transition-all flex items-center justify-center gap-2 ${
                isValid
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isValid && <CheckCircle className="w-5 h-5" />}
              Create Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
