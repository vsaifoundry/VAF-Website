import { useLang } from "@/lib/i18n";

const EMAIL = "hello@vsaifoundry.com";
const LABEL = {
  en: "Email us instead",
  ms: "Atau e-mel kami",
  zh: "也可以发送邮件给我们",
  ja: "メールでのお問い合わせ",
  fr: "Vous pouvez aussi nous écrire",
};

export function EnquiryEmailLink({ subject }: { subject: string }) {
  const { lang } = useLang();
  return (
    <p className="form-note">
      {LABEL[lang]}{" "}
      <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`}>{EMAIL}</a>
    </p>
  );
}
