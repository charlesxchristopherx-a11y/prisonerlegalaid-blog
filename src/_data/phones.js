// ONE SWITCH for the Client Intake Line (645) 231-3957 ext. 101 (formerly "Customer Service Line").
// Back ON 2026-12-15 at Chris's instruction: the RingCentral line is fixed, and he asked for the
// prisonerlegalaid.com intake number to go on .blog too. (Off 2026-11-27 to 2026-12-15.)
// A team member answers Mon to Fri, 4 to 8 PM ET; other times the call attendant takes the call.
// To hide the line: set customerServiceLine to false, and remove its line from src/llms.txt under
// "## Contact" (llms.txt is copied as is and cannot read this switch).
// Every other place (top strip, mobile call bar, homepage contact block, article call to action,
// article form, pricing, topic hubs, footer and structured data) follows this switch.
// TEXTING: no "Text us" line on .blog. Texting language lives on prisonerlegalaid.com only.
module.exports = {
  customerServiceLine: true,
  intakeHours: "A team member answers Monday to Friday, 4 to 8 PM ET. Any other time, our call attendant takes your details so the team can call you back.",
};
