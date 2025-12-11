import React from 'react';
import { 
  Utensils, Car, Home, Wrench, Zap, ShoppingBasket, 
  UserCog, Smile, Film, Shirt, Plane, Sparkles, 
  Gift, Heart, Activity, Shield, Baby, MoreHorizontal, 
  CreditCard, FileQuestion, Percent, FileText, Droplets, 
  Smartphone, Wifi, BookOpen, GraduationCap, Scale, 
  ArrowRightLeft, Briefcase, Trophy, RefreshCw, Wallet, 
  Tag, LucideIcon, Package, Coffee, Music, Dumbbell,
  Stethoscope
} from 'lucide-react';

export interface CategoryStyle {
  icon: LucideIcon;
  colorClass: string;
  bgClass: string;
}

const DEFAULT_STYLE: CategoryStyle = {
  icon: Tag,
  colorClass: 'text-slate-600',
  bgClass: 'bg-slate-100',
};

// Map specific categories to icons and colors
export const getCategoryStyle = (categoryName: string): CategoryStyle => {
  const normalized = categoryName.toLowerCase().trim();

  // Helper to match partial strings
  const matches = (key: string) => normalized.includes(key);

  // Income
  if (matches('salary')) return { icon: Briefcase, colorClass: 'text-emerald-600', bgClass: 'bg-emerald-100' };
  if (matches('award')) return { icon: Trophy, colorClass: 'text-amber-600', bgClass: 'bg-amber-100' };
  if (matches('other income')) return { icon: Wallet, colorClass: 'text-emerald-600', bgClass: 'bg-emerald-50' };
  if (matches('update balance')) return { icon: RefreshCw, colorClass: 'text-blue-600', bgClass: 'bg-blue-100' };
  
  // Transfers / Adjustments
  if (matches('adjust balance')) return { icon: Scale, colorClass: 'text-slate-600', bgClass: 'bg-slate-100' };
  if (matches('transfer money')) return { icon: ArrowRightLeft, colorClass: 'text-indigo-600', bgClass: 'bg-indigo-100' };
  if (matches('missing')) return { icon: FileQuestion, colorClass: 'text-amber-600', bgClass: 'bg-amber-100' };

  // Expenses - Food & Drink
  if (matches('food') || matches('drink') || matches('restaurant')) return { icon: Utensils, colorClass: 'text-orange-600', bgClass: 'bg-orange-100' };
  if (matches('groceries')) return { icon: ShoppingBasket, colorClass: 'text-lime-600', bgClass: 'bg-lime-100' };
  if (matches('coffee')) return { icon: Coffee, colorClass: 'text-orange-700', bgClass: 'bg-orange-50' };

  // Expenses - Home & Utilities
  if (matches('rent') || matches('house')) return { icon: Home, colorClass: 'text-indigo-600', bgClass: 'bg-indigo-100' };
  if (matches('maintenance') || matches('fix')) return { icon: Wrench, colorClass: 'text-slate-600', bgClass: 'bg-slate-200' };
  if (matches('utilities') || matches('electricity')) return { icon: Zap, colorClass: 'text-yellow-600', bgClass: 'bg-yellow-100' };
  if (matches('water')) return { icon: Droplets, colorClass: 'text-cyan-600', bgClass: 'bg-cyan-100' };
  if (matches('internet')) return { icon: Wifi, colorClass: 'text-sky-600', bgClass: 'bg-sky-100' };
  if (matches('phone')) return { icon: Smartphone, colorClass: 'text-violet-600', bgClass: 'bg-violet-100' };
  if (matches('service')) return { icon: UserCog, colorClass: 'text-slate-600', bgClass: 'bg-slate-100' };

  // Expenses - Transport
  if (matches('transport') || matches('taxi') || matches('grab') || matches('fuel')) return { icon: Car, colorClass: 'text-blue-600', bgClass: 'bg-blue-100' };
  if (matches('travel')) return { icon: Plane, colorClass: 'text-sky-500', bgClass: 'bg-sky-100' };

  // Expenses - Lifestyle & Entertainment
  if (matches('entertainment') || matches('movie')) return { icon: Film, colorClass: 'text-purple-600', bgClass: 'bg-purple-100' };
  if (matches('enjoyment') || matches('party')) return { icon: Music, colorClass: 'text-pink-600', bgClass: 'bg-pink-100' };
  if (matches('fashion') || matches('clothes')) return { icon: Shirt, colorClass: 'text-rose-600', bgClass: 'bg-rose-100' };
  if (matches('beauty')) return { icon: Sparkles, colorClass: 'text-fuchsia-600', bgClass: 'bg-fuchsia-100' };
  if (matches('sport') || matches('gym')) return { icon: Dumbbell, colorClass: 'text-emerald-600', bgClass: 'bg-emerald-100' };
  if (matches('basics')) return { icon: Package, colorClass: 'text-slate-600', bgClass: 'bg-slate-100' };

  // Expenses - Health & Family
  if (matches('health') || matches('doctor') || matches('pharmacy')) return { icon: Stethoscope, colorClass: 'text-red-600', bgClass: 'bg-red-100' };
  if (matches('kids') || matches('baby')) return { icon: Baby, colorClass: 'text-pink-500', bgClass: 'bg-pink-50' };
  
  // Expenses - Giving
  if (matches('gift') || matches('donation') || matches('give')) return { icon: Gift, colorClass: 'text-red-500', bgClass: 'bg-red-50' };

  // Expenses - Education
  if (matches('education') || matches('book')) return { icon: BookOpen, colorClass: 'text-blue-700', bgClass: 'bg-blue-50' };
  if (matches('tuition')) return { icon: GraduationCap, colorClass: 'text-indigo-700', bgClass: 'bg-indigo-50' };

  // Expenses - Financial
  if (matches('insurance')) return { icon: Shield, colorClass: 'text-teal-600', bgClass: 'bg-teal-100' };
  if (matches('interest')) return { icon: Percent, colorClass: 'text-orange-600', bgClass: 'bg-orange-100' };
  if (matches('fee') || matches('charge')) return { icon: CreditCard, colorClass: 'text-slate-600', bgClass: 'bg-slate-200' };
  if (matches('invoice') || matches('bill')) return { icon: FileText, colorClass: 'text-slate-600', bgClass: 'bg-slate-100' };
  
  // General
  if (matches('other')) return { icon: MoreHorizontal, colorClass: 'text-slate-500', bgClass: 'bg-slate-100' };

  // Default fallback
  return DEFAULT_STYLE;
};