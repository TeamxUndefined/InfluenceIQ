import { PublicFigureWithRelations, DetailedScoreBreakdown, SocialProfile } from "@shared/types";

// Demo data for industries
export const demoIndustries = [
  { id: 1, name: "Technology", description: "Tech entrepreneurs, innovators, and executives" },
  { id: 2, name: "Entertainment", description: "Musicians, actors, and media personalities" },
  { id: 3, name: "Sports", description: "Athletes, coaches, and sports executives" },
  { id: 4, name: "Business", description: "Business leaders, entrepreneurs, and executives" },
  { id: 5, name: "Politics", description: "Political figures, government officials, and activists" },
  { id: 6, name: "Science", description: "Scientists, researchers, and academics" },
];

// Function to generate detailed scores
const generateDetailedScores = (
  credibilityBase: number,
  longevityBase: number,
  engagementBase: number
): DetailedScoreBreakdown => {
  // Add some variation while keeping close to the base scores
  const variance = (base: number, max: number = 10) => {
    const variance = Math.floor(Math.random() * max) - Math.floor(Math.random() * max);
    return Math.max(40, Math.min(95, base + variance));
  };

  return {
    credibility: {
      sourceReliability: variance(credibilityBase),
      factualAccuracy: variance(credibilityBase),
      consistency: variance(credibilityBase),
      educationalBackground: variance(credibilityBase),
    },
    longevity: {
      careerDuration: variance(longevityBase),
      impactSustainability: variance(longevityBase),
      milestoneAchievements: variance(longevityBase),
      industryRelevance: variance(longevityBase),
    },
    engagement: {
      audienceInteraction: variance(engagementBase),
      mediaMentions: variance(engagementBase),
      onlinePresence: variance(engagementBase),
      communityImpact: variance(engagementBase, 30), // More variance for community impact
    },
  };
};

