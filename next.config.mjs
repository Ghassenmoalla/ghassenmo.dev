import { withContentlayer } from "next-contentlayer2";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  redirects: async () => {
    return [
      {
        source: "/resume",
        destination: "/_static/Ghassen_Moalla_Resume.pdf",
        permanent: false,
      },
    ];
  },
};

export default withContentlayer(nextConfig);
