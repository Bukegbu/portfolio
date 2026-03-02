import { useState } from 'react';
import { Lock, AlertCircle } from 'lucide-react';

interface ParentAuthProps {
  onAuthenticated: () => void;
  isSetup?: boolean;
}

export function ParentAuth({ onAuthenticated, isSetup = false }: ParentAuthProps) {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const storedPin = localStorage.getItem('parent_pin');

  const handlePinInput = (value: string) => {
    const numericValue = value.replace(/\D/g, '').slice(0, 4);
    
    if (showConfirm) {
      setConfirmPin(numericValue);
    } else {
      setPin(numericValue);
    }
    setError('');
  };

  const handleSubmit = () => {
    if (isSetup) {
      // Setting up new PIN
      if (!showConfirm) {
        if (pin.length === 4) {
          setShowConfirm(true);
        } else {
          setError('PIN must be 4 digits');
        }
      } else {
        // Confirming PIN
        if (confirmPin === pin) {
          localStorage.setItem('parent_pin', pin);
          onAuthenticated();
        } else {
          setError('PINs do not match. Please try again.');
          setShowConfirm(false);
          setPin('');
          setConfirmPin('');
        }
      }
    } else {
      // Logging in with existing PIN
      if (pin === storedPin) {
        onAuthenticated();
      } else {
        setError('Incorrect PIN. Please try again.');
        setPin('');
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && pin.length === 4) {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl mb-2">
            {isSetup ? 'Create Parent PIN' : 'Parent Access'}
          </h1>
          <p className="text-gray-600">
            {isSetup 
              ? 'Set up a 4-digit PIN to secure parent access'
              : 'Enter your PIN to access parent dashboard'
            }
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl">
          {isSetup && !showConfirm && (
            <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-amber-900">
                <strong>Important:</strong> This PIN protects access to your child's emotional data. 
                Choose something memorable but secure.
              </p>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm text-gray-700 mb-3">
              {showConfirm ? 'Confirm your PIN' : 'Enter 4-digit PIN'}
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={showConfirm ? confirmPin : pin}
              onChange={(e) => handlePinInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="••••"
              className="w-full p-4 border-2 border-gray-200 rounded-xl text-center text-3xl tracking-widest focus:outline-none focus:border-purple-500 transition-colors"
              autoFocus
            />
          </div>

          {/* PIN Dots Indicator */}
          <div className="flex justify-center gap-3 mb-6">
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                className={`w-4 h-4 rounded-full transition-colors ${
                  (showConfirm ? confirmPin : pin).length > i
                    ? 'bg-purple-500'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border-2 border-red-200 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={(showConfirm ? confirmPin : pin).length !== 4}
            className={`w-full rounded-xl p-4 transition-all ${
              (showConfirm ? confirmPin : pin).length === 4
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isSetup 
              ? (showConfirm ? 'Confirm PIN' : 'Continue')
              : 'Unlock Parent Dashboard'
            }
          </button>

          {isSetup && (
            <p className="text-xs text-gray-500 text-center mt-4">
              You can change this PIN later in Settings
            </p>
          )}

          {!isSetup && (
            <p className="text-xs text-gray-500 text-center mt-4">
              Forgot your PIN? You'll need to reset the app and lose all data.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
