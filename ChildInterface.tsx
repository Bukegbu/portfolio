import { useState } from 'react';
import { Smile, Frown, Meh, Angry, Heart, Zap, AlertCircle, Home, School, Users, HelpCircle } from 'lucide-react';

interface ChildInterfaceProps {
  childName: string;
  ageRange: '4-7' | '8-12';
}

const emotions = [
  { id: 'happy', icon: Smile, color: 'bg-gradient-to-br from-yellow-300 to-yellow-400', label: 'Happy', emoji: '😊' },
  { id: 'sad', icon: Frown, color: 'bg-gradient-to-br from-blue-300 to-blue-400', label: 'Sad', emoji: '😢' },
  { id: 'calm', icon: Meh, color: 'bg-gradient-to-br from-green-300 to-green-400', label: 'Calm', emoji: '😌' },
  { id: 'angry', icon: Angry, color: 'bg-gradient-to-br from-red-300 to-red-400', label: 'Angry', emoji: '😠' },
  { id: 'worried', icon: AlertCircle, color: 'bg-gradient-to-br from-purple-300 to-purple-400', label: 'Worried', emoji: '😰' },
  { id: 'loved', icon: Heart, color: 'bg-gradient-to-br from-pink-300 to-pink-400', label: 'Loved', emoji: '🥰' },
];

const contexts = [
  { id: 'home', icon: Home, label: 'At home' },
  { id: 'school', icon: School, label: 'At school' },
  { id: 'friends', icon: Users, label: 'With friends' },
  { id: 'unknown', icon: HelpCircle, label: "I don't know" },
];

