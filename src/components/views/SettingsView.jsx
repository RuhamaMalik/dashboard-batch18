import { useState } from 'react';
import { CheckCircle2, ImagePlus } from 'lucide-react';

/**
 * Account & Security settings view matching Figma frames 111 and 112.
 */
export default function SettingsView({ user, onUpdateUser }) {
  const [activeTab, setActiveTab] = useState('account');
  const [savedMessage, setSavedMessage] = useState('');

  const [profileForm, setProfileForm] = useState({
    name: user.name,
    email: user.email,
    username: user.username,
    phoneNumber: `${user.phoneCode}  |  ${user.phoneNumber}`,
  });

  const [securityForm, setSecurityForm] = useState({
    oldPassword: '',
    newPassword: '',
    retypePassword: '',
    phoneNumber: `${user.phoneCode}  |  ${user.phoneNumber}`,
  });

  const showToast = (msg) => {
    setSavedMessage(msg);
    setTimeout(() => setSavedMessage(''), 2800);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    const parts = profileForm.name.trim().split(' ');
    onUpdateUser({
      name: profileForm.name.trim() || user.name,
      firstName: parts[0] || user.firstName,
      email: profileForm.email.trim() || user.email,
      username: profileForm.username.trim() || user.username,
    });
    showToast('Profile settings updated.');
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (securityForm.newPassword && securityForm.newPassword !== securityForm.retypePassword) {
      showToast('New passwords do not match.');
      return;
    }
    setSecurityForm((prev) => ({
      ...prev,
      oldPassword: '',
      newPassword: '',
      retypePassword: '',
    }));
    showToast('Password updated successfully.');
  };

  return (
    <div className="bg-white rounded-lg p-6 sm:p-8 shadow-[0_20px_25px_rgba(76,103,100,0.06)]">
      {/* Tabs */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F3F3F5] mb-7">
        <div className="flex items-center gap-7">
          {[
            { id: 'account', label: 'Account' },
            { id: 'security', label: 'Security' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 text-sm font-semibold relative transition-colors cursor-pointer ${
                  isActive ? 'text-[#299D91]' : 'text-[#878787] hover:text-[#191919]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#299D91] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {savedMessage && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#299D91] pb-3">
            <CheckCircle2 className="w-4 h-4" />
            <span>{savedMessage}</span>
          </span>
        )}
      </div>

      {activeTab === 'account' ? (
        <form
          onSubmit={handleProfileSave}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#191919] mb-1.5">
                Full name
              </label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#525256] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#191919] mb-1.5">Email</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#525256] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#191919] mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={profileForm.username}
                onChange={(e) => setProfileForm({ ...profileForm, username: e.target.value })}
                className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#525256] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#191919] mb-1.5">
                Phone Number
              </label>
              <input
                type="text"
                value={profileForm.phoneNumber}
                onChange={(e) => setProfileForm({ ...profileForm, phoneNumber: e.target.value })}
                className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#525256] focus:outline-none transition-colors tabular-nums"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-8 h-11 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Update Profile
              </button>
            </div>
          </div>

          {/* Profile Picture Upload Card */}
          <div className="lg:col-span-6 flex flex-col items-start lg:pl-10">
            <p className="text-sm font-semibold text-[#191919] mb-4">Your Profile Picture</p>
            <div className="flex items-center gap-5">
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-[#EAECEF] bg-[#F4F5F7]">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <label className="w-32 h-24 rounded-lg border border-dashed border-[#D1D1D6] hover:border-[#299D91] flex flex-col items-center justify-center gap-1.5 text-center px-3 cursor-pointer transition-colors">
                <ImagePlus className="w-5 h-5 text-[#878787]" />
                <span className="text-[11px] text-[#878787] leading-tight">
                  Upload your photo
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={() => showToast('Profile photo preview updated.')}
                />
              </label>
            </div>
          </div>
        </form>
      ) : (
        <form onSubmit={handlePasswordSave} className="max-w-md space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#191919] mb-1.5">
              Old Password
            </label>
            <input
              type="password"
              value={securityForm.oldPassword}
              onChange={(e) => setSecurityForm({ ...securityForm, oldPassword: e.target.value })}
              placeholder="••••••••••••"
              className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#191919] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#191919] mb-1.5">
              New Password
            </label>
            <input
              type="password"
              value={securityForm.newPassword}
              onChange={(e) => setSecurityForm({ ...securityForm, newPassword: e.target.value })}
              placeholder="••••••••••••"
              className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#191919] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#191919] mb-1.5">
              Retype Password
            </label>
            <input
              type="password"
              value={securityForm.retypePassword}
              onChange={(e) => setSecurityForm({ ...securityForm, retypePassword: e.target.value })}
              placeholder="••••••••••••"
              className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#191919] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#191919] mb-1.5">
              Phone Number
            </label>
            <input
              type="text"
              value={securityForm.phoneNumber}
              onChange={(e) => setSecurityForm({ ...securityForm, phoneNumber: e.target.value })}
              className="w-full h-11 px-4 rounded-md border border-transparent bg-[#F7F8FA] focus:bg-white focus:border-[#299D91] text-sm text-[#525256] focus:outline-none tabular-nums"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-8 h-11 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Update Password
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
