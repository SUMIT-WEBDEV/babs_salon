import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  ChatHeartIcon,
  DiamondIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/icons";

const features = [
  {
    Icon: DiamondIcon,
    title: "Premium Products",
    text: "Only trusted, professional-grade brands.",
  },
  {
    Icon: SparkleIcon,
    title: "Expert Stylists",
    text: "Trained on the latest global techniques.",
  },
  {
    Icon: ShieldIcon,
    title: "Hygiene & Safety",
    text: "Sanitised tools, spotless stations.",
  },
  {
    Icon: ChatHeartIcon,
    title: "Easy WhatsApp Booking",
    text: "Reserve your slot in seconds.",
  },
];

export default function FeatureStrip() {
  return (
    <section className="border-y border-line bg-charcoal-deep">
      <Container className="py-10">
        <Reveal>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {features.map(({ Icon, title, text }) => (
              <li
                key={title}
                className="flex items-start gap-4 lg:justify-center lg:px-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-cream">
                    {title}
                  </p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
