import Link from "next/link";
import LogoTxt from "@/components/atoms/logo-txt";
import ContactForm from "@/components/molecules/ContactForm";
import Footer from "@/components/organisms/Footer";
import {
  FaArrowLeft,
  FaArrowUpRightFromSquare,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa6";

/**
 * Placeholder URLs for the social channels.
 * Replace "3" with the real URL when ready:
 *  - WhatsApp:  "https://wa.me/573008569353"
 *  - Instagram: "https://instagram.com/..."
 *  - Facebook:  "https://facebook.com/..."
 */
const SOCIAL_URL_PLACEHOLDER = "3";

const socialLinks = [
  {
    label: "WhatsApp",
    handle: "+55 11 98011-1193",
    description: "Escríbenos directamente por WhatsApp",
    href: SOCIAL_URL_PLACEHOLDER,
    icon: FaWhatsapp,
  },
  {
    label: "Instagram",
    handle: "@almacreatiastudio",
    description: "Mira nuestro trabajo más reciente",
    href: SOCIAL_URL_PLACEHOLDER,
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    handle: "Alma Creatia",
    description: "Sigue nuestras novedades",
    href: SOCIAL_URL_PLACEHOLDER,
    icon: FaFacebookF,
  },
];

export const metadata = {
  title: "Contacto | Alma Creatia",
  description:
    "Contacta con Alma Creatia. Escríbenos por WhatsApp, Instagram, Facebook o a través de nuestro formulario.",
};

const ContactoPage = () => {
  return (
    <div className="relative w-full overflow-x-hidden text-white">
      {/* Fixed background image */}
      <div aria-hidden="true" className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/backgrounds/hermes-feet-hd-1920x1080.jpeg')",
          }}
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header: logo + title */}
        <section className="flex w-full flex-col px-4 pt-8 pb-6">
          <div className="flex justify-center">
            <LogoTxt />
          </div>
          <div className="mt-10 flex w-full flex-1 items-center justify-start">
            <div className="flex flex-col">
              <Link
                href="/"
                className="mb-3 flex items-center gap-2 text-white/80 transition-colors duration-300 hover:text-white"
              >
                <FaArrowLeft /> volver al menú principal
              </Link>
              <h2 className="text-6xl md:text-7xl">CONTACTO</h2>
            </div>
          </div>
        </section>

        {/* Main content: form + social links */}
        <section className="flex-1 w-full pb-10">
          <div className="mx-auto grid w-3/4 max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Contact form */}
            <ContactForm />

            {/* Social channels */}
            <div className="relative flex flex-col gap-5 rounded-2xl border border-white/15 bg-white/[0.07] p-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_30px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-8">
              <div>
                <h2 className="text-3xl font-bold">Síguenos y conversemos</h2>
                <p className="mt-1 text-white/70">
                  También puedes encontrarnos en nuestras redes.
                </p>
              </div>

              <ul className="flex flex-col gap-3">
                {socialLinks.map(({ label, handle, description, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 no-underline transition duration-300 hover:bg-white/20"
                    >
                      <span
                        aria-hidden="true"
                        className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-2xl"
                      >
                        <Icon />
                      </span>
                      <span className="flex flex-1 flex-col">
                        <span className="text-lg font-semibold">{label}</span>
                        <span className="text-sm text-white/70">{handle}</span>
                        <span className="text-sm text-white/50">{description}</span>
                      </span>
                      <FaArrowUpRightFromSquare
                        aria-hidden="true"
                        className="text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-auto text-sm text-white/60">
                Respondemos normalmente en menos de 24 horas hábiles.
              </p>
            </div>
          </div>
        </section>

        <Footer className="mt-auto" />
      </div>
    </div>
  );
};

export default ContactoPage;
