// Everything personal about the site lives here.
// Anything in [square brackets] is a placeholder: run `npm run todo` to list them.
export const site = {
  url: 'https://contacttanakit-beep.github.io', // needed for social previews
  name: 'Tanakit',
  fullName: 'Tanakit Inkaew',
  intro: 'I study information technology at KMUTT, and I co-founded Certrace, an AI platform that helps Thai exporters report their carbon data.',
  aside: 'I’m also a web developer intern at Tripforge.',
  // The coloured band on the home page.
  hobby: {
    title: 'I keep entering case competitions',
    text: 'Five since August 2025, and I led the team in four of them. Three ended with a place in the top 20. I like taking a messy business problem and finding the simple idea inside it.',
  },
  // The song on the home page. `id` is the end of its YouTube address (after "v=").
  // Plays `seconds` of it from the `start` second (here the hook), then fades out. `volume` is the first setting, 0 to 100.
  music: { id: 'z7f3SF4lGmI', title: 'Fragile', artist: 'Laufey', start: 74, seconds: 31, volume: 40 },
  // Remove any line you do not need. Logos exist for Email, LinkedIn and GitHub.
  links: [
    { label: 'Email', href: 'mailto:contacttanakit@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tanakit-inkaew-838a10354' },
    { label: 'GitHub', href: 'https://github.com/contacttanakit-beep' },
  ],
};
