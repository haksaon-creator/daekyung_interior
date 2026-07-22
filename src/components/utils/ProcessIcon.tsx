import {
  MessageSquare,
  Users,
  PenTool,
  Hammer,
  Construction,
  Sparkles,
  Info
} from 'lucide-react';

export const ProcessIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'MessageSquare': return <MessageSquare className="w-5 h-5 shrink-0" />;
    case 'Users': return <Users className="w-5 h-5 shrink-0" />;
    case 'PenTool': return <PenTool className="w-5 h-5 shrink-0" />;
    case 'Hammer': return <Hammer className="w-5 h-5 shrink-0" />;
    case 'Construction': return <Construction className="w-5 h-5 shrink-0" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5 shrink-0" />;
    default: return <Info className="w-5 h-5 shrink-0" />;
  }
};
