import {
  Heart, Home, Leaf, Sun, Briefcase, Sprout, School, ClipboardList, Stethoscope, ShieldCheck,
  Users, Brain, HandHeart, Sparkles,
} from 'lucide-react';

// The admin chooses an icon *name* for each service; this maps it to a component.
export const SERVICE_ICONS = {
  heart: Heart,
  home: Home,
  leaf: Leaf,
  sun: Sun,
  briefcase: Briefcase,
  sprout: Sprout,
  school: School,
  clipboard: ClipboardList,
  stethoscope: Stethoscope,
  shield: ShieldCheck,
  users: Users,
  brain: Brain,
  hands: HandHeart,
  sparkles: Sparkles,
};

export const iconFor = (name) => SERVICE_ICONS[name] || Heart;
