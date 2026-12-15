// ONE SWITCH for the Client Intake Line (645) 231-3957 ext. 101 (formerly "Customer Service Line").
// Back ON 2026-12-15 at Chris's instruction: the RingCentral line is fixed, and he asked for the
// prisonerlegalaid.com intake number to go on .blog too. (Off 2026-11-27 to 2026-12-15.)
// Hours copy (Chris, 2026-12-15 18:49 ET): "available 24 hours a day, 7 days a week". Do not name who answers.
// To hide the line: set customerServiceLine to false, and remove its line from src/llms.txt under
// "## Contact" (llms.txt is copied as is and cannot read this switch).
// Every other place (top strip, mobile call bar, homepage contact block, article call to action,
// article form, pricing, topic hubs, footer and structured data) follows this switch.
// TEXTING: no "Text us" line on .blog. Texting language lives on prisonerlegalaid.com only.
module.exports = {
  customerServiceLine: true,
  intakeHours: "Available 24 hours a day, 7 days a week.",
};
