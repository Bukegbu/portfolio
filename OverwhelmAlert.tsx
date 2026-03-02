import { AlertCircle, Heart, Lightbulb } from 'lucide-react';

interface OverwhelmAlertProps {
  count: number;
}

export function OverwhelmAlert({ count }: OverwhelmAlertProps) {
  if (count === 0) return null;

  return (
    <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-6 mb-6 shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <AlertCircle className="w-8 h-8 text-orange-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl mb-2 text-orange-900 flex items-center gap-2">
            Overwhelm Detected: {count} instance{count !== 1 ? 's' : ''} this week
          </h3>
          <p className="text-sm text-orange-800 mb-4">
            Your child selected 4 or more emotions simultaneously, which may indicate they are experiencing emotional overwhelm or difficulty distinguishing individual feelings.
          </p>

          {/* Why This Helps Non-Verbal Autistic Children */}
          <div className="bg-white rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3 mb-3">
              <Heart className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm mb-2 text-gray-900">Supporting Non-Verbal Communication</h4>
                <p className="text-xs text-gray-700 mb-2">
                  Multiple emotion selection is particularly valuable for non-verbal autistic children because:
                </p>
                <ul className="text-xs text-gray-700 space-y-1 ml-4 list-disc">
                  <li>They may experience multiple emotions at once without ability to verbalize priority</li>
                  <li>Emotional granularity can be challenging - "all feelings" may be the most accurate expression</li>
                  <li>Provides a safe, pressure-free way to communicate complex internal states</li>
                  <li>Removes the need for language or social interaction to express distress</li>
                  <li>Visual selection reduces cognitive load compared to verbal explanation</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actionable Advice */}
          <div className="bg-orange-100 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-orange-700 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm mb-2 text-orange-900">Recommended Actions</h4>
                <ul className="text-xs text-orange-900 space-y-2">
                  <li><strong>Immediate:</strong> Check for sensory triggers (noise, light, textures)</li>
                  <li><strong>Validate:</strong> Acknowledge all feelings without asking to explain them verbally</li>
                  <li><strong>Simplify:</strong> Reduce demands and offer a quiet, safe space</li>
                  <li><strong>Sensory support:</strong> Offer preferred calming items (weighted blanket, fidget, quiet activity)</li>
                  <li><strong>Pattern watch:</strong> Note time of day and preceding activities to identify triggers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
