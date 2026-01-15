'use client';

interface Credentials {
  admin: {
    email: string;
    password: string;
  };
  user: {
    email: string;
    password: string;
    role: string;
  };
}

interface CredentialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceed: () => void;
  credentials: Credentials;
  projectTitle: string;
}

export default function CredentialsModal({ 
  isOpen, 
  onClose, 
  onProceed, 
  credentials, 
  projectTitle 
}: CredentialsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full p-6 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Login Credentials
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Use these credentials to access <span className="font-semibold">{projectTitle}</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Admin Credentials */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              Admin Account
            </h3>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-blue-700 dark:text-blue-400 font-medium">Email</label>
                <p className="text-sm text-gray-900 dark:text-white font-mono bg-white dark:bg-gray-900 px-2 py-1 rounded">
                  {credentials.admin.email}
                </p>
              </div>
              <div>
                <label className="text-xs text-blue-700 dark:text-blue-400 font-medium">Password</label>
                <p className="text-sm text-gray-900 dark:text-white font-mono bg-white dark:bg-gray-900 px-2 py-1 rounded">
                  {credentials.admin.password}
                </p>
              </div>
            </div>
          </div>

          {/* User/Employee Credentials */}
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
            <h3 className="text-sm font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              {credentials.user.role} Account
            </h3>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-green-700 dark:text-green-400 font-medium">Email</label>
                <p className="text-sm text-gray-900 dark:text-white font-mono bg-white dark:bg-gray-900 px-2 py-1 rounded">
                  {credentials.user.email}
                </p>
              </div>
              <div>
                <label className="text-xs text-green-700 dark:text-green-400 font-medium">Password</label>
                <p className="text-sm text-gray-900 dark:text-white font-mono bg-white dark:bg-gray-900 px-2 py-1 rounded">
                  {credentials.user.password}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onProceed}
            className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            Proceed to Project
          </button>
        </div>
      </div>
    </div>
  );
}
