// Demo content: every name, number and quote here is hypothetical.
// Swap these for Supabase queries when the backend is wired up. To use a real photo, set `image` (posts)
// or `src` (gallery items) to a file in /public and it replaces the illustration.

export type Scene = "mic" | "circle" | "shield" | "tree" | "panel" | "march" | "workshop";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  role: string;
  date: string;
  tag: string;
  readMins: number;
  scene: Scene;
  image?: string;
  caption: string;
  // Lines starting with "## " are subheads and "> " are pull quotes.
  body: string[];
};

export type GalleryItem = { caption: string; scene: Scene; tone?: string; flip?: boolean; src?: string };

export type EventItem = {
  slug: string;
  title: string;
  kind: string;
  date: string;
  time: string;
  place: string;
  blurb: string;
  status: "upcoming" | "past";
  scene: Scene;
  capacity: number;
  registered: number;
  about: string[];
  schedule: { time: string; item: string }[];
  speakers: { name: string; role: string }[];
  know: { q: string; a: string }[];
  recap?: string[];
  stats?: { n: string; label: string }[];
  highlights?: string[];
  quotes?: { text: string; who: string }[];
  gallery?: GalleryItem[];
};


export const posts: Post[] = [
  {
    slug: "why-heforshe-matters-on-campus",
    title: "Why HeForShe Matters on a Campus Like Ours",
    excerpt: "Gender equality isn't a women's issue. It's a human one, and campuses are where habits are formed.",
    author: "Team Kamakshi",
    role: "Editorial",
    date: "2026-09-12",
    tag: "Voices",
    readMins: 4,
    scene: "mic",
    caption: "Illustration: an open mic, where the quietest voice gets the loudest speaker.",
    body: [
      "Campuses are where we first practise independence, leadership and disagreement. They are also where many of us first notice who gets listened to in the room, and who doesn't.",
      "HeForShe started as a UN Women solidarity movement, asking men and boys to stand beside women and girls as equal partners. Kamakshi brings that conversation to KIIT: practical, local, and open to everyone.",
      "## It starts small",
      "Allyship isn't a title. It's the small, repeated choice to interrupt a bad joke, share the mic, and make space at the table.",
      "> Equality is not a favour. It is the soil everything else grows in.",
      "## What we ask of you",
      "Come to one event. Bring one friend. Make one pledge, and keep it for a month. That's the whole programme, and it works better than any poster.",
    ],
  },
  {
    slug: "roots-and-branches-our-first-year",
    title: "Roots and Branches: Looking Back at Our First Year",
    excerpt: "From a handful of volunteers to workshops, awareness drives and a community that keeps growing.",
    author: "Core Committee",
    role: "Leadership",
    date: "2026-08-02",
    tag: "Society",
    readMins: 5,
    scene: "tree",
    caption: "Illustration: the Kamakshi tree, our logo grown up.",
    body: [
      "Our logo is a tree with a woman at its centre: rooted, reaching, and growing. It has turned out to be a fair summary of the year.",
      "## Where we began",
      "We began with small conversation circles in a seminar room, eleven students and one tray of samosas. Nobody was sure anyone would come back. They did, with friends.",
      "## What grew",
      "Circles became awareness campaigns, safety workshops and collaborations with other societies. By the end of the year we had run more than twenty-five events and reached over five hundred students.",
      "> The next chapter is about depth: mentorship, resources, and a space where every voice is heard.",
    ],
  },
  {
    slug: "know-your-rights-a-student-primer",
    title: "Know Your Rights: A Student Primer",
    excerpt: "A plain-language guide to the policies, committees and helplines available to students.",
    author: "Legal & Policy Cell",
    role: "Guides",
    date: "2026-07-15",
    tag: "Guide",
    readMins: 6,
    scene: "shield",
    caption: "Illustration: a shield with a plus, because protection works best when it's shared.",
    body: [
      "Knowing where to go is half the battle. This primer lists the internal committees, helplines and processes that exist to support you.",
      "## Who to talk to",
      "Start with someone you trust: a friend, a senior, a faculty member. You don't need to be certain it is 'serious enough'. Reach out, and we'll help you find the right door.",
      "## Keep a record",
      "Write down what happened, when, and who was there. Keep screenshots. A record is a gift to your future self, whatever you decide to do.",
      "> Placeholder: replace with the verified list of campus contacts before publishing.",
    ],
  },
  {
    slug: "what-orange-the-campus-taught-us",
    title: "What 'Orange the Campus' Taught Us About Showing Up",
    excerpt: "A walk, two hundred placards and the conversations that happened after the cameras left.",
    author: "Events Team",
    role: "Events",
    date: "2026-06-03",
    tag: "Voices",
    readMins: 5,
    scene: "march",
    caption: "Illustration: the walk, placards up.",
    body: [
      "Last November, two hundred of us walked a slow loop around the central plaza holding hand-painted placards. It took twenty minutes. It took three weeks to plan.",
      "## The part nobody photographs",
      "The best moments were afterwards: a group of first-years asking how to start a circle in their hostel, a professor sharing why she almost left her field.",
      "> A march is a doorway. What matters is who walks through it.",
      "This year we're doing it again, with a quieter second half: tables, tea, and people whose only job is to listen.",
    ],
  },
  {
    slug: "mentorship-notes-from-our-seniors",
    title: "Mentorship Notes from Our Seniors",
    excerpt: "Five things final-years wish someone had told them in first year, collected over chai.",
    author: "Content Team",
    role: "Content",
    date: "2026-05-18",
    tag: "Guide",
    readMins: 4,
    scene: "workshop",
    caption: "Illustration: practice makes confidence.",
    body: [
      "We asked a dozen final-years one question: what do you wish someone had told you on day one? These are the answers that came up again and again.",
      "## 1. Ask early, ask often",
      "Nobody is judging your question as harshly as you are. The seniors who thrived were the ones who asked the 'obvious' thing first.",
      "## 2. Find your people",
      "One good friend in your branch and one outside it. The second one is the one who changes how you think.",
      "> The best mentors don't give you answers. They give you better questions.",
    ],
  },
];

