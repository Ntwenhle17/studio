import { Recycle } from 'lucide-react';
import type { SVGProps } from 'react';

export function EcoSnapLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2" {...props}>
      <Recycle className="h-6 w-6 text-primary" />
      <span className="font-headline text-lg font-bold">EcoSnap</span>
    </div>
  );
}
