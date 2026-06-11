export type AwardCredit = {
  title: string;
  year: string;
  source: string;
};

export const PROFILE = {
  name: "Amit Roy",
  role: "UI/UX Designer & Frontend Developer",
  roleLine: "UI/UX Designer | Frontend Developer | Web Motion Specialist",
  experience: "5.5 years",
  currentPosition:
    "UI/UX Designer & Frontend Developer Lead at SentientGeeks, Kolkata",
  email: "amitroy2383@gmail.com",
  phone: "+91 7003046697",
  linkedin: "https://www.linkedin.com/in/Amit-roy",
  profileImage: "/assets/images/Intro/profile.webp",
  cvPath: "/amit-roy-cv.pdf",
} as const;

export const AWARDS: AwardCredit[] = [
  {
    title: "Precious Gem Award",
    year: "2024",
    source: "SentientGeeks",
  },
  {
    title: "The Super Geeks Award",
    year: "2023",
    source: "SentientGeeks",
  },
  {
    title: "Student Of the Batch",
    year: "2019",
    source: "Ejobindia",
  },
];
