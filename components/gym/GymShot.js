import Image from 'next/image';
import { gymShot } from '../../data/stzGymBeta';
import { cn } from '../../lib/utils';

/** Tela real do app na moldura do celular. A base fica aberta: o recorte some na borda de quem a contém. */
export default function GymShot({ locale, name, alt, sizes, priority = false, className }) {
    return (
        <div className={cn('overflow-hidden rounded-t-[36px] border-x-[7px] border-t-[7px] border-[#1b2030] bg-[#0c1730] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/20', className)}>
            <Image src={gymShot(locale, `${name}.webp`)} alt={alt} width={720} height={1154} sizes={sizes} priority={priority} className="block h-auto w-full" />
        </div>
    );
}
