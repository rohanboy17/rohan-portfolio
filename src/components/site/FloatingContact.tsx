import { Phone } from "lucide-react";
import { profile } from "@/content/profile";
import BrandIcon from "@/components/ui/BrandIcon";

const pill =
  "group flex items-center gap-2 rounded-full p-3.5 transition hover:-translate-y-0.5";
/** Label slides out on hover for mouse users. */
const label =
  "hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-300 group-hover:max-w-56 group-focus-visible:max-w-56 md:inline";

/**
 * Floating "call" and "chat on WhatsApp" buttons, stacked bottom-right (call above WhatsApp).
 * Plain links, no JavaScript; the stack sits above the iOS home indicator.
 */
export default function FloatingContact() {
  if (!profile.whatsapp && !profile.phoneHref) return null;

  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {profile.phoneHref ? (
        <a
          href={profile.phoneHref}
          aria-label={`Call ${profile.firstName}: ${profile.phone}`}
          className={`${pill} clay solid-surface text-white`}
        >
          <Phone size={20} strokeWidth={2} className="m-0.5" aria-hidden />
          <span className={label}>Call {profile.phone}</span>
        </a>
      ) : null}
      {profile.whatsapp ? (
        <a
          href={profile.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label={`Chat with ${profile.firstName} on WhatsApp`}
          className={`${pill} relative bg-[#25D366] text-white shadow-[0_10px_24px_-12px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.3)]`}
        >
          <BrandIcon slug="whatsapp" size={26} />
          <span className={label}>Chat on WhatsApp</span>
        </a>
      ) : null}
    </div>
  );
}
