import {
  ArrowUpDown,
  Blinds,
  Car,
  Clock,
  Lock,
  Microwave,
  Refrigerator,
  Shirt,
  Snowflake,
  Sofa,
  Sparkles,
  Tv,
  Utensils,
  VolumeX,
  WashingMachine,
  Wifi,
} from 'lucide-react';
import type { AmenityItem } from '../data/amenities';

interface AmenityIconProps {
  name: AmenityItem['icon'];
  className?: string;
}

export function AmenityIcon({ name, className = 'w-5 h-5' }: AmenityIconProps) {
  const props = { className, strokeWidth: 1.5 };

  switch (name) {
    case 'wifi':
      return <Wifi {...props} />;
    case 'car':
      return <Car {...props} />;
    case 'snowflake':
      return <Snowflake {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'utensils':
      return <Utensils {...props} />;
    case 'microwave':
      return <Microwave {...props} />;
    case 'refrigerator':
      return <Refrigerator {...props} />;
    case 'shirt':
      return <Shirt {...props} />;
    case 'washingMachine':
      return <WashingMachine {...props} />;
    case 'tv':
      return <Tv {...props} />;
    case 'sofa':
      return <Sofa {...props} />;
    case 'lock':
      return <Lock {...props} />;
    case 'volumeX':
      return <VolumeX {...props} />;
    case 'blinds':
      return <Blinds {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'arrowUpDown':
      return <ArrowUpDown {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}
