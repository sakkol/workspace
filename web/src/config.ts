// The ONLY file to edit to change the quick links and the extra clocks on the workspace page.

export interface QuickLink { name: string; url: string; icon?: string }

export const QUICK_LINKS: QuickLink[] = [
  { name: "Website", url: "https://sakkol.github.io/", icon: "🙋‍♂️" },
  { name: "Github", url: "https://github.com/sakkol/", icon: "🎯" },
  { name: "iEEG Suite", url: "https://ieegsuite.github.io/", icon: "📍" },
  { name: "Box", url: "https://duke.app.box.com/folder/0", icon: "📦" },
  { name: "Citrix", url: "https://citrix.duke.edu/Citrix/FASWeb/", icon: "🩺" },
  { name: "Google Maps", url: "https://maps.google.com/", icon: "🗺️" },
  { name: "Translate", url: "https://translate.google.com/", icon: "🗣️" },
  { name: "GoToMyPC", url: "https://www.gotomypc.com/en_US/members/myComputers.tmpl", icon: "🌐" }
];

export interface ExtraClock { label: string; timeZone: string }

// Extra clocks shown under the main clock, using IANA time zone names:

export const EXTRA_CLOCKS: ExtraClock[] = [
	{ label: "Istanbul", timeZone: "Europe/Istanbul" },
	{ label: "New York", timeZone: "America/New_York" },
	{ label: "Chicago", timeZone: "America/Chicago" }
];
