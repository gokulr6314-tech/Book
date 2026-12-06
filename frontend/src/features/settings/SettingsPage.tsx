import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, LogOut, Shield, ShieldBan, Trash2, User as UserIcon } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AppShell } from '@/components/layout/AppShell';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/common/Button';
import { Input, Textarea } from '@/components/common/Input';
import { Dropdown } from '@/components/common/Dropdown';
import { ConfirmationDialog } from '@/components/common/Feedback';
import { UserAvatar } from '@/components/users/UserAvatar';

type SettingsSection = 'profile' | 'account' | 'privacy' | 'security' | 'blocked';

export const SettingsPage: React.FC = () => {
  useDocumentTitle('Settings');
  const navigate = useNavigate();
  const {
    currentUser,
    updateCurrentUser,
    getUserById,
    unblockUser,
    logout,
    showToast,
  } = useBoook();

  const [section, setSection] = useState<SettingsSection>('profile');

  // Edit profile form
  const [name, setName] = useState(currentUser.name);
  const [username, setUsername] = useState(currentUser.username);
  const [location, setLocation] = useState(currentUser.location ?? '');
  const [bio, setBio] = useState(currentUser.bio);
  const [email, setEmail] = useState(currentUser.email);
  const [yearlyGoal, setYearlyGoal] = useState(String(currentUser.yearlyReadingGoal));

  // Security password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Account management dialog
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      name: name.trim() || currentUser.name,
      username: username.trim().toLowerCase() || currentUser.username,
      location: location.trim(),
      bio: bio.trim(),
      yearlyReadingGoal: Number(yearlyGoal) || currentUser.yearlyReadingGoal,
    });
    showToast({
      title: 'Profile updated',
      description: 'Your reader identity changes have been saved.',
      variant: 'success',
    });
  };

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({ email: email.trim() || currentUser.email });
    showToast({
      title: 'Account preferences saved',
      variant: 'success',
    });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || newPassword.length < 8 || newPassword !== confirmPassword) {
      showToast({
        title: 'Check password fields',
        description: 'New password must be at least 8 characters and match confirmation.',
        variant: 'error',
      });
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showToast({
      title: 'Password updated',
      description: 'Your security credentials have been refreshed.',
      variant: 'success',
    });
  };

  const blockedUsers = currentUser.blockedUserIds
    .map((id) => getUserById(id))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const navItems: Array<{ id: SettingsSection; label: string; icon: React.ReactNode }> = [
    { id: 'profile', label: 'Edit Profile', icon: <UserIcon className="w-4 h-4" /> },
    { id: 'account', label: 'Account Settings', icon: <Shield className="w-4 h-4" /> },
    { id: 'privacy', label: 'Privacy', icon: <Lock className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Lock className="w-4 h-4" /> },
    { id: 'blocked', label: `Blocked Users (${blockedUsers.length})`, icon: <ShieldBan className="w-4 h-4" /> },
  ];

  return (
    <AppShell title="Settings" subtitle="Manage your reader profile, privacy, and security">
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        description="Customize how your library appears to the community and manage your account."
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Settings Navigation */}
        <aside className="lg:col-span-3 editorial-card p-2.5 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-colors cursor-pointer ${
                section === item.id
                  ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        {/* Active Panel */}
        <div className="lg:col-span-9 space-y-6">
          {section === 'profile' && (
            <form onSubmit={handleSaveProfile} className="editorial-card p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-4 pb-4 border-b border-[var(--color-border)]">
                <UserAvatar name={name} src={currentUser.avatarUrl} size="lg" />
                <div>
                  <h3 className="font-editorial text-2xl font-semibold">Edit Public Profile</h3>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Visible on your reader card, reviews, and page posts.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Display Name" value={name} onChange={(e) => setName(e.target.value)} />
                <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <Input
                  label="Annual Reading Goal"
                  type="number"
                  min={1}
                  max={365}
                  value={yearlyGoal}
                  onChange={(e) => setYearlyGoal(e.target.value)}
                />
              </div>

              <Textarea label="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />

              <div className="flex justify-end">
                <Button type="submit">Save Profile Changes</Button>
              </div>
            </form>
          )}

          {section === 'account' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveAccount} className="editorial-card p-6 sm:p-8 space-y-5">
                <h3 className="font-editorial text-2xl font-semibold">Account Details</h3>
                <Input
                  label="Primary Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="flex justify-end">
                  <Button type="submit">Save Account</Button>
                </div>
              </form>

              <section className="editorial-card p-6 sm:p-8 space-y-4 border-[var(--color-accent-border)]">
                <h3 className="font-editorial text-2xl font-semibold">Account Management</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Export a copy of your shelves, sign out of this session, or deactivate your account.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Button
                    variant="outline"
                    onClick={() =>
                      showToast({
                        title: 'Library export prepared',
                        description: 'Your reading catalog CSV has been generated.',
                        variant: 'success',
                      })
                    }
                  >
                    Export Library Data
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      logout();
                      navigate(ROUTES.LOGIN);
                    }}
                    leftIcon={<LogOut className="w-4 h-4" />}
                  >
                    Sign Out
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => setDeleteConfirmOpen(true)}
                    leftIcon={<Trash2 className="w-4 h-4" />}
                  >
                    Deactivate Account
                  </Button>
                </div>
              </section>
            </div>
          )}

          {section === 'privacy' && (
            <section className="editorial-card p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-editorial text-2xl font-semibold">Privacy Controls</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Decide who can browse your personal shelves and reading activity.
                </p>
              </div>

              <div className="space-y-5 divide-y divide-[var(--color-border)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <div>
                    <p className="text-sm font-medium">Profile Visibility</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Control who can view your bio, featured books, and posts.
                    </p>
                  </div>
                  <Dropdown
                    value={currentUser.privacy.profileVisibility}
                    onChange={(val) => {
                      updateCurrentUser({
                        privacy: { ...currentUser.privacy, profileVisibility: val },
                      });
                      showToast({ title: 'Privacy updated', variant: 'success' });
                    }}
                    options={[
                      { value: 'public', label: 'Public (Everyone)' },
                      { value: 'followers', label: 'Followers Only' },
                    ]}
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5">
                  <div>
                    <p className="text-sm font-medium">Personal Library Visibility</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Choose who can see your Want to Read and Currently Reading shelves.
                    </p>
                  </div>
                  <Dropdown
                    value={currentUser.privacy.libraryVisibility}
                    onChange={(val) => {
                      updateCurrentUser({
                        privacy: { ...currentUser.privacy, libraryVisibility: val },
                      });
                      showToast({ title: 'Library privacy updated', variant: 'success' });
                    }}
                    options={[
                      { value: 'public', label: 'Public' },
                      { value: 'followers', label: 'Followers Only' },
                      { value: 'private', label: 'Private (Only Me)' },
                    ]}
                  />
                </div>

                <label className="flex items-center justify-between gap-4 pt-5 cursor-pointer">
                  <div>
                    <p className="text-sm font-medium">Broadcast Reading Milestones</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Share when you finish a book or reach your annual reading goal.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={currentUser.privacy.showReadingActivity}
                    onChange={(e) => {
                      updateCurrentUser({
                        privacy: {
                          ...currentUser.privacy,
                          showReadingActivity: e.target.checked,
                        },
                      });
                      showToast({ title: 'Activity preference saved', variant: 'info' });
                    }}
                    className="w-4 h-4 accent-[var(--color-accent)]"
                  />
                </label>
              </div>
            </section>
          )}

          {section === 'security' && (
            <form onSubmit={handleChangePassword} className="editorial-card p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-editorial text-2xl font-semibold">Security &amp; Password</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Keep your account protected with a strong, unique password.
                </p>
              </div>
              <Input
                label="Current Password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit">Update Password</Button>
              </div>
            </form>
          )}

          {section === 'blocked' && (
            <section className="editorial-card p-6 sm:p-8 space-y-4">
              <div>
                <h3 className="font-editorial text-2xl font-semibold">Blocked Users</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Blocked accounts cannot view your posts or send replies.
                </p>
              </div>
              {blockedUsers.length > 0 ? (
                <div className="divide-y divide-[var(--color-border)]">
                  {blockedUsers.map((u) => (
                    <div key={u.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <UserAvatar name={u.name} src={u.avatarUrl} size="sm" />
                        <div>
                          <p className="text-sm font-medium">{u.name}</p>
                          <p className="text-xs text-[var(--color-text-secondary)]">@{u.username}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => unblockUser(u.id)}>
                        Unblock
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[var(--color-text-secondary)] italic">
                  You haven’t blocked any accounts.
                </p>
              )}
            </section>
          )}
        </div>
      </div>

      <ConfirmationDialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          logout();
          navigate(ROUTES.LANDING);
        }}
        title="Deactivate your BOOOK account?"
        description="Your profile and shelves will be hidden from the community until you sign back in. In this mock frontend preview, you will be signed out to the landing page."
        confirmLabel="Deactivate & Sign Out"
      />
    </AppShell>
  );
};