export function ChildInterface({ childName, ageRange }: ChildInterfaceProps) {
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [intensity, setIntensity] = useState<number>(3);
  const [selectedContext, setSelectedContext] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isOverwhelmed = selectedEmotions.length >= 4;
  const showOlderFeatures = ageRange === '8-12';

  const toggleEmotion = (emotionId: string) => {
    setSelectedEmotions((prev) => {
      if (prev.includes(emotionId)) {
        return prev.filter((id) => id !== emotionId);
      } else {
        return [...prev, emotionId];
      }
    });
  };

  const handleSubmit = () => {
    if (selectedEmotions.length > 0) {
      const emotionData = {
        emotions: selectedEmotions,
        intensity,
        context: selectedContext,
        timestamp: new Date().toISOString(),
        overwhelmed: isOverwhelmed,
        ageRange,
      };
      
      const existingData = JSON.parse(localStorage.getItem('emotional_data') || '[]');
      existingData.push(emotionData);
      localStorage.setItem('emotional_data', JSON.stringify(existingData));

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSelectedEmotions([]);
        setIntensity(3);
        setSelectedContext(null);
      }, 2500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      <div className="max-w-4xl w-full">
        {/* Friendly Header */}
        <div className="text-center mb-8">
          <img src="cupphone_logo.png" alt="Girl in a jacket" width="50" height="50"></img>
          <h1 className="text-5xl mb-3">Hi {childName}!</h1>
          <p className="text-2xl text-purple-700">How are you feeling?</p>
          <p className="text-xl text-purple-600 mt-2">Tap all that match</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl space-y-8">
          {/* Selection Counter */}
          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-purple-100 rounded-2xl px-6 py-3">
              <span className="text-3xl">{selectedEmotions.length}</span>
              <span className="text-xl text-purple-800">
                feeling{selectedEmotions.length !== 1 ? 's' : ''} picked
              </span>
            </div>
          </div>

          {/* Overwhelm Alert */}
          {isOverwhelmed && (
            <div className="bg-gradient-to-r from-orange-100 to-red-100 border-4 border-orange-400 rounded-2xl p-6 animate-pulse">
              <div className="flex items-center justify-center gap-4">
                <AlertCircle className="w-12 h-12 text-orange-600" strokeWidth={3} />
                <div className="text-center">
                  <p className="text-3xl text-orange-900 mb-2">Lots of feelings!</p>
                  <p className="text-xl text-orange-800">That's okay. Let's tell someone.</p>
                </div>
              </div>
            </div>
          )}

          {/* Emotion Selection */}
          <div className="grid grid-cols-3 gap-4">
            {emotions.map((emotion) => {
              const Icon = emotion.icon;
              const isSelected = selectedEmotions.includes(emotion.id);
              return (
                <button
                  key={emotion.id}
                  onClick={() => toggleEmotion(emotion.id)}
                  className={`aspect-square rounded-3xl ${emotion.color} flex flex-col items-center justify-center gap-3 transition-all hover:scale-105 relative shadow-lg ${
                    isSelected
                      ? 'ring-8 ring-purple-600 scale-105'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="text-5xl">{emotion.emoji}</div>
                  <Icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                  {isSelected && (
                    <div className="absolute -top-3 -right-3 bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl shadow-lg">
                      ✓
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Intensity Slider - Shows after emotion selection */}
          {selectedEmotions.length > 0 && (
            <div className="animate-fadeIn">
              <div className="text-center mb-4">
                <h2 className="text-3xl mb-2">How much?</h2>
                <p className="text-xl text-gray-600">Move the slider</p>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-2xl">A little</span>
                  <div className="flex-1 relative">
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      className="w-full h-4 bg-purple-200 rounded-full appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${(intensity - 1) * 25}%, #e9d5ff ${(intensity - 1) * 25}%, #e9d5ff 100%)`
                      }}
                    />
                    {/* Visual indicators */}
                    <div className="flex justify-between mt-2">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`w-6 h-6 rounded-full transition-all ${
                            intensity >= level ? 'bg-purple-500 scale-125' : 'bg-purple-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-2xl">A lot!</span>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-2">
                    {intensity === 1 && '😌'}
                    {intensity === 2 && '🙂'}
                    {intensity === 3 && '😊'}
                    {intensity === 4 && '😃'}
                    {intensity === 5 && '🤩'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Context Selection - Only for ages 8-12 */}
          {showOlderFeatures && selectedEmotions.length > 0 && (
            <div className="animate-fadeIn">
              <div className="text-center mb-4">
                <h2 className="text-3xl">Where are you?</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {contexts.map((context) => {
                  const Icon = context.icon;
                  const isSelected = selectedContext === context.id;
                  return (
                    <button
                      key={context.id}
                      onClick={() => setSelectedContext(context.id)}
                      className={`p-6 rounded-2xl border-4 transition-all hover:scale-105 ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                          : 'border-gray-200 bg-white hover:border-blue-300'
                      }`}
                    >
                      <Icon className={`w-10 h-10 mx-auto mb-2 ${isSelected ? 'text-blue-600' : 'text-gray-500'}`} strokeWidth={2} />
                      <p className={`text-lg ${isSelected ? 'text-blue-900' : 'text-gray-700'}`}>
                        {context.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Submit Button */}
          {selectedEmotions.length > 0 && (
            <button
              onClick={handleSubmit}
              className={`w-full text-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 ${
                isOverwhelmed
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
                  : 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600'
              }`}
            >
              <span className="text-4xl">✓ All done!</span>
            </button>
          )}
        </div>

        {/* Helper Text */}
        <div className="mt-6 bg-white bg-opacity-90 rounded-2xl p-6 text-center shadow-lg">
          <p className="text-xl text-gray-700">
            Can't find the right feeling? That's okay! Pick what's close.
          </p>
          <p className="text-lg text-gray-600 mt-2">
            You can pick as many as you want. 💜
          </p>
        </div>

        {/* Success Modal */}
        {submitted && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-6">
            <div className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-md animate-fadeIn">
              <div className="text-8xl mb-6">
                {isOverwhelmed ? '🤗' : '🌟'}
              </div>
              <h2 className="text-4xl mb-4">Great job, {childName}!</h2>
              <p className="text-2xl text-gray-700 mb-2">Thank you for sharing.</p>
              {isOverwhelmed && (
                <p className="text-xl text-orange-700 mt-4">
                  Your grown-up will know you need extra help.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
