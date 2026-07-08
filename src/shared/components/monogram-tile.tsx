import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';
import { monogramColor, monogramInitials } from '@/shared/lib/monogram';

type TileSize = 'md' | 'lg';

interface MonogramTileProps {
  name: string;
  size?: TileSize;
}

const DIMENSIONS: Record<TileSize, { box: number; radius: number; font: number }> = {
  md: { box: 46, radius: 14, font: 16 },
  lg: { box: 56, radius: 16, font: 19 },
};

// The signature element: a colored "placa" carrying a school's initials. Color
// and initials are derived from the name, so each school keeps a stable face
// across the list and its detail header.
export function MonogramTile({ name, size = 'md' }: MonogramTileProps) {
  const { box, radius, font } = DIMENSIONS[size];
  const color = monogramColor(name);

  return (
    <Box
      className="items-center justify-center"
      style={{ width: box, height: box, borderRadius: radius, backgroundColor: color }}
    >
      <Text className="font-bold" style={{ color: '#FFFFFF', fontSize: font, letterSpacing: 0.5 }}>
        {monogramInitials(name)}
      </Text>
    </Box>
  );
}
