import { SearchIcon } from '@/components/ui/icon';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';

interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder = 'Buscar' }: SearchBarProps) {
  return (
    <Input className="h-12 rounded-xl border-border bg-card">
      <InputSlot className="pl-3.5">
        <InputIcon as={SearchIcon} className="text-muted-foreground" />
      </InputSlot>
      <InputField
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
    </Input>
  );
}
