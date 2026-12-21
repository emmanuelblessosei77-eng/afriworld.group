import Image from "next/image";

type BrandMarkProps = {
  inverse?: boolean;
};

export function BrandMark({ inverse = false }: BrandMarkProps) {
  return (
    <span className={`brand-lockup${inverse ? " brand-lockup-inverse" : ""}`}>
      <Image
        className="brand-banner"
        src="/images/gatag-brand-banner.jpg"
        alt="Global AfriWorld Trade Advisory Group — Connecting the World Through Trade and Investment"
        width={640}
        height={200}
      />
      <span className="brand-affiliation">
        <small>Powered by</small>
        <span className="brand-affiliate-frame">
          <Image
            className="brand-affiliate-logo"
            src="/images/gatac-affiliate.png"
            alt="GATAC — Global Africa Trade Advisory Chamber"
            width={200}
            height={186}
          />
        </span>
      </span>
    </span>
  );
}
