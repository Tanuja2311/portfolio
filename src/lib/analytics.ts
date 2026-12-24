// Custom Google Analytics events. Safe to call anywhere: does nothing if GA isn't loaded.
//
// Events sent by the site:
//   skip_to_work        "Skip to work" link on the homepage
//   case_study_open     a work card is clicked            { project }
//   side_quest_open     a side quest card is clicked      { series }
//   do_not_open         the "Do not open" case file is opened { project }
//   book_call           "Book a call" / "say hey" clicked  { location }
//   resume_download     resume link clicked               { location }
//   petition_sign       signed the faucet petition (Off the clock) { petition }
//   dm_open / dm_send   opened / sent the "drop a message" panel  { page }
//   vault_request       visitor asked for a personal link   { project }
//   prototype_start / prototype_step / prototype_restart   R&R guided tour   { step }
//   menu_open           opened the phone menu   { where }
//   vault_cta_click     clicked a "See the real screens" card   { place: top | end }
//   vault_unlock        full case study unlocked with the password { project, method }

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Params) => void;
  }
}

export function track(name: string, params?: Params) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, params);
}
