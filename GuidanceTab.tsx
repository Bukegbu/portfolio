import { Heart, MessageCircle, Calendar, Lightbulb, BookOpen, Shield, Phone, ExternalLink } from 'lucide-react';

export function GuidanceTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border-2 border-purple-200">
        <h2 className="text-2xl mb-2">Co-Regulation Guidance</h2>
        <p className="text-gray-700">
          Evidence-based strategies to support your child's emotional wellbeing. 
          These suggestions are informed by autism-specific research and best practices.
        </p>
      </div>

      {/* Emotional Validation Strategies */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-pink-100 rounded-xl p-3">
            <Heart className="w-6 h-6 text-pink-600" />
          </div>
          <h3 className="text-xl">Emotional Validation</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-pink-50 rounded-lg p-4">
            <h4 className="mb-2 text-pink-900">Acknowledge All Feelings</h4>
            <p className="text-sm text-gray-700 mb-3">
              When your child selects multiple emotions, resist the urge to ask them to "pick one." 
              Multiple feelings are valid and authentic, especially for autistic children.
            </p>
            <div className="bg-white rounded p-3 text-sm text-gray-800">
              <p className="mb-1"><strong>Say:</strong> "I can see you're feeling lots of things right now. That must be hard."</p>
              <p><strong>Avoid:</strong> "Which one are you really feeling?" or "You can't be happy and sad at the same time."</p>
            </div>
          </div>

          <div className="bg-pink-50 rounded-lg p-4">
            <h4 className="mb-2 text-pink-900">Name Without Requiring Response</h4>
            <p className="text-sm text-gray-700 mb-3">
              You can name what you observe without forcing verbal communication.
            </p>
            <div className="bg-white rounded p-3 text-sm text-gray-800">
              <p className="mb-1"><strong>Say:</strong> "I noticed you picked worried and sad. I'm here if you need me."</p>
              <p><strong>Avoid:</strong> "Why are you worried? Tell me what happened."</p>
            </div>
          </div>

          <div className="bg-pink-50 rounded-lg p-4">
            <h4 className="mb-2 text-pink-900">Respect Non-Verbal Communication</h4>
            <p className="text-sm text-gray-700">
              The app itself is communication. Don't require your child to also verbally explain 
              what they've already expressed through the app.
            </p>
          </div>
        </div>
      </div>

      {/* Routine Adjustments */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 rounded-xl p-3">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl">Routine Adjustments</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="mb-2 text-blue-900">Pattern-Based Support</h4>
            <p className="text-sm text-gray-700 mb-3">
              Use the timeline and pattern data to identify triggers and adjust routines proactively.
            </p>
            <ul className="text-sm text-gray-700 space-y-2 ml-4 list-disc">
              <li>If overwhelm occurs before school: Build in extra transition time</li>
              <li>If afternoons are difficult: Schedule quiet decompression time</li>
              <li>If bedtime shows anxiety: Start wind-down routine earlier</li>
              <li>If mealtimes trigger stress: Reduce sensory demands (lighting, noise)</li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="mb-2 text-blue-900">Reduce Demands During Overwhelm</h4>
            <p className="text-sm text-gray-700">
              When 4+ emotions are selected, this is a signal to reduce expectations temporarily:
            </p>
            <ul className="text-sm text-gray-700 space-y-1 ml-4 list-disc mt-2">
              <li>Pause non-essential tasks</li>
              <li>Offer choices with fewer options</li>
              <li>Allow retreat to safe space without negotiation</li>
              <li>Defer difficult conversations</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Conversation Starters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-100 rounded-xl p-3">
            <MessageCircle className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl">Conversation Starters (Optional)</h3>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          These are optional openers for children who do communicate verbally. Never pressure for verbal responses.
        </p>

        <div className="space-y-3">
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-800 mb-2">
              💬 "I saw you used the app. Would you like to show me something, or would you rather just sit together?"
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-800 mb-2">
              💬 "You don't have to talk about it. Would a hug help, or some quiet time?"
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-800 mb-2">
              💬 "Sometimes I feel lots of feelings at once too. It's okay to just be."
            </p>
          </div>
        </div>
      </div>

      {/* Sensory Support Strategies */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-100 rounded-xl p-3">
            <Lightbulb className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl">Sensory Support Strategies</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="mb-2 text-purple-900">Calming Input</h4>
            <ul className="text-sm text-gray-700 space-y-1 ml-4 list-disc">
              <li>Weighted blanket or lap pad</li>
              <li>Dim lighting or sunglasses</li>
              <li>Noise-cancelling headphones</li>
              <li>Fidget tools or textured items</li>
              <li>Preferred scents (if helpful)</li>
            </ul>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="mb-2 text-purple-900">Environmental Adjustments</h4>
            <ul className="text-sm text-gray-700 space-y-1 ml-4 list-disc">
              <li>Reduce background noise</li>
              <li>Minimize visual clutter</li>
              <li>Control temperature</li>
              <li>Offer safe retreat space</li>
              <li>Adjust lighting levels</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-indigo-100 rounded-xl p-3">
            <BookOpen className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl">Recommended Resources</h3>
        </div>
        
        <div className="space-y-3">
          <a href="#" className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
            <div>
              <h4 className="mb-1 text-indigo-900">Understanding Co-Regulation</h4>
              <p className="text-xs text-gray-600">Research-backed strategies for emotional support</p>
            </div>
            <ExternalLink className="w-5 h-5 text-indigo-600" />
          </a>

          <a href="#" className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
            <div>
              <h4 className="mb-1 text-indigo-900">Sensory Processing Guide</h4>
              <p className="text-xs text-gray-600">Identifying and addressing sensory needs</p>
            </div>
            <ExternalLink className="w-5 h-5 text-indigo-600" />
          </a>

          <a href="#" className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
            <div>
              <h4 className="mb-1 text-indigo-900">Non-Verbal Communication</h4>
              <p className="text-xs text-gray-600">Supporting children who communicate differently</p>
            </div>
            <ExternalLink className="w-5 h-5 text-indigo-600" />
          </a>
        </div>
      </div>

      {/* Safeguarding & Support Links */}
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-6 h-6 text-red-600" />
          <h3 className="text-xl text-red-900">Safeguarding & Emergency Support</h3>
        </div>
        
        <p className="text-sm text-red-800 mb-4">
          If you have immediate concerns about your child's safety or wellbeing, please contact appropriate services:
        </p>

        <div className="space-y-3">
          <a href="tel:999" className="flex items-center gap-3 p-4 bg-white rounded-lg border-2 border-red-300 hover:border-red-400 transition-colors">
            <Phone className="w-5 h-5 text-red-600" />
            <div>
              <h4 className="text-red-900">Emergency Services</h4>
              <p className="text-xs text-gray-600">999 (UK) - Immediate danger</p>
            </div>
          </a>

          <a href="tel:116123" className="flex items-center gap-3 p-4 bg-white rounded-lg border-2 border-red-300 hover:border-red-400 transition-colors">
            <Phone className="w-5 h-5 text-red-600" />
            <div>
              <h4 className="text-red-900">Samaritans</h4>
              <p className="text-xs text-gray-600">116 123 (Free, 24/7)</p>
            </div>
          </a>

          <a href="tel:08088005000" className="flex items-center gap-3 p-4 bg-white rounded-lg border-2 border-red-300 hover:border-red-400 transition-colors">
            <Phone className="w-5 h-5 text-red-600" />
            <div>
              <h4 className="text-red-900">Young Minds Parent Helpline</h4>
              <p className="text-xs text-gray-600">0808 802 5544</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
