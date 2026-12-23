export const chapters = [
  {
    title: "Women 30+",
    copy: "Early workout or a busy morning? Stir INJ Calcium Booster into your breakfast milk.",
    photo: "3757376",
    alt: "A woman lifting dumbbells",
    crop: "24% center",
    color: "#fbeeb0",
    ink: "#342707",
    accent: "#70460a",
    rim: "#f9cc50",
    glow: "#fff9e7",
  },
  {
    title: "Athletes",
    copy: "From track sessions to rest days, keep breakfast simple with 25 g of powder in 250 ml of milk.",
    photo: "3764011",
    alt: "A sprinter at the starting line on a running track",
    crop: "39% center",
    color: "#123c20",
    ink: "#fffaf0",
    accent: "#c7ed83",
    rim: "#c7ed83",
    glow: "#376725",
  },
  {
    title: "Older adults",
    copy: "After a morning walk, sit down together for a glass of milk with INJ Calcium Booster.",
    photo: "8795582",
    alt: "An older couple jogging together on a woodland path",
    crop: "50% 58%",
    color: "#10469c",
    ink: "#f7fbff",
    accent: "#a9e7ff",
    rim: "#70d6ff",
    glow: "#2279d9",
  },
];
export const photos = [
  ["angle", "Three-quarter view"],
  ["product", "Front label"],
  ["side", "Preparation instructions"],
  ["back", "Nutrition panel"],
];

// Fictional copy for the design preview. Keep the disclosure with these stories.
export const testimonials = [
  [
    "Ananya",
    5,
    "Early riser",
    "I keep the jar beside my coffee tin. By the time the toast pops up, my glass of milk is ready too.",
  ],
  [
    "Karthik",
    4,
    "Weekend cyclist",
    "After a Sunday ride, I want breakfast before I even take my helmet off. A quick stir and I can sit down with the family.",
  ],
  [
    "Meera",
    5,
    "School teacher",
    "I used to guess how much milk to pour. I measured out 250 ml once and now I know exactly which glass to reach for.",
  ],
  [
    "Arjun",
    5,
    "Swimmer",
    "My favourite part of morning practice is coming home to breakfast. Cold milk, a spoon and a quiet ten minutes on the balcony.",
  ],
  [
    "Revathi",
    4,
    "Shop owner",
    "Ten servings in a jar makes planning simple. I can tell at a glance whether I have enough for the week.",
  ],
  [
    "Farhan",
    5,
    "Night-shift nurse",
    "Breakfast for me is usually at two in the afternoon. I like having a routine that works whenever I wake up.",
  ],
  [
    "Divya",
    5,
    "Classical dancer",
    "I put a little milk in first, stir the powder into a paste, then add the rest. That small trick makes mixing so much easier.",
  ],
  [
    "Vikram",
    4,
    "Photographer",
    "On early shoots I pack the powder separately. When we stop for breakfast, all I need to find is a glass of milk.",
  ],
  [
    "Lakshmi",
    5,
    "Home gardener",
    "My mornings start with watering the jasmine. Then I take my glass out to the steps and watch the street wake up.",
  ],
  [
    "Naveen",
    5,
    "University student",
    "I share a tiny kitchen with three flatmates. I love that I can make this with a spoon and leave the blender in the cupboard.",
  ],
] as const satisfies readonly (readonly [string, 4 | 5, string, string])[];
