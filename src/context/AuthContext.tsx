'use client';

import React, { createContext, useContext } from 'react';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export interface User {
  name: string;
  email: string;
  avatar?: string;
  provider?: 'email' | 'google' | 'github';
}

export interface RegisteredUserRecord extends User {
  password?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signin: (email: string, pass: string) => Promise<boolean>;
  signup: (name: string, email: string, pass: string) => Promise<boolean>;
  socialLogin: (provider: 'google' | 'github') => Promise<void>;
  updateUser: (newName: string, newAvatar?: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const session = authClient.useSession();
  const loading = session.isPending;
  const user: User | null = session.data?.user
    ? {
        name: session.data.user.name,
        email: session.data.user.email,
        avatar: session.data.user.image || undefined,
        provider: 'email',
      }
    : null;

  // Verified Real-Life Sign In
  const signin = async (emailInput: string, passInput: string): Promise<boolean> => {
    const email = emailInput.trim().toLowerCase();
    const pass = passInput;

    if (!email || !pass) {
      toast.error('ইমেইল এবং পাসওয়ার্ড প্রদান করুন');
      return false;
    }

    const result = await authClient.signIn.email({
      email,
      password: pass,
      callbackURL: '/',
    });

    if (result.error) {
      toast.error(result.error.message || 'সাইন ইন করা যায়নি। ইমেইল অথবা পাসওয়ার্ড যাচাই করুন।');
      return false;
    }

    toast.success('সফলভাবে সাইন ইন হয়েছে।');
    return true;
  };

  // Verified Real-Life Sign Up
  const signup = async (nameInput: string, emailInput: string, passInput: string): Promise<boolean> => {
    const name = nameInput.trim();
    const email = emailInput.trim().toLowerCase();
    const pass = passInput;

    if (!name || !email || !pass) {
      toast.error('সকল প্রয়োজনীয় তথ্য পূরণ করুন');
      return false;
    }

    if (pass.length < 6) {
      toast.error('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে');
      return false;
    }

    const result = await authClient.signUp.email({
      name,
      email,
      password: pass,
    });

    if (result.error) {
      toast.error(result.error.message || 'রেজিস্ট্রেশন করা যায়নি।');
      return false;
    }

    toast.success('সফলভাবে রেজিস্ট্রেশন সম্পন্ন হয়েছে!');
    return true;
  };

  const socialLogin = async (provider: 'google' | 'github') => {
    try {
      const result = await authClient.signIn.social({
        provider,
        callbackURL: '/',
      });

      if (result.error) {
        toast.error(result.error.message || 'সোশ্যাল লগইন শুরু করা যায়নি।');
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'সোশ্যাল লগইন শুরু করা যায়নি।',
      );
    }
  };

  const updateUser = async (newNameInput: string, newAvatar?: string): Promise<boolean> => {
    const newName = newNameInput.trim();
    if (!newName) {
      toast.error('অনুগ্রহ করে একটি সঠিক নাম লিখুন');
      return false;
    }

    if (!user) {
      toast.error('আপডেট করার জন্য সাইন ইন থাকা আবশ্যক');
      return false;
    }

    const result = await authClient.updateUser({
      name: newName,
      image: newAvatar || user.avatar,
    });

    if (result.error) {
      toast.error(result.error.message || 'প্রোফাইল আপডেট করা যায়নি');
      return false;
    }

    toast.success('আপনার প্রোফাইল তথ্য সফলভাবে আপডেট করা হয়েছে!');
    return true;
  };

  const logout = async () => {
    await authClient.signOut();
    await session.refetch();
    toast.success('সফলভাবে সাইন আউট করা হয়েছে');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signin, signup, socialLogin, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
