import { useState } from "react";
import {
  Trash2,
  Shield,
  Database,
  AlertTriangle,
  CheckCircle,
  Lock,
  FileText,
} from "lucide-react";

export function SettingsPanel() {
  const [showDeleteConfirm, setShowDeleteConfirm] =
    useState(false);
  const [deleteStep, setDeleteStep] = useState(1);
  const [confirmText, setConfirmText] = useState("");
  const [dataErased, setDataErased] = useState(false);

  const handleDeleteData = () => {
    // Simulate data deletion (in real app, would clear localStorage/indexedDB)
    localStorage.removeItem("emotional_data");
    setDataErased(true);
    setTimeout(() => {
      setShowDeleteConfirm(false);
      setDeleteStep(1);
      setConfirmText("");
      setDataErased(false);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Privacy & Data Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl">
            Privacy & Data Management
          </h2>
        </div>

        {/* Data Storage Information */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-5 mb-6">
          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="mb-2">Local Data Storage</h3>
              <p className="text-sm text-blue-900 mb-3">
                All emotional communication data is stored
                locally on this device only. No data is
                transmitted to external servers or third
                parties.
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-700">
                <Lock className="w-4 h-4" />
                <span>
                  Your data remains private and under your
                  control
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* GDPR Compliance */}
        <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-5 mb-6">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="mb-2">
                Right to Erasure (GDPR Article 17)
              </h3>
              <p className="text-sm text-purple-900 mb-2">
                In compliance with UK GDPR Article 17, you have
                the right to request the erasure of your child's
                emotional data at any time.
              </p>
              <p className="text-sm text-purple-900">
                This demonstrates our commitment to data
                protection and your fundamental right to be
                forgotten.
              </p>
            </div>
          </div>
        </div>

        {/* Data Statistics */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">
              Total Records
            </div>
            <div className="text-2xl">42</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">
              Storage Used
            </div>
            <div className="text-2xl">~2KB</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">
              First Entry
            </div>
            <div className="text-2xl">7d ago</div>
          </div>
        </div>

        {/* Delete Data Button */}
        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full bg-red-500 hover:bg-red-600 text-white rounded-lg p-4 flex items-center justify-center gap-3 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
            <span>Erase All Emotional Data</span>
          </button>
        ) : (
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6">
            {dataErased ? (
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl mb-2 text-green-900">
                  Data Successfully Erased
                </h3>
                <p className="text-sm text-green-700">
                  All emotional communication data has been
                  permanently deleted from this device.
                </p>
              </div>
            ) : (
              <>
                {/* Step 1: Warning */}
                {deleteStep === 1 && (
                  <div>
                    <div className="flex items-start gap-3 mb-4">
                      <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
                      <div>
                        <h3 className="mb-2 text-red-900">
                          ⚠️ Warning: Permanent Action
                        </h3>
                        <p className="text-sm text-red-800 mb-3">
                          You are about to permanently erase all
                          emotional data stored for your child.
                          This action cannot be undone.
                        </p>
                        <div className="bg-white rounded p-3 mb-4 text-sm text-red-900">
                          <p className="mb-2">
                            This will delete:
                          </p>
                          <ul className="list-disc list-inside space-y-1 ml-2">
                            <li>
                              All emotional check-in records
                            </li>
                            <li>
                              Historical patterns and trends
                            </li>
                            <li>
                              AI-generated insights and
                              recommendations
                            </li>
                            <li>
                              Timeline data and annotations
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          setShowDeleteConfirm(false)
                        }
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg p-3 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => setDeleteStep(2)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg p-3 transition-colors"
                      >
                        Continue to Delete
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Confirmation */}
                {deleteStep === 2 && (
                  <div>
                    <h3 className="mb-4 text-red-900">
                      Final Confirmation Required
                    </h3>
                    <p className="text-sm text-red-800 mb-4">
                      To confirm deletion, please type{" "}
                      <strong>DELETE MY DATA</strong> in the box
                      below:
                    </p>

                    <input
                      type="text"
                      value={confirmText}
                      onChange={(e) =>
                        setConfirmText(e.target.value)
                      }
                      placeholder="Type DELETE MY DATA"
                      className="w-full p-3 border-2 border-red-300 rounded-lg mb-4 focus:outline-none focus:border-red-500"
                    />

                    <div className="bg-white rounded p-3 mb-4 text-xs text-gray-700">
                      <p className="mb-2">Legal Notice:</p>
                      <p>
                        By confirming this action, you are
                        exercising your right to erasure under
                        UK GDPR Article 17. Once deleted, this
                        data cannot be recovered. This action is
                        being performed in accordance with data
                        protection regulations.
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setDeleteStep(1);
                          setConfirmText("");
                        }}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg p-3 transition-colors"
                      >
                        Go Back
                      </button>
                      <button
                        onClick={handleDeleteData}
                        disabled={
                          confirmText !== "DELETE MY DATA"
                        }
                        className={`flex-1 rounded-lg p-3 transition-colors flex items-center justify-center gap-2 ${
                          confirmText === "DELETE MY DATA"
                            ? "bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        <Trash2 className="w-4 h-4" />
                        Permanently Erase Data
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Additional Privacy Information */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="mb-4">Data Protection Principles</h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <p>
              <strong>Transparency:</strong> You have full
              visibility into what data is collected and how
              it's used.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <p>
              <strong>Control:</strong> You maintain complete
              control over your child's data at all times.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <p>
              <strong>Security:</strong> Data is stored locally
              with no external transmission or third-party
              access.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <p>
              <strong>Right to Erasure:</strong> Exercise your
              GDPR rights to delete data permanently at any
              time.
            </p>
          </div>
        </div>
      </div>

      {/* Data Export Option */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="mb-4">
          Data Portability (GDPR Article 20)
        </h3>
        <p className="text-sm text-gray-700 mb-4">
          You have the right to receive your child's emotional
          data in a structured, commonly used format.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-6 py-3 transition-colors">
          Export Data (JSON)
        </button>
      </div>
    </div>
  );
}