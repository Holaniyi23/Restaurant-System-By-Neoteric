import { MENU_IMAGES } from "@/data/siteImages";
import { SiteImage } from "@/components/customer/SiteImage";

interface MenuItemImageProps {
  itemId: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function MenuItemImage({ itemId, alt, className, imgClassName }: MenuItemImageProps) {
  return <SiteImage src={MENU_IMAGES[itemId]} alt={alt} fallback={`${alt}`} className={className} imgClassName={imgClassName} />;
}