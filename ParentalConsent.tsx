import { useState } from 'react';
import { CheckCircle, AlertCircle, FileText, Database, Shield, Eye } from 'lucide-react';

interface ParentalConsentProps {
  onComplete: () => void;
  onBack: () => void;
}

export function ParentalConsent({ onComplete, onBack }: ParentalConsentProps) {
  const [consents, setConsents] = useState({
    purpose: false,
    dataHandling: false,
    noMedical: false,
    gdpr: false,
  });

  const allConsentsGiven = Object.values(consents).every(Boolean);

  const toggleConsent = (key: keyof typeof consents) => {
    setConsents(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl mb-3">Parental Consent Required</h1>
          <p className="text-gray-600">
            Please review and accept the following terms before setting up Cup Phone
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl space-y-6">
          {/* Purpose Explanation */}
          <div className="border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-purple-100 rounded-lg p-2 flex-shrink-0">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">Purpose & Scope</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Cup Phone is a <strong>non-diagnostic, supportive communication tool</strong> designed to help 
                  children express emotions visually and help parents/carers understand emotional patterns. 
                  It is not a medical device and does not diagnose, treat, or provide medical advice.
                </p>
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consents.purpose}
                onChange={() => toggleConsent('purpose')}
                className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-sm text-gray-800">
                I understand that Cup Phone is a supportive tool, not a medical or diagnostic service
              </span>
            </label>
          </div>

          {/* Data Handling */}
          <div className="border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-100 rounded-lg p-2 flex-shrink-0">
                <Database className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">Data Storage & Encryption</h3>
                <ul className="text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>All data is stored <strong>locally on this device only</strong></li>
                  <li>No data is transmitted to external servers or third parties</li>
                  <li>Data includes: emotion selections, timestamps, and optional context</li>
                  <li>No photos, audio recordings, or biometric data are collected</li>
                </ul>
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consents.dataHandling}
                onChange={() => toggleConsent('dataHandling')}
                className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-sm text-gray-800">
                I understand how data is collected and stored locally
              </span>
            </label>
          </div>

          {/* Not for PII or Sensitive Data */}
          <div className="border-2 border-amber-200 rounded-xl p-6 bg-amber-50">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-amber-100 rounded-lg p-2 flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-amber-900">Important Privacy Notice</h3>
                <p className="text-sm text-amber-800 mb-2">
                  Cup Phone is designed for emotional communication support and is <strong>not intended for 
                  collecting personally identifiable information (PII) or securing highly sensitive data</strong>.
                </p>
                <p className="text-sm text-amber-800">
                  Do not enter medical diagnoses, detailed personal information, or information you 
                  consider highly confidential. Use only first names or nicknames.
                </p>
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consents.noMedical}
                onChange={() => toggleConsent('noMedical')}
                className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-sm text-gray-800">
                I will not use Cup Phone to store medical diagnoses or highly sensitive personal information
              </span>
            </label>
          </div>

          {/* GDPR Compliance */}
          <div className="border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-green-100 rounded-lg p-2 flex-shrink-0">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">Your Rights Under UK GDPR</h3>
                <ul className="text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li><strong>Right to Erasure (Article 17):</strong> Delete all data at any time</li>
                  <li><strong>Right to Portability (Article 20):</strong> Export data in JSON format</li>
                  <li><strong>Transparency:</strong> Full visibility into collected data</li>
                  <li><strong>Control:</strong> Complete control over your child's data</li>
                </ul>
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consents.gdpr}
                onChange={() => toggleConsent('gdpr')}
                className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-sm text-gray-800">
                I understand my GDPR rights and how to exercise them
              </span>
            </label>
          </div>

          {/* Parental Responsibility Statement */}
          <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Eye className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
              <p className="text-sm text-purple-900">
                <strong>Parental Responsibility:</strong> By proceeding, I confirm that I am a parent or 
                legal guardian with authority to consent on behalf of the child who will use this application. 
                I will supervise the initial setup and ensure the child understands how to use Cup Phone.
              </p>
            </div>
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
              onClick={onComplete}
              disabled={!allConsentsGiven}
              className={`flex-1 rounded-xl p-4 transition-all flex items-center justify-center gap-2 ${
                allConsentsGiven
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {allConsentsGiven && <CheckCircle className="w-5 h-5" />}
              Accept & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}