import React from 'react';
import { icons } from 'lucide-react';

export interface LucideIconProps extends React.SVGProps<SVGSVGElement> {
    name: string;
}

const LucideIconStr : React.FC<LucideIconProps> = ({ name, ...props }) => {
  // Mengubah string menjadi format PascalCase (contoh: "car" -> "Car")
  const iconName = name.charAt(0).toUpperCase() + name.slice(1);
  
  // Mencari komponen berdasarkan nama string
  const IconComponent = icons[iconName as keyof typeof icons];

  // Fallback jika string ikon tidak ditemukan
if (!IconComponent) return <icons.Circle {...props} />;

  // Render komponen ikon
  return <IconComponent {...props} />;
};

export default LucideIconStr;
