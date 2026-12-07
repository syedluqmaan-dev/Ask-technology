/**
 * Netlify Scheduled Function: every 5 minutes, publishes (or unpublishes) the Articles and Customer stories
 * an editor scheduled in the CMS with "Schedule publish". It only asks the site to run Payload's job queue.
 * Needs CRON_SECRET in Netlify → Site configuration → Environment variables (same value the site reads).
 * Scheduled functions run on the published deploy only, not on deploy previews.
 */

export default async () => {
  const secret = process.env.CRON_SECRET;
  const base = process.env.URL;
  if (!secret || !base) {
    console.log("run-scheduled: CRON_SECRET or URL is not set, nothing to do.");
    return;
  }
  const res = await fetch(`${base}/api/payload-jobs/run?allQueues=true&limit=20`, {
    headers: { authorization: `Bearer ${secret}` },
  });
  console.log(`run-scheduled: ${res.status} ${await res.text().catch(() => "")}`.slice(0, 500));
};

export const config = { schedule: "*/5 * * * *" };
