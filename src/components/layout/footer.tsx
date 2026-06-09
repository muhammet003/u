import { useTranslations } from "next-intl";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { FacebookIcon, InstagramIcon, XIcon, LinkedInIcon } from "./social-icons";

const quickLinks = [
  { href: "/properties", key: "properties" },
  { href: "/land", key: "land" },
  { href: "/about", key: "about" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

const serviceKeys = ["sales", "land", "investment", "management"] as const;

export function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tServices = useTranslations("Services.items");
  const tContact = useTranslations("Contact.info");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-color bg-navy text-white/80">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-gold">
              <Building2 className="h-6 w-6" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-bold tracking-tight text-white">Anadolu</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Gayrimenkul
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            {t("description")}
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[FacebookIcon, InstagramIcon, XIcon, LinkedInIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold"
                aria-label={t("rights")}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            {t("quickLinks")}
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/65 transition-colors hover:text-gold">
                  {tNav(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            {t("ourServices")}
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceKeys.map((key) => (
              <li key={key} className="text-white/65">
                {tServices(`${key}.title`)}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            {t("contactInfo")}
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-white/65">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{tContact("address")}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <span dir="ltr">+90 500 123 45 67</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <span dir="ltr">info@anadolugayrimenkul.com</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} Anadolu Gayrimenkul. {t("rights")}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="transition-colors hover:text-gold">
              {t("privacyPolicy")}
            </Link>
            <Link href="/contact" className="transition-colors hover:text-gold">
              {t("termsOfService")}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
