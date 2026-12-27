# Implement enquiry measurement for vsaifoundry.com

Vincent owns setup and approval. Add browser measurement to the existing enquiry flow. Preserve its Supabase writes, CRM, notifications, orange-led branding and localised copy. Public enquiries go to hello@vsaifoundry.com. The Ads Manager admin account is for billing and receipts.

1. Trace the footer form through src/sections/Footer.tsx, src/lib/forms.ts and src/lib/supabase.ts. Verify which downstream notification sends accepted leads to hello@vsaifoundry.com. Keep the existing delivery path and avoid creating a second notification. A successful database insert alone does not verify mailbox delivery.
2. Configure the approved VAF Website Enquiries source in Vite as VITE_CHATGPT_ADS_PIXEL_ID=PWsPP1iZhVTfh9Mwg88nMr. Skip measurement when unset. Use the official snippet once. Disable automatic advanced matching on this source before enabling production tracking. Send only the minimum event data. Keep form fields, contact details and enquiry text out of advertising payloads and page URLs.
3. Use the site's consent controls. Set oaiq("consent", false) before initialisation. Enable on advertising opt-in and disable immediately on withdrawal. Keep submission and inbox delivery independent of tracking, including when scripts are blocked.
4. Fire lead_created (data type customer_action) only on a consented, server-accepted public enquiry. Scope this to the applicable form rather than every caller of the shared helper. Reuse an opaque per-submission identifier and prevent duplicates on double clicks, retries and refresh. Preserve campaign attribution where permitted. If covering Japan Bridge, use the genuine backend-success branch and skip its anti-spam success messages.
5. Verify with one labelled, consented QA enquiry and record three results independently: one Supabase lead, one email received at hello@vsaifoundry.com, and one lead_created in the source’s Event Stream. Check failure, duplicate, declined-consent and blocked-script paths. If mailbox access is unavailable, leave inbox receipt explicitly pending for Vincent. Record redacted evidence and stop at enquiry measurement.

Official implementation: https://developers.openai.com/ads/measurement-pixel  
Event schema: https://developers.openai.com/ads/supported-events
