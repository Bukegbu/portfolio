import { Heart, Shield, Users } from 'lucide-react';

interface WelcomeScreenProps {
  onContinue: () => void;
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Logo/Brand Area */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-400 rounded-3xl mb-6 shadow-lg">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Cup Phone
          </h1>
          <p className="text-xl text-gray-600">
            Helping children express feelings.<br />
            Helping parents understand.
          </p>
        </div>

        {/* Value Propositions */}
        <div className="bg-white rounded-2xl p-8 shadow-xl mb-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="bg-purple-100 rounded-xl p-3 flex-shrink-0">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="mb-2 text-gray-900">For All Children</h3>
              <p className="text-sm text-gray-600">
                A safe, visual way to communicate complex emotional states without needing words or social interaction.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-blue-100 rounded-xl p-3 flex-shrink-0">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="mb-2 text-gray-900">For Parents & Carers</h3>
              <p className="text-sm text-gray-600">
                Understand emotional patterns, detect overwhelm, and receive autism-specific guidance for meaningful support.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-green-100 rounded-xl p-3 flex-shrink-0">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="mb-2 text-gray-900">Privacy First</h3>
              <p className="text-sm text-gray-600">
                All data stored locally on your device. GDPR-compliant with full right to erasure. No external servers.
              </p>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 mb-8">
          <p className="text-sm text-amber-900">
            <strong>Important:</strong> Cup Phone is a supportive communication tool, not a diagnostic or medical device. 
            It is designed to facilitate emotional expression and enhance understanding between children and caregivers.
          </p>
        </div>

        {/* Continue Button */}
        <button
          onClick={onContinue}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-xl p-4 shadow-lg transition-all hover:shadow-xl"
        >
          Get Started
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Designed with Ethical AI and Human-Centred Design principles
        </p>
      </div>
    </div>
  );
}