// Demo data for public figures
export const demoPublicFigures: PublicFigureWithRelations[] = [
  {
    id: 1,
    name: "Elon Musk",
    industry: "Technology",
    secondaryIndustry: "Business",
    overallScore: 85,
    credibilityScore: 87,
    longevityScore: 92,
    engagementScore: 78,
    isVerified: true,
    isTrending: true,
    trendPercentage: 12,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/f/f4/USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg",
    detailedScores: generateDetailedScores(87, 92, 78),
    socialProfiles: [
      { platform: "Twitter", handle: "@elonmusk", followers: "128M", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "LinkedIn", handle: "Elon Musk", followers: "2.7M", url: "#", icon: "ri-linkedin-fill" },
      { platform: "Instagram", handle: "@elonmusk", followers: "3.8M", url: "#", icon: "ri-instagram-fill" },
      { platform: "Facebook", handle: "Elon Musk", followers: "1.5M", url: "#", icon: "ri-facebook-fill" },
      { platform: "Website", handle: "tesla.com", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 10",
  },
  {
    id: 2,
    name: "Taylor Swift",
    industry: "Entertainment",
    overallScore: 90,
    credibilityScore: 91,
    longevityScore: 84,
    engagementScore: 96,
    isVerified: true,
    isTrending: true,
    trendPercentage: 8,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png",
    detailedScores: generateDetailedScores(91, 84, 96),
    socialProfiles: [
      { platform: "Twitter", handle: "@taylorswift13", followers: "92M", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "Instagram", handle: "@taylorswift", followers: "95M", url: "#", icon: "ri-instagram-fill" },
      { platform: "Facebook", handle: "Taylor Swift", followers: "75M", url: "#", icon: "ri-facebook-fill" },
      { platform: "TikTok", handle: "@taylorswift", followers: "20M", url: "#", icon: "ri-tiktok-fill" },
      { platform: "Website", handle: "taylorswift.com", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 5",
  },
  {
    id: 3,
    name: "LeBron James",
    industry: "Sports",
    overallScore: 89,
    credibilityScore: 88,
    longevityScore: 89,
    engagementScore: 94,
    isVerified: true,
    isTrending: true,
    trendPercentage: 5,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/7/7a/LeBron_James_%2851959977144%29_%28cropped2%29.jpg",
    detailedScores: generateDetailedScores(88, 89, 94),
    socialProfiles: [
      { platform: "Twitter", handle: "@KingJames", followers: "52M", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "Instagram", handle: "@kingjames", followers: "109M", url: "#", icon: "ri-instagram-fill" },
      { platform: "Facebook", handle: "LeBron James", followers: "23M", url: "#", icon: "ri-facebook-fill" },
      { platform: "TikTok", handle: "@kingjames", followers: "15M", url: "#", icon: "ri-tiktok-fill" },
      { platform: "Website", handle: "lebronjames.com", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 10",
  },
  {
    id: 4,
    name: "Mark Zuckerberg",
    industry: "Technology",
    overallScore: 82,
    credibilityScore: 78,
    longevityScore: 85,
    engagementScore: 83,
    isVerified: true,
    isTrending: false,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg",
    detailedScores: generateDetailedScores(78, 85, 83),
    socialProfiles: [
      { platform: "Facebook", handle: "Mark Zuckerberg", followers: "120M", url: "#", icon: "ri-facebook-fill" },
      { platform: "Instagram", handle: "@zuck", followers: "10M", url: "#", icon: "ri-instagram-fill" },
      { platform: "Twitter", handle: "@finkd", followers: "550K", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "LinkedIn", handle: "Mark Zuckerberg", followers: "1M", url: "#", icon: "ri-linkedin-fill" },
      { platform: "Website", handle: "facebook.com", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 20",
  },
  {
    id: 5,
    name: "Jeff Bezos",
    industry: "Business",
    secondaryIndustry: "Technology",
    overallScore: 81,
    credibilityScore: 83,
    longevityScore: 88,
    engagementScore: 75,
    isVerified: true,
    isTrending: false,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/0/03/Jeff_Bezos_visits_LAAFB_SMC_%283908618%29_%28cropped%29.jpeg",
    detailedScores: generateDetailedScores(83, 88, 75),
    socialProfiles: [
      { platform: "Twitter", handle: "@JeffBezos", followers: "4.2M", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "LinkedIn", handle: "Jeff Bezos", followers: "500K", url: "#", icon: "ri-linkedin-fill" },
      { platform: "Instagram", handle: "@jeffbezos", followers: "3.1M", url: "#", icon: "ri-instagram-fill" },
      { platform: "Website", handle: "amazon.com", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 20",
  },
  {
    id: 6,
    name: "Satya Nadella",
    industry: "Technology",
    overallScore: 79,
    credibilityScore: 90,
    longevityScore: 80,
    engagementScore: 70,
    isVerified: true,
    isTrending: false,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/7/78/MS-Exec-Nadella-Satya-2017-08-31-22_%28cropped%29.jpg",
    detailedScores: generateDetailedScores(90, 80, 70),
    socialProfiles: [
      { platform: "Twitter", handle: "@satyanadella", followers: "2.5M", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "LinkedIn", handle: "Satya Nadella", followers: "7M", url: "#", icon: "ri-linkedin-fill" },
      { platform: "Website", handle: "microsoft.com", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 25",
  },
  {
    id: 7,
    name: "Serena Williams",
    industry: "Sports",
    secondaryIndustry: "Business",
    overallScore: 88,
    credibilityScore: 92,
    longevityScore: 94,
    engagementScore: 82,
    isVerified: true,
    isTrending: false,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Serena_Williams_at_2013_US_Open.jpg",
    detailedScores: generateDetailedScores(92, 94, 82),
    socialProfiles: [
      { platform: "Twitter", handle: "@serenawilliams", followers: "10.5M", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "Instagram", handle: "@serenawilliams", followers: "16.2M", url: "#", icon: "ri-instagram-fill" },
      { platform: "Facebook", handle: "Serena Williams", followers: "5.8M", url: "#", icon: "ri-facebook-fill" },
      { platform: "Website", handle: "serenawilliams.com", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 10",
  },
  {
    id: 8,
    name: "Alexandria Ocasio-Cortez",
    industry: "Politics",
    overallScore: 84,
    credibilityScore: 85,
    longevityScore: 73,
    engagementScore: 93,
    isVerified: true,
    isTrending: true,
    trendPercentage: 7,
    profileImage: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Alexandria_Ocasio-Cortez_Official_Portrait.jpg",
    detailedScores: generateDetailedScores(85, 73, 93),
    socialProfiles: [
      { platform: "Twitter", handle: "@AOC", followers: "13.5M", url: "#", icon: "ri-twitter-x-fill" },
      { platform: "Instagram", handle: "@aoc", followers: "8.7M", url: "#", icon: "ri-instagram-fill" },
      { platform: "Facebook", handle: "Alexandria Ocasio-Cortez", followers: "2.1M", url: "#", icon: "ri-facebook-fill" },
      { platform: "Website", handle: "ocasio-cortez.house.gov", followers: "", url: "#", icon: "ri-links-line" },
    ],
    rank: "Top 15",
  },
];

// Generate similar figures for each public figure
demoPublicFigures.forEach(figure => {
  // Find 3 similar figures (excluding self)
  const similarIds = demoPublicFigures
    .filter(f => f.id !== figure.id && (f.industry === figure.industry || f.industry === figure.secondaryIndustry))
    .sort(() => 0.5 - Math.random()) // Shuffle
    .slice(0, 3); // Take first 3
  
  figure.similarFigures = similarIds.map(f => ({
    id: f.id,
    name: f.name,
    industry: f.industry,
    score: f.overallScore,
    profileImage: f.profileImage
  }));
});

// Key differences for the comparison feature
export const generateKeyDifferences = (figure1Id: number, figure2Id: number): string[] => {
  const fig1 = demoPublicFigures.find(f => f.id === figure1Id);
  const fig2 = demoPublicFigures.find(f => f.id === figure2Id);
  
  if (!fig1 || !fig2) return [];
  
  const differences = [];
  
  // Credibility difference
  const credDiff = fig1.credibilityScore - fig2.credibilityScore;
  if (Math.abs(credDiff) >= 5) {
    differences.push(
      `${fig1.name} scores <strong>${Math.abs(credDiff)} points ${credDiff > 0 ? 'higher' : 'lower'}</strong> in credibility, particularly in ${
        credDiff > 0 ? 'factual accuracy' : 'source reliability'
      }.`
    );
  }
  
  // Longevity difference
  const longDiff = fig1.longevityScore - fig2.longevityScore;
  if (Math.abs(longDiff) >= 5) {
    differences.push(
      `${fig1.name} scores <strong>${Math.abs(longDiff)} points ${longDiff > 0 ? 'higher' : 'lower'}</strong> in longevity metrics, with ${
        longDiff > 0 ? 'stronger' : 'weaker'
      } milestone achievements.`
    );
  }
  
  // Engagement difference
  const engDiff = fig1.engagementScore - fig2.engagementScore;
  if (Math.abs(engDiff) >= 5) {
    differences.push(
      `${fig2.name} scores <strong>${Math.abs(engDiff)} points ${engDiff < 0 ? 'higher' : 'lower'}</strong> in engagement, particularly in ${
        engDiff < 0 ? 'online presence' : 'media mentions'
      } metrics.`
    );
  }
  
  // Industry difference
  if (fig1.industry === fig2.industry) {
    differences.push(
      `Both figures have strong ${fig1.industry.toLowerCase()} industry influence, but ${
        fig1.secondaryIndustry ? `${fig1.name}'s impact spans more diverse sectors.` : 
        fig2.secondaryIndustry ? `${fig2.name}'s impact spans more diverse sectors.` :
        'they focus on different niches within the industry.'
      }`
    );
  } else {
    differences.push(
      `${fig1.name} primarily influences the ${fig1.industry.toLowerCase()} sector, while ${fig2.name} is focused on ${fig2.industry.toLowerCase()}.`
    );
  }
  
  return differences;
};
