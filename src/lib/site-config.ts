const DEFAULT_SITE_URL = "https://satyamhq-portfolio.vercel.app";

function normalizeSiteUrl(rawUrl: string): string {
  const normalized = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;

  try {
    const parsed = new URL(normalized);
    parsed.pathname = "/";
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString().replace(/\/$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? DEFAULT_SITE_URL,
);

export const siteHost = new URL(`${siteUrl}/`).host;

export const personName = "Satyam Kumar";
export const githubUsername = "satyamhq";
export const emailAddress = "satyam31sk@gmail.com";
export const emailUrl = `mailto:${emailAddress}`;
export const githubUrl = "https://github.com/satyamhq";
export const linkedinUrl = "https://www.linkedin.com/in/satyamhq/";
export const hackerzoneUrl = "https://hackerzone.in";
export const riseUrl = "https://joinrise.in";
export const superrankUrl = "https://superrank.tech";
export const profileImagePath = "/satyam-kumar.jpg";
export const ogImageUrl = `${siteUrl}/opengraph-image`;
