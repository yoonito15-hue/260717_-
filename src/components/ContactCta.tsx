import { siteConfig } from "@/lib/site";

export default function ContactCta() {
  return (
    <section id="contact" className="relative bg-brand-dark">
      <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary via-primary-soft to-sage" />
      <div className="mx-auto max-w-[1200px] px-6 py-24 text-center md:py-36">
        <p className="text-micro-cap mb-5 uppercase tracking-[3px] text-primary-subdued">
          CONTACT
        </p>
        <h2 className="text-display-lg mx-auto max-w-xl text-on-primary">
          비즈니스의 방향을 고민하는 사람도, 감정적으로 삶을 정리하고
          싶은 사람도 비타라움에서 자신만의 답을 찾아갈 수 있습니다.
        </h2>
        <p className="text-body-lg mt-9 text-on-primary/70">
          이메일 문의{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-primary-subdued hover:underline"
          >
            {siteConfig.email}
          </a>
        </p>
      </div>
    </section>
  );
}