export const events: EventItem[] = [
  {
    slug: "samvaad-open-mic",
    title: "Samvaad: Open Mic on Equality",
    kind: "Talk",
    date: "2026-11-08",
    time: "5:30 PM – 8:30 PM",
    place: "KIIT Campus Auditorium",
    blurb: "An evening of stories, poetry and honest conversation. Everyone is welcome to speak or simply listen.",
    status: "upcoming",
    scene: "mic",
    capacity: 300,
    registered: 212,
    about: [
      "Samvaad means 'dialogue'. It is a three-hour open mic with one rule: nobody interrupts. Students, faculty and alumni take the stage for five minutes each to share a story, a poem, a grievance or a hope.",
      "We'll open with a short set from invited speakers to set the tone, then hand the mic to the room. Slots can be booked when you register, or you can just walk up on the night.",
    ],
    schedule: [
      { time: "5:30 PM", item: "Doors open, chai & name tags" },
      { time: "6:00 PM", item: "Welcome and ground rules" },
      { time: "6:15 PM", item: "Invited speakers (3 × 10 min)" },
      { time: "7:00 PM", item: "Open mic, round one" },
      { time: "7:45 PM", item: "Break and pledge wall" },
      { time: "8:00 PM", item: "Open mic, round two & closing circle" },
    ],
    speakers: [
      { name: "Dr. Meera Nair", role: "Professor, Humanities" },
      { name: "Arjun Sethi", role: "Alumnus, Class of 2022" },
      { name: "Priya Das", role: "Student Counsellor" },
    ],
    know: [
      { q: "Do I have to perform?", a: "Not at all. Listening is a full-time job and we need good listeners more than anything." },
      { q: "Is it free?", a: "Yes. Registration just helps us plan seating and chai." },
      { q: "Can I bring a friend?", a: "Please do. You can register up to two guests with your own ticket." },
      { q: "Is the venue accessible?", a: "Yes, with step-free entry and reserved seating. Tell us your needs when you register." },
    ],
  },
  {
    slug: "shakti-self-defence-workshop",
    title: "Shakti Self-Defence Workshop",
    kind: "Workshop",
    date: "2026-11-22",
    time: "10:00 AM – 1:00 PM",
    place: "Sports Complex, Hall B",
    blurb: "A hands-on session with certified trainers, focused on confidence and awareness.",
    status: "upcoming",
    scene: "workshop",
    capacity: 60,
    registered: 54,
    about: [
      "Shakti is a three-hour, beginner-friendly workshop led by certified trainers. It covers situational awareness, verbal boundaries and a handful of simple physical techniques, practised in pairs.",
      "It is not about fear. It is about knowing you can act. Everyone is welcome, and no experience is needed.",
    ],
    schedule: [
      { time: "10:00 AM", item: "Check-in and warm-up" },
      { time: "10:30 AM", item: "Awareness and boundaries" },
      { time: "11:15 AM", item: "Technique block 1" },
      { time: "12:00 PM", item: "Technique block 2 and practice in pairs" },
      { time: "12:45 PM", item: "Q&A and certificates" },
    ],
    speakers: [
      { name: "Coach Ritu Verma", role: "Certified self-defence trainer" },
      { name: "Sgt. Anil Mohanty", role: "Community policing liaison" },
    ],
    know: [
      { q: "What should I wear?", a: "Comfortable clothes you can move in, and sports shoes or bare feet on the mat." },
      { q: "Do I need experience?", a: "None. Every technique is taught from scratch." },
      { q: "Why so few seats?", a: "Small groups mean the trainers can correct everyone's form, so we cap it at 60." },
    ],
  },
  {
    slug: "orange-the-campus",
    title: "Orange the Campus",
    kind: "Campaign",
    date: "2026-10-25",
    time: "4:00 PM – 6:30 PM",
    place: "Central Plaza",
    blurb: "Our 16 Days of Activism kickoff: posters, pledges and a walk for a violence-free campus.",
    status: "upcoming",
    scene: "march",
    capacity: 500,
    registered: 318,
    about: [
      "Every year, the 16 Days of Activism campaign uses orange to stand for a future free from violence against women and girls. We open it with a campus walk, a pledge wall and an evening of tea and conversation.",
      "Wear orange if you have it. We'll have placards, paint and volunteers for everyone who doesn't.",
    ],
    schedule: [
      { time: "4:00 PM", item: "Placard painting and pledge wall" },
      { time: "5:00 PM", item: "The walk: one loop of the plaza" },
      { time: "5:30 PM", item: "Speeches and a minute of silence" },
      { time: "5:45 PM", item: "Tea, tables and listening circles" },
    ],
    speakers: [
      { name: "Team Kamakshi", role: "Welcome and opening" },
      { name: "Prof. S. Kar", role: "Faculty Advisor" },
    ],
    know: [
      { q: "Do I have to wear orange?", a: "No, but it makes for a great photo. We'll have orange scarves for anyone who needs one." },
      { q: "Is photography allowed?", a: "Yes, but ask before photographing individuals. We'll have a no-photo zone at the listening circles." },
    ],
  },
  {
    slug: "allies-assemble-orientation",
    title: "Allies Assemble: Orientation",
    kind: "Orientation",
    date: "2026-08-20",
    time: "4:00 PM – 6:00 PM",
    place: "Seminar Hall 2",
    blurb: "A welcome for new members and first-time allies.",
    status: "past",
    scene: "circle",
    capacity: 150,
    registered: 142,
    about: [
      "Our annual welcome for new members. Part orientation, part icebreaker, part first conversation circle.",
    ],
    schedule: [
      { time: "4:00 PM", item: "Welcome and a tour of what we do" },
      { time: "4:30 PM", item: "Conversation circles in groups of eight" },
      { time: "5:30 PM", item: "Pledge wall and sign-ups" },
    ],
    speakers: [
      { name: "Team Kamakshi", role: "Welcome and tour" },
    ],
    know: [],
    recap: [
      "A hundred and forty-two students walked into a seminar hall that seats a hundred and twenty. Volunteers dragged in chairs from the corridor, and the first circle started ten minutes late and ran twenty minutes over.",
      "We split into groups of eight and asked everyone one question: what is one thing you'd change about campus if you could? The answers ranged from hostel curfews to the lack of seats in the library, and every group left with a list of things they wanted to do about it.",
      "By the end of the evening, 87 people had signed up as volunteers and the pledge wall was full.",
    ],
    stats: [
      { n: "142", label: "attended" },
      { n: "18", label: "circles" },
      { n: "87", label: "new volunteers" },
      { n: "96%", label: "would come again" },
    ],
    highlights: [
      "Eighteen conversation circles ran in parallel, each led by a trained student facilitator.",
      "The pledge wall collected 140 handwritten promises, which now live on the website's tree.",
      "Three new teams were formed on the spot: Events, Outreach and a Hostel Representatives group.",
    ],
    quotes: [
      { text: "I came for the free chai and stayed for the circle. I've never talked that honestly to strangers.", who: "First-year, Mechanical" },
      { text: "It didn't feel like a lecture. It felt like being asked, and actually listened to.", who: "Second-year, Law" },
    ],
    gallery: [
      { caption: "Chairs from the corridor, standing room only", scene: "circle" },
      { caption: "Circle 7 working through their list", scene: "circle", tone: "var(--crimson)", flip: true },
      { caption: "The pledge wall, day one", scene: "tree" },
      { caption: "The welcome", scene: "mic", tone: "var(--leaf-deep)" },
      { caption: "Volunteer sign-ups", scene: "workshop", tone: "var(--indigo)" },
      { caption: "Closing photo", scene: "march", flip: true },
    ],
  },
  {
    slug: "break-the-bias-panel",
    title: "Break the Bias Panel",
    kind: "Panel",
    date: "2026-03-08",
    time: "3:00 PM – 5:30 PM",
    place: "Auditorium",
    blurb: "Alumni and faculty on careers, stereotypes and change.",
    status: "past",
    scene: "panel",
    capacity: 300,
    registered: 281,
    about: [
      "Our International Women's Day panel: four alumni and faculty on how bias shows up in careers, and what to do about it.",
    ],
    schedule: [
      { time: "3:00 PM", item: "Opening and introductions" },
      { time: "3:20 PM", item: "Panel discussion" },
      { time: "4:30 PM", item: "Audience questions" },
      { time: "5:15 PM", item: "Closing remarks" },
    ],
    speakers: [
      { name: "Dr. Meera Nair", role: "Professor, Humanities" },
      { name: "Kavya Rao", role: "Engineer, Alumna 2019" },
      { name: "Arjun Sethi", role: "Founder, Alumnus 2022" },
      { name: "Adv. Leena Das", role: "Lawyer, Alumna 2017" },
    ],
    know: [],
    recap: [
      "Two hundred and sixty students filled the auditorium for the afternoon. The panel's brief was simple: tell us the thing you wish you'd known at our age.",
      "The conversation moved from interviews and salary negotiation to the quiet kinds of bias that never make it into a policy, like who gets asked to take notes and who gets asked to lead. The Q&A ran fifteen minutes over because nobody wanted to stop.",
      "The panel's final question, 'what's one small thing everyone in this room can do on Monday?', became the seed for our pledge wall.",
    ],
    stats: [
      { n: "260", label: "attended" },
      { n: "4", label: "speakers" },
      { n: "31", label: "audience questions" },
      { n: "1", label: "pledge wall born" },
    ],
    highlights: [
      "Every speaker shared one practical tip for negotiating a first job offer.",
      "A live poll showed 72% of attendees had witnessed bias in a classroom or lab.",
      "Alumni volunteered to mentor, which kicked off our mentorship programme.",
    ],
    quotes: [
      { text: "Asking who takes the notes in every meeting changed how my whole team works.", who: "Kavya Rao, Alumna 2019" },
      { text: "I've sat on a lot of panels. The students' questions were the sharpest I've heard.", who: "Dr. Meera Nair" },
    ],
    gallery: [
      { caption: "A full house", scene: "panel" },
      { caption: "Audience question, round two", scene: "mic", flip: true },
      { caption: "Kavya on negotiating", scene: "panel", tone: "var(--indigo)", flip: true },
      { caption: "The live poll results", scene: "shield", tone: "var(--crimson)" },
      { caption: "After the panel, still talking", scene: "circle", tone: "var(--leaf-deep)" },
      { caption: "The panel with the team", scene: "tree" },
    ],
  },
];


export const stats = [
  { n: "500+", label: "Students reached" },
  { n: "25+", label: "Events & drives" },
  { n: "40", label: "Active volunteers" },
  { n: "1", label: "Shared mission" },
];

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const fmtLong = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
