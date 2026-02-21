export const portfolioConfig = {
  personalInfo: {
    name: "Manzura,Aleyna",
    title: "Frontend Geliştirici",
    bio: "Güzel, fonksiyonel ve kullanıcı odaklı dijital deneyimler yaratmayı seven tutkulu bir yazılımcıyım. React, Next.js ve modern web teknolojileri konusunda uzmanlaşıyorum.",
    profileImage:
      "https://www.saglikkonseyihaber.com/wp-content/uploads/FATMA-M%C4%B0RALAY-1-vesikal%C4%B1k.jpg", // Örnek görsel
    email: "ahmet.yilmaz@example.com",
    location: "İstanbul, Türkiye",
  },
  socialLinks: [
    { name: "GitHub", url: "https://github.com", icon: "Github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
    { name: "Twitter", url: "https://twitter.com", icon: "X" },
  ],
  skills: [
    { name: "React", icon: "Zap" },
    { name: "Next.js", icon: "Layers" },
    { name: "Tailwind CSS", icon: "Palette" },
    { name: "TypeScript", icon: "Code" },
    { name: "Framer Motion", icon: "Move" },
    { name: "Node.js", icon: "Server" },
  ],
  projects: [
    {
      title: "EcoTrack",
      description:
        "Karbon ayak izinizi takip etmenizi ve azaltmanızı sağlayan oyunlaştırılmış bir mobil uygulama.",
      image:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&auto=format&fit=crop&q=60",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      tags: ["React Native", "Firebase", "Node.js"],
    },
    {
      title: "Zenith Dashboard",
      description:
        "Gerçek zamanlı işbirliği araçlarına sahip minimalist bir proje yönetim paneli.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      tags: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    },
    {
      title: "Nebula UI Kit",
      description:
        "Modern web uygulamaları için cam morfizmi (glassmorphism) temelli bir arayüz kiti.",
      image:
        "https://images.unsplash.com/photo-1550439062-609e1531270e?w=500&auto=format&fit=crop&q=60",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      tags: ["React", "TypeScript", "CSS Modules"],
    },
  ],
  theme: {
    primaryColor: "#009aff", // Mavi
    fontFamily: "Inter, sans-serif",
  },
};

export type PortfolioConfig = typeof portfolioConfig;
