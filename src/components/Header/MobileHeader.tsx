import { Search, Sun, Moon, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface MobileHeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function MobileHeader({ theme, onToggleTheme, searchQuery, onSearchChange }: MobileHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-b border-border/50 z-50 lg:hidden">
      <div className="flex items-center gap-3 p-3">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-glow-sm">
          <Sparkles className="text-primary-foreground w-5 h-5" />
        </div>
        
        <div className="flex-1 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-10 bg-secondary/50 border-0 rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-background transition-all"
          />
        </div>

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onToggleTheme}
          className="shrink-0 hover:bg-accent/50"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </Button>
      </div>
    </header>
  );
}
