import { 
  Stethoscope, 
  ArrowRight, 
  ClipboardList, 
  Users, 
  ShieldCheck, 
  Frown, 
  Brain, 
  Target, 
  CheckCircle2, 
  MapPin, 
  Map as LucideMap, 
  Plus, 
  Minus, 
  Phone, 
  Mail as LucideMail, 
  Clock, 
  Share2,
  Menu as LucideMenu,
  X
} from 'lucide-react';

export const MedicalServices = ({ className }: { className?: string }) => <Stethoscope className={className} />;
export const ArrowForward = ({ className }: { className?: string }) => <ArrowRight className={className} />;
export const ClinicalNotes = ({ className }: { className?: string }) => <ClipboardList className={className} />;
export const Diversity3 = ({ className }: { className?: string }) => <Users className={className} />;
export const VerifiedUser = ({ className }: { className?: string }) => <ShieldCheck className={className} />;
export const SentimentDissatisfied = ({ className }: { className?: string }) => <Frown className={className} />;
export const Psychology = ({ className }: { className?: string }) => <Brain className={className} />;
export const TrackChanges = ({ className }: { className?: string }) => <Target className={className} />;
export const CheckCircle = ({ className }: { className?: string }) => <CheckCircle2 className={className} />;
export const LocationOn = ({ className }: { className?: string }) => <MapPin className={className} />;
export const Map = ({ className }: { className?: string }) => <LucideMap className={className} />;
export const Add = ({ className }: { className?: string }) => <Plus className={className} />;
export const Remove = ({ className }: { className?: string }) => <Minus className={className} />;
export const Call = ({ className }: { className?: string }) => <Phone className={className} />;
export const Mail = ({ className }: { className?: string }) => <LucideMail className={className} />;
export const Schedule = ({ className }: { className?: string }) => <Clock className={className} />;
export const Share = ({ className }: { className?: string }) => <Share2 className={className} />;
export const Menu = ({ className }: { className?: string }) => <LucideMenu className={className} />;
export const Close = ({ className }: { className?: string }) => <X className={className} />;
