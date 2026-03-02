import { Brain, HandHeart, Eye, MessageCircle, Shield, AlertCircle } from 'lucide-react';

export function HowThisHelps() {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-8 border-2 border-purple-200">
      <h2 className="text-2xl mb-6 text-purple-900">How Multiple Emotion Selection Helps Non-Verbal Autistic Children</h2>
      
      <div className="space-y-6">
        {/* Visual Communication */}
        <div className="flex items-start gap-4">
          <div className="bg-purple-200 rounded-full p-3 flex-shrink-0">
            <Eye className="w-6 h-6 text-purple-700" />
          </div>
          <div>
            <h3 className="mb-2 text-purple-900">Visual, Non-Verbal Expression</h3>
            <p className="text-sm text-gray-700">
              Autistic children who are non-verbal can communicate complex emotional states without needing speech. 
              Large, colorful icons reduce cognitive load and remove language barriers entirely.
            </p>
          </div>
        </div>

        {/* Multiple Emotions */}
        <div className="flex items-start gap-4">
          <div className="bg-blue-200 rounded-full p-3 flex-shrink-0">
            <Brain className="w-6 h-6 text-blue-700" />
          </div>
          <div>
            <h3 className="mb-2 text-blue-900">Acknowledging Emotional Complexity</h3>
            <p className="text-sm text-gray-700">
              Autistic individuals often experience multiple emotions simultaneously or have difficulty identifying a single "main" emotion. 
              Allowing multiple selections validates that "I feel everything at once" is a legitimate and accurate expression.
            </p>
          </div>
        </div>

        {/* Overwhelm Detection */}
        <div className="flex items-start gap-4">
          <div className="bg-orange-200 rounded-full p-3 flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-orange-700" />
          </div>
          <div>
            <h3 className="mb-2 text-orange-900">Overwhelm as Communication</h3>
            <p className="text-sm text-gray-700">
              When a child selects 4+ emotions, it signals they may be in sensory or emotional overload. 
              This is valuable data that might not be communicated otherwise, especially if the child cannot verbalize distress or doesn't recognize it themselves.
            </p>
          </div>
        </div>

        {/* Pressure-Free */}
        <div className="flex items-start gap-4">
          <div className="bg-green-200 rounded-full p-3 flex-shrink-0">
            <HandHeart className="w-6 h-6 text-green-700" />
          </div>
          <div>
            <h3 className="mb-2 text-green-900">No Social Pressure</h3>
            <p className="text-sm text-gray-700">
              There's no "wrong" answer. The child can tap as many or as few emotions as feels right, without having to explain, 
              make eye contact, or navigate social expectations around emotional expression.
            </p>
          </div>
        </div>

        {/* Pattern Recognition */}
        <div className="flex items-start gap-4">
          <div className="bg-pink-200 rounded-full p-3 flex-shrink-0">
            <MessageCircle className="w-6 h-6 text-pink-700" />
          </div>
          <div>
            <h3 className="mb-2 text-pink-900">Bridge to Support</h3>
            <p className="text-sm text-gray-700">
              Parents/carers receive concrete data about overwhelm patterns (time of day, frequency) without having to rely on the child's 
              ability to recall or describe their feelings verbally. This enables proactive support and environmental modifications.
            </p>
          </div>
        </div>

        {/* Autonomy */}
        <div className="flex items-start gap-4">
          <div className="bg-indigo-200 rounded-full p-3 flex-shrink-0">
            <Shield className="w-6 h-6 text-indigo-700" />
          </div>
          <div>
            <h3 className="mb-2 text-indigo-900">Autonomy & Agency</h3>
            <p className="text-sm text-gray-700">
              The child controls what they share and when. They can choose to communicate emotional states on their own terms, 
              building self-advocacy skills without requiring traditional communication methods.
            </p>
          </div>
        </div>
      </div>

      {/* Key Takeaway */}
      <div className="mt-6 bg-white rounded-lg p-4 border-2 border-purple-300">
        <p className="text-sm text-gray-800">
          <strong>Key Insight:</strong> For non-verbal autistic children, "selecting all emotions" isn't confusion—it's precision. 
          It communicates: "I'm experiencing too much right now," which is exactly the message caregivers need to provide appropriate support.
        </p>
      </div>
    </div>
  );
}
