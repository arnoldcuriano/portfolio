import GlareHover from "./GlareHover.jsx";

export default function CertificatePreview() {
  return (
    <GlareHover
      className="certificate-preview"
      width="100%"
      borderColor="transparent"
      borderRadius="2px"
      glareOpacity={0.12}
      rimGlint={false}
      mode="hover"
      intro={false}
    >
      <img
        src="/certificates/mongodb-developers-course.png"
        alt="MongoDB - The Complete MongoDB Developers Course certificate awarded to Arnold Curiano"
        width="1225"
        height="919"
        loading="lazy"
      />
    </GlareHover>
  );
}
