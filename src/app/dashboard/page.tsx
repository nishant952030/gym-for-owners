'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Member, GymSettings, DashboardStats } from '@/lib/types';
import {
  getMembers,
  addMember,
  updateMember,
  deleteMember,
  renewMember,
  getOwnerSettings,
  saveOwnerSettings,
  exportDataAsJSON,
  DEFAULT_SETTINGS,
} from '@/lib/firestoreDb';
import { getMemberStatus } from '@/lib/dateUtils';
import { useAuth } from '@/components/auth/AuthProvider';
import TopStats from '@/components/dashboard/TopStats';
import MemberFilters from '@/components/dashboard/MemberFilters';
import MemberCard from '@/components/dashboard/MemberCard';
import AddMemberModal from '@/components/dashboard/AddMemberModal';
import EditMemberModal from '@/components/dashboard/EditMemberModal';
import SettingsModal from '@/components/dashboard/SettingsModal';
import MobileNav from '@/components/dashboard/MobileNav';
import FAB from '@/components/dashboard/FAB';
import {
  Dumbbell, Plus, Settings, Sun, Moon, LogOut,
  ShieldCheck, Download, Search, Loader2
} from 'lucide-react';

export default function DashboardPage() {
  const { user, loading: authLoading, signOut } = useAuth();
  const router = useRouter();

  const [members, setMembers] = useState<Member[]>([]);
  const [settings, setSettings] = useState<GymSettings>(DEFAULT_SETTINGS);
  const [darkMode, setDarkMode] = useState(true);
  const [dataLoading, setDataLoading] = useState(true);

  // Filters & State
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dueDateAsc');
  const [activeTab, setActiveTab] = useState('roster');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // ─── Auth Guard ───────────────────────────────────────────────────
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [user, authLoading, router]);

  // ─── Load data from Firestore ─────────────────────────────────────
  useEffect(() => {
    if (!user) return;
    setDataLoading(true);

    Promise.all([
      getOwnerSettings(user.uid),
      getMembers(user.uid),
    ]).then(([ownerSettings, ownerMembers]) => {
      if (!ownerSettings || !ownerSettings.gymName) {
        // Not onboarded yet
        router.replace('/onboarding');
        return;
      }
      setSettings(ownerSettings);
      setMembers(ownerMembers);
      setDataLoading(false);
    }).catch(err => {
      console.error('Failed to load dashboard data:', err);
      setDataLoading(false);
    });
  }, [user, router]);

  // Sync theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // ─── Handlers ─────────────────────────────────────────────────────

  const handleAddMember = async (newMemberData: Omit<Member, 'id'>) => {
    if (!user) throw new Error('Not signed in');
    const newMember = await addMember(user.uid, newMemberData); // let errors bubble up to modal
    setMembers(prev => [newMember, ...prev]);
    showToast(`Added ${newMember.name} to roster!`);
  };


  const handleRenewMember = async (id: string) => {
    if (!user) return;
    const m = members.find(x => x.id === id);
    try {
      const updated = await renewMember(user.uid, id, members);
      setMembers(updated);
      showToast(`Renewed payment for ${m?.name || 'member'}!`);
    } catch {
      showToast('Failed to renew. Try again.');
    }
  };

  const handleUpdateMember = async (updated: Member) => {
    if (!user) return;
    try {
      await updateMember(user.uid, updated);
      setMembers(prev => prev.map(m => m.id === updated.id ? updated : m));
      showToast(`Updated details for ${updated.name}`);
    } catch {
      showToast('Failed to update member. Try again.');
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!user) return;
    const m = members.find(x => x.id === id);
    if (confirm(`Remove ${m?.name || 'this member'} from gym roster?`)) {
      try {
        await deleteMember(user.uid, id);
        setMembers(prev => prev.filter(x => x.id !== id));
        showToast(`Removed ${m?.name || 'member'}`);
      } catch {
        showToast('Failed to delete. Try again.');
      }
    }
  };

  const handleUpdateSettings = async (newSettings: GymSettings) => {
    if (!user) return;
    try {
      await saveOwnerSettings(user.uid, newSettings);
      setSettings(newSettings);
      showToast('Saved gym settings!');
    } catch {
      showToast('Failed to save settings. Try again.');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace('/login');
  };

  // handleDataReload: re-fetch from Firestore
  const handleDataReload = async () => {
    if (!user) return;
    const [newSettings, newMembers] = await Promise.all([
      getOwnerSettings(user.uid),
      getMembers(user.uid),
    ]);
    if (newSettings) setSettings(newSettings);
    setMembers(newMembers);
    showToast('Reloaded data from cloud!');
  };

  // ─── Stats ────────────────────────────────────────────────────────
  const stats: DashboardStats = useMemo(() => {
    let paidCount = 0, dueCount = 0, overdueCount = 0;
    let monthlyRevenueCollected = 0, monthlyRevenuePending = 0;

    members.forEach(m => {
      const st = getMemberStatus(m.nextDueDate);
      if (st === 'paid') { paidCount++; monthlyRevenueCollected += m.feeAmount; }
      else if (st === 'due') { dueCount++; monthlyRevenuePending += m.feeAmount; }
      else if (st === 'overdue') { overdueCount++; monthlyRevenuePending += m.feeAmount; }
    });

    return { totalMembers: members.length, paidCount, dueCount, overdueCount, monthlyRevenueCollected, monthlyRevenuePending };
  }, [members]);

  // ─── Filtered Members ─────────────────────────────────────────────
  const filteredMembers = useMemo(() => {
    return members
      .filter(m => {
        if (activeFilter !== 'all') {
          if (getMemberStatus(m.nextDueDate) !== activeFilter) return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return m.name.toLowerCase().includes(q) || m.phone.includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'nameAsc') return a.name.localeCompare(b.name);
        if (sortBy === 'feeDesc') return b.feeAmount - a.feeAmount;
        return new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime();
      });
  }, [members, activeFilter, searchQuery, sortBy]);

  // ─── Loading States ───────────────────────────────────────────────
  if (authLoading || (user && dataLoading)) {
    return (
      <div className="min-h-screen bg-[#090d16] text-white flex flex-col items-center justify-center p-4 gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <Dumbbell className="w-6 h-6 text-white" />
        </div>
        <Loader2 className="w-6 h-6 text-emerald-500 animate-spin" />
        <p className="text-xs text-gray-400 font-semibold">Loading your gym data...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#090d16] text-gray-900 dark:text-gray-100 pb-28 sm:pb-16 transition-colors">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-gray-900 text-white dark:bg-emerald-500 dark:text-gray-950 font-bold text-xs shadow-2xl animate-bounce flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Mobile Header */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold shadow-md shadow-emerald-500/20">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="font-extrabold text-base leading-tight text-gray-900 dark:text-white">
                  {settings.gymName || 'My Gym'}
                </h1>
                <p className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                  {user.displayName?.split(' ')[0] || 'Owner'}&apos;s Dashboard
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* User Avatar */}
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Owner'}
                className="w-8 h-8 rounded-full border-2 border-emerald-500/30"
                referrerPolicy="no-referrer"
              />
            )}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-600" />}
            </button>

            <button
              onClick={() => setIsSettingsModalOpen(true)}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              onClick={handleSignOut}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-500/25"
            >
              <Plus className="w-4 h-4" />
              Add Member
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 pt-4 sm:pt-6 space-y-6">
        <TopStats
          stats={stats}
          settings={settings}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        <MemberFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          totalFilteredCount={filteredMembers.length}
        />

        {filteredMembers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMembers.map(member => (
              <MemberCard
                key={member.id}
                member={member}
                settings={settings}
                onRenew={handleRenewMember}
                onEdit={m => { setEditingMember(m); setIsEditModalOpen(true); }}
                onDelete={handleDeleteMember}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 text-center border border-gray-200 dark:border-gray-700 space-y-3">
            <div className="w-14 h-14 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto">
              <Dumbbell className="w-7 h-7 text-gray-400" />
            </div>
            {members.length === 0 ? (
              <>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">No Members Yet</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                  Add your first gym member to start tracking payments and sending WhatsApp reminders.
                </p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-emerald-500 text-white font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  Add First Member
                </button>
              </>
            ) : (
              <>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">No Members Found</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                  No members matched your search. Try clearing your filter.
                </p>
                <button
                  onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-emerald-500 text-white font-bold text-xs"
                >
                  Show All Members
                </button>
              </>
            )}
          </div>
        )}
      </main>

      {/* FAB */}
      <FAB onClick={() => setIsAddModalOpen(true)} />

      {/* Bottom Nav */}
      <MobileNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
      />

      {/* Modals */}
      <AddMemberModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddMember}
        settings={settings}
      />

      <EditMemberModal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setEditingMember(null); }}
        onUpdate={handleUpdateMember}
        member={editingMember}
        settings={settings}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onDataResetOrImport={handleDataReload}
      />
    </div>
  );
}
