/**
 * Company email check for the website forms (demo booking, enquiry, brochure).
 * Personal and throwaway mailboxes (Gmail, Yahoo, Outlook, Mailinator…) are refused, so every lead comes with
 * an email on the visitor's own company domain. Shared by the browser forms and the server route.
 */

/** Free mail brands, refused under any country ending (yahoo.co.in, hotmail.co.uk, gmx.de…). */
const FREE_NAMES = new Set([
  "gmail", "googlemail", "yahoo", "ymail", "rocketmail", "hotmail", "outlook", "live", "msn", "windowslive",
  "aol", "icloud", "protonmail", "tutanota", "tutamail", "zohomail", "yandex", "gmx", "rediffmail",
  "fastmail", "hushmail", "lycos", "mailfence", "posteo", "foxmail", "aliyun", "naver", "hanmail", "libero",
  "btinternet", "virginmedia", "sbcglobal", "bellsouth", "earthlink", "netzero", "optonline", "sympatico", "bigpond",
  "optusnet", "seznam", "interia", "t-online", "rambler", "yopmail", "mailinator", "guerrillamail", "sharklasers",
  "10minutemail", "tempmail", "temp-mail", "tempmailo", "throwawaymail", "trashmail", "dispostable", "maildrop",
  "getnada", "mohmal", "emailondeck", "mintemail", "fakeinbox", "mailnesia", "spamgourmet", "tempinbox", "emailfake",
  "burnermail", "anonaddy", "simplelogin", "mailcatch", "spambox", "indiatimes", "airtelmail", "sancharnet", "vsnl",
]);

/** Free mail domains whose name is also an ordinary word or company name, so they are matched in full. */
const FREE_DOMAINS = new Set([
  "me.com", "mac.com", "pm.me", "proton.me", "mail.ru", "inbox.ru", "list.ru", "bk.ru", "ya.ru", "hey.com", "duck.com",
  "mail.com", "email.com", "inbox.com", "usa.com", "post.com", "consultant.com", "engineer.com", "myself.com",
  "zoho.com", "zoho.in", "aim.com", "att.net", "verizon.net", "comcast.net", "cox.net", "charter.net", "juno.com",
  "126.com", "163.com", "qq.com", "yeah.net", "sina.com", "sina.cn", "sohu.com", "rediff.com", "india.com",
  "tuta.io", "keemail.me", "mailbox.org", "airmail.cc", "grr.la", "skiff.com", "runbox.com", "disroot.org",
  "web.de", "freenet.de", "free.fr", "orange.fr", "wanadoo.fr", "sfr.fr", "laposte.net", "sky.com", "o2.pl", "wp.pl",
  "onet.pl", "terra.com.br", "uol.com.br", "bol.com.br", "ig.com.br", "shaw.ca", "rogers.com", "telenet.be",
  "ziggo.nl", "home.nl", "planet.nl", "chello.nl", "kpnmail.nl", "bluewin.ch", "ukr.net", "daum.net", "sify.com",
  "bsnl.in", "eclipso.de", "33mail.com", "mytemp.email", "nada.email",
]);

/** Second-level endings such as co.in, com.bd, org.uk: the company name sits one label further left. */
const SLD = new Set(["co", "com", "net", "org", "ac", "gov", "edu", "ltd", "plc", "or", "ne", "go", "gen", "biz", "info"]);

/** The email's domain, lower case, or "" when the address is not valid. */
export function emailDomain(email: string): string {
  const m = /^[^\s@]{1,64}@([a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,})$/i.exec(email.trim());
  return m ? m[1].toLowerCase() : "";
}

/** True when the domain belongs to a personal or throwaway mail service. */
export function isFreeMailDomain(domain: string): boolean {
  const d = domain.toLowerCase();
  if (FREE_DOMAINS.has(d)) return true;
  const parts = d.split(".");
  // Name label: the one before the ending (gmail.com → gmail; yahoo.co.in → yahoo).
  const end = parts.length >= 3 && SLD.has(parts[parts.length - 2]) && parts[parts.length - 1].length === 2 ? 2 : 1;
  const name = parts[parts.length - 1 - end];
  return !!name && FREE_NAMES.has(name);
}

/** Message shown when the email is not on a company domain. */
export const WORK_EMAIL_MSG = "Please use your company email (for example name@yourcompany.com). Gmail, Yahoo, Outlook and other personal emails are not accepted.";

/** Browser and server check: a valid address on a company domain. Returns an error message, or "" when it is fine. */
export function workEmailError(email: string): string {
  const domain = emailDomain(email);
  if (!domain) return "Enter a valid company email, for example name@yourcompany.com.";
  if (isFreeMailDomain(domain)) return WORK_EMAIL_MSG;
  return "";
}
