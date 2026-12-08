export const DEFAULT_PROFILE = {
  name: 'Member',
  gender: 'male',
  age: 22,
  height: 178,
  startWeight: 81.5,
  weight: 78.0,
  targetWeight: 73.0,
  activity: 1.55,
  trainingHistory: 'intermediate',
  goal: 'lose',
  baseTarget: 2200,
  waterTargetMl: 2500,
};

export const TRAINING_OPTIONS = [
  { value: 'beginner', label: 'Beginner (0–6 mo)' },
  { value: 'recreational', label: 'Recreational (6m–2y)' },
  { value: 'intermediate', label: 'Athletic (2–4y)' },
  { value: 'advanced', label: 'Advanced (4+ yrs)' },
];

export const DARK_PALETTES = [
  {
    id: 'midnight',
    name: 'Midnight',
    desc: 'Deep twilight navy & sapphire sky',
    themeColor: '#0C1A32',
    swatches: ['#1A3664', '#112445', '#091428'],
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    desc: 'Elevated twilight slate & violet mist',
    themeColor: '#1A1E2E',
    swatches: ['#384066', '#252A40', '#151825'],
  },
  {
    id: 'abyss',
    name: 'Abyss',
    desc: 'Deep oceanic teal & midnight water',
    themeColor: '#0A202B',
    swatches: ['#16475A', '#0F2E3C', '#081720'],
  },
];

export const LIGHT_PALETTES = [
  {
    id: 'espresso',
    name: 'Espresso',
    desc: 'Rich toasted crema & roasted caramel',
    themeColor: '#D5B898',
    swatches: ['#C3A07E', '#D5B898', '#E3CBB0'],
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    desc: 'Balanced creamy foam & cinnamon tan',
    themeColor: '#EFE0CE',
    swatches: ['#E2C9AF', '#EFE0CE', '#F6ECDF'],
  },
  {
    id: 'latte',
    name: 'Latte',
    desc: 'Bright airy steamed-milk & oat cream',
    themeColor: '#FAF6F0',
    swatches: ['#F2EAE0', '#FAF6F0', '#FFFFFF'],
  },
];

export function shiftIsoDate(isoDate, deltaDays) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

export const ACTIVITY_OPTIONS = [
  { value: 1.2, label: 'Sedentary (Desk job)' },
  { value: 1.375, label: 'Light (1–3 workouts/week)' },
  { value: 1.55, label: 'Moderate (3–5 workouts/week)' },
  { value: 1.725, label: 'Very Active (6–7 workouts/week)' },
  { value: 1.9, label: 'Athlete (Daily intense training)' },
];

export const GOAL_OPTIONS = [
  { value: 'lose', label: 'Lose Weight (-400 kcal)' },
  { value: 'maintain', label: 'Maintain Weight' },
  { value: 'gain', label: 'Build Muscle / Gain (+300 kcal)' },
];

export const MEAL_TYPES = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'snack', label: 'Snack' },
];

export const WORKOUT_PRESETS = [
  { id: 'walk', label: '+150 Walk', kcal: 150 },
  { id: 'gym', label: '+350 Gym', kcal: 350 },
  { id: 'run', label: '+500 Run', kcal: 500 },
];

export const DEMO_SCAN_FOOD = {
  name: 'Grilled Salmon & Avocado Bowl',
  source: 'ai',
  mealType: 'dinner',
  imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  fallbackGradient: 'linear-gradient(135deg, #1b3447 0%, #0e1c29 100%)',
  base100: { kcal: 158, protein: 12.3, carbs: 9.0, fat: 7.7, fiber: 2.6, iron: 1.2, vitC: 11 },
  grams: 310,
  extraOil: false,
  extraSauce: false,
  detections: ['Grilled Salmon', 'Avocado', '310g', '490 kcal'],
};

export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const DEFAULT_MEAL_MEDIA = {
  imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
  fallbackGradient: 'linear-gradient(135deg, #1d3147 0%, #101b29 100%)',
};

export const MANUAL_FOODS = [
  {
    id: 'f1',
    name: 'Grilled Chicken Breast & Rice',
    category: 'Main Course',
    mealType: 'lunch',
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    fallbackGradient: 'linear-gradient(135deg, #27374d 0%, #151f2e 100%)',
    base100: { kcal: 145, protein: 18, carbs: 16, fat: 2.5, fiber: 0.8, iron: 0.9, vitC: 1 },
  },
  {
    id: 'f2',
    name: 'Eggs & Oatmeal Bowl',
    category: 'Breakfast',
    mealType: 'breakfast',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    fallbackGradient: 'linear-gradient(135deg, #3b2d22 0%, #1c1612 100%)',
    base100: { kcal: 160, protein: 9.5, carbs: 18, fat: 5.5, fiber: 2.4, iron: 1.8, vitC: 0 },
  },
  {
    id: 'f3',
    name: 'Salmon & Steamed Vegetables',
    category: 'Main Course',
    mealType: 'dinner',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
    fallbackGradient: 'linear-gradient(135deg, #203747 0%, #101d28 100%)',
    base100: { kcal: 175, protein: 17, carbs: 5, fat: 9.5, fiber: 2.2, iron: 1.1, vitC: 24 },
  },
  {
    id: 'f4',
    name: 'Red Lentil Soup',
    category: 'Soup',
    mealType: 'dinner',
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
    fallbackGradient: 'linear-gradient(135deg, #40281b 0%, #1d1410 100%)',
    base100: { kcal: 95, protein: 6.2, carbs: 14, fat: 1.8, fiber: 3.8, iron: 2.3, vitC: 4 },
  },
  {
    id: 'f5',
    name: 'Cottage Cheese & Fresh Berries',
    category: 'Snack',
    mealType: 'snack',
    imageUrl: 'https://images.unsplash.com/photo-1497888329096-51c27beff665?auto=format&fit=crop&w=600&q=80',
    fallbackGradient: 'linear-gradient(135deg, #2d2540 0%, #161322 100%)',
    base100: { kcal: 110, protein: 12, carbs: 8, fat: 3.2, fiber: 1.9, iron: 0.5, vitC: 18 },
  },
  {
    id: 'f6',
    name: 'Chicken Caesar Salad',
    category: 'Salad',
    mealType: 'lunch',
    imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80',
    fallbackGradient: 'linear-gradient(135deg, #1d352b 0%, #0f1d18 100%)',
    base100: { kcal: 135, protein: 11, carbs: 6, fat: 7.5, fiber: 1.5, iron: 1.0, vitC: 12 },
  },
];

export function resolveMealMedia(mealName = '') {
  const lower = mealName.toLowerCase();
  const matched = MANUAL_FOODS.find((f) => {
    const fLower = f.name.toLowerCase();
    return fLower === lower || lower.includes(fLower.split(' ')[0]);
  });
  if (matched) {
    return {
      imageUrl: matched.imageUrl,
      fallbackGradient: matched.fallbackGradient,
    };
  }
  return DEFAULT_MEAL_MEDIA;
}

export function hydrateMealMedia(meal) {
  const needsReplace = !meal.imageUrl || meal.imageUrl.includes('1517673132405-a56a62b18caf');
  if (!needsReplace && meal.fallbackGradient) return meal;
  const resolved = resolveMealMedia(meal.name);
  return {
    ...meal,
    imageUrl: needsReplace ? resolved.imageUrl : meal.imageUrl,
    fallbackGradient: meal.fallbackGradient || resolved.fallbackGradient,
  };
}

export const WHEEL_PRIZES = [
  { label: 'Cheat Day Pass', color: '#DFB67C' },
  { label: 'Custom Macro Preset', color: '#82C7A5' },
  { label: 'Free Meal Plan', color: '#87B5DC' },
  { label: '+5 Free AI Scans', color: '#B4A2D8' },
  { label: 'Exclusive Recipe Pack', color: '#DF8F8A' },
  { label: 'Streak Freeze', color: '#8CC4C9' },
];

export const FEED_STORIES = [
  {
    id: 's1',
    user: 'aysel.fit',
    avatar: 'A',
    badge: '490 kcal · 38g Protein',
    headline: 'Dinner Bowl',
    note: 'Avocado and grilled salmon — clean protein and healthy fats on point.',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
    gradient: 'linear-gradient(155deg, #102136 0%, #1d3557 52%, #09111d 100%)',
    accent: '#87B5DC',
  },
  {
    id: 's2',
    user: 'murad_gym',
    avatar: 'M',
    badge: '12-Day Streak',
    headline: 'Unbroken Flame',
    note: '12 straight days hitting macro targets — 158g daily protein locked in.',
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80',
    gradient: 'linear-gradient(155deg, #271a18 0%, #44251e 52%, #0e0c11 100%)',
    accent: '#DFB67C',
  },
  {
    id: 's3',
    user: 'leyla.health',
    avatar: 'L',
    badge: 'Vitamin C 100%',
    headline: 'Morning Fuel',
    note: 'Berry cottage cheese and oats to hit daily fiber and vitamin goals early.',
    imageUrl: 'https://images.unsplash.com/photo-1497888329096-51c27beff665?auto=format&fit=crop&w=700&q=80',
    gradient: 'linear-gradient(155deg, #0b2620 0%, #123e33 52%, #071212 100%)',
    accent: '#82C7A5',
  },
  {
    id: 's4',
    user: 'kamil_pro',
    avatar: 'K',
    badge: '2,150 kcal',
    headline: 'Clean Bulk',
    note: 'Post-workout 250g chicken breast and buckwheat for solid recovery.',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80',
    gradient: 'linear-gradient(155deg, #0e1e38 0%, #1a3661 52%, #080f1c 100%)',
    accent: '#A8B7E0',
  },
];

export const DEFAULT_POST_COMMENTS = {
  p1: [
    { id: 'c1', user: 'murad_gym', text: 'Clean omega-3s — salmon looks perfectly seared.', time: '18m ago' },
    { id: 'c2', user: 'leyla.health', text: 'Saving this combo for tomorrow’s dinner!', time: '11m ago' },
    { id: 'c3', user: 'kamil_pro', text: '38g protein in 490 kcal is elite.', time: '4m ago' },
  ],
  p2: [
    { id: 'c4', user: 'aysel.fit', text: 'Post-workout consistency paying off!', time: '1h ago' },
    { id: 'c5', user: 'kamil_pro', text: 'Buckwheat is seriously underrated for clean carbs.', time: '42m ago' },
    { id: 'c6', user: 'leyla.health', text: '52g protein in one plate — respect.', time: '25m ago' },
  ],
  p3: [
    { id: 'c7', user: 'aysel.fit', text: 'Love those berries on cottage cheese.', time: '4h ago' },
    { id: 'c8', user: 'murad_gym', text: 'Great morning micronutrient start.', time: '3h ago' },
  ],
};

export const INITIAL_FEED_POSTS = [
  {
    id: 'p1',
    user: 'aysel.fit',
    avatar: 'A',
    time: '25m ago',
    foodName: 'Salmon & Avocado Bowl',
    grams: 310,
    kcal: 490,
    protein: 38,
    carbs: 28,
    fat: 24,
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    bgGradient: 'linear-gradient(145deg, #132236 0%, #20344f 100%)',
    caption: 'Scanned tonight’s dinner with AI — protein and healthy fats are spot on.',
    likes: 24,
    comments: 3,
    commentsList: DEFAULT_POST_COMMENTS.p1,
    liked: false,
    bookmarked: false,
  },
  {
    id: 'p2',
    user: 'murad_gym',
    avatar: 'M',
    time: '2h ago',
    foodName: '250g Chicken Breast & Buckwheat',
    grams: 340,
    kcal: 465,
    protein: 52,
    carbs: 48,
    fat: 7,
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80',
    bgGradient: 'linear-gradient(145deg, #0F1C2E 0%, #1D314B 100%)',
    caption: 'Weighed and logged right after training. Staying consistent toward the goal.',
    likes: 41,
    comments: 3,
    commentsList: DEFAULT_POST_COMMENTS.p2,
    liked: true,
    bookmarked: true,
  },
  {
    id: 'p3',
    user: 'leyla.health',
    avatar: 'L',
    time: '5h ago',
    foodName: 'Berry Oatmeal & Cottage Cheese',
    grams: 240,
    kcal: 330,
    protein: 22,
    carbs: 42,
    fat: 8,
    imageUrl: 'https://images.unsplash.com/photo-1497888329096-51c27beff665?auto=format&fit=crop&w=900&q=80',
    bgGradient: 'linear-gradient(145deg, #181c2c 0%, #2b314a 100%)',
    caption: 'Already closed my fiber and Vitamin C targets at breakfast.',
    likes: 19,
    comments: 2,
    commentsList: DEFAULT_POST_COMMENTS.p3,
    liked: false,
    bookmarked: false,
  },
];

export const MAGAZINE_CATEGORIES = [
  'All',
  'Weight Loss',
  'Muscle Gain',
  'Maintenance',
  'Calorie-Dense Foods',
  'Macros & Micros',
];

export const MAGAZINE_ARTICLES = [
  {
    id: 'art1',
    category: 'Weight Loss',
    accent: '#82C7A5',
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=80',
    fallbackGradient: 'linear-gradient(155deg, #102a23 0%, #09161b 100%)',
    title: 'How to Build a Sustainable Calorie Deficit Without Losing Muscle',
    summary: 'Reducing daily intake by 300–500 kcal lets you burn roughly 0.5 kg of fat per week while preserving lean mass.',
    fullText:
      'Crash diets slow down your metabolism and trigger rebound cravings. The most effective approach is eating 15–20% below your TDEE while keeping protein at 1.6–2.0g per kilogram of body weight.',
    body: [
      'Crash diets force rapid glycogen and water depletion while starving skeletal muscle. By keeping a steady 300–500 kcal daily deficit instead, your body draws smoothly from adipose reserves without crashing your daily energy or training output.',
      'Pair that gentle deficit with 1.6–2.0 g of protein per kilogram of body weight and 2–4 resistance sessions a week. Protein signals muscle retention while keeping hunger hormones calm between meals.',
      'Think in 7-day rolling averages rather than perfection on any single day — a higher social dinner simply balances out across the rest of your week.',
    ],
    takeaways: [
      'Aim for a 15–20% deficit (~0.4–0.5 kg fat loss per week)',
      'Anchor every main meal around 30–45 g of lean protein',
      'Track your 7-day calorie trend instead of stressing over one meal',
    ],
  },
  {
    id: 'art2',
    category: 'Muscle Gain',
    accent: '#87B5DC',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    fallbackGradient: 'linear-gradient(155deg, #13233c 0%, #09111f 100%)',
    title: 'Lean Bulk: Adding Strength and Mass Without Excess Fat',
    summary: 'A modest +250–350 kcal surplus built from clean carbs and quality protein drives steady muscle growth.',
    fullText:
      'Instead of ultra-processed snacks, add nutrient-dense energy sources like rice, oats, olive oil, nuts, and eggs to support recovery and progressive overload in the gym.',
    body: [
      'Muscle tissue is built gradually — eating 1,000 extra calories a day does not double muscle synthesis, it simply accelerates fat storage around the midsection.',
      'A disciplined +250–350 kcal surplus supplies enough glucose for intense training sessions and amino acids for recovery while keeping waist measurements tight.',
      'Time most of your complex carbs (rice, oats, fruit) in the meals around your workouts so training volume and strength climb week after week.',
    ],
    takeaways: [
      'Cap your surplus at +250–350 kcal above maintenance',
      'Focus extra calories on complex carbs and healthy fats',
      'Target 0.2–0.3 kg scale gain per week during a lean bulk',
    ],
  },
  {
    id: 'art3',
    category: 'Maintenance',
    accent: '#8CC4C9',
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
    fallbackGradient: 'linear-gradient(155deg, #102b36 0%, #09131c 100%)',
    title: '3 Golden Rules for Keeping Your Goal Weight Long-Term',
    summary: 'Once you hit your target weight, ease back to maintenance with +100 kcal weekly adjustments.',
    fullText:
      'Long-term weight maintenance is about your weekly calorie average, not perfection every single day. If one day runs higher, balance the next day with lighter lean protein and vegetables.',
    body: [
      'Reaching your goal weight is half the journey — stepping straight from a deficit into unrestricted eating often triggers rapid overshoot because hunger signals are heightened.',
      'Reverse into maintenance by adding 100–150 kcal per week until your 7-day weight trend stabilizes, allowing metabolism, NEAT movement, and thyroid output to normalize smoothly.',
      'Keep your morning weigh-in and hydration habits intact; early trend awareness lets small adjustments feel effortless.',
    ],
    takeaways: [
      'Step calories up +100 kcal per week back to maintenance',
      'Hold your daily protein baseline steady year-round',
      'Use your 7-day weight trend as an effortless early compass',
    ],
  },
  {
    id: 'art4',
    category: 'Calorie-Dense Foods',
    accent: '#DFB67C',
    readTime: '2 min read',
    imageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80',
    fallbackGradient: 'linear-gradient(155deg, #332112 0%, #15100c 100%)',
    title: '6 Healthy Foods That Pack High Calories in Small Portions',
    summary: 'Olive oil (884 kcal/100g), nuts (600+ kcal), tahini, and avocado require mindful portion tracking.',
    fullText:
      'Even nutritious foods add up quickly: one tablespoon of olive oil has ~120 kcal and a handful of almonds ~170 kcal. Measuring these in grams keeps your daily balance accurate.',
    body: [
      'Whole, unprocessed fats like extra-virgin olive oil, walnuts, avocado, dark chocolate, and nut butters deliver vital heart-healthy lipids — yet carry 9 kcal per gram.',
      'Free-pouring cooking oil or snacking straight from a bag of nuts can quietly add 350–500 untracked calories to an otherwise lean day.',
      'Measure oils with a spoon, weigh calorie-dense toppings once or twice a week, and keep your Review Meal +1 tsp oil toggle handy.',
    ],
    takeaways: [
      '1 tbsp olive oil equals ~120 kcal — measure rather than free-pour',
      'Nuts & nut butters shine at 15–25 g measured portions',
      'High nutrient density never cancels energy density',
    ],
  },
  {
    id: 'art5',
    category: 'Macros & Micros',
    accent: '#B4A2D8',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
    fallbackGradient: 'linear-gradient(155deg, #251b38 0%, #110e1c 100%)',
    title: 'Macronutrients vs. Micronutrients: What Your Body Actually Needs',
    summary: 'Protein builds tissue, carbs fuel performance, fats regulate hormones, and vitamins protect immunity.',
    fullText:
      'Macronutrients (Protein, Carbs, Fat) are your body’s primary fuel sources. Micronutrients (Iron, Vitamin C, Magnesium, Fiber) keep digestion, blood oxygen, and cellular energy running smoothly.',
    body: [
      'Calories govern body weight, macronutrients shape body composition, and micronutrients regulate how crisp and energized you actually feel inside that body.',
      'Aim for diverse color on your plate each day: berries, leafy greens, citrus, and lentils supply fiber, iron, and vitamin C without crowding your calorie budget.',
      'Pairing iron-rich meals with Vitamin C boosts absorption, while 25–30 g daily fiber stabilizes post-meal energy and gut health.',
    ],
    takeaways: [
      'Cover your 30 g fiber baseline with oats, berries, lentils, and greens',
      'Pair iron sources with Vitamin C for noticeably better uptake',
      'Macros drive physique change; micros power focus & recovery',
    ],
  },
];

export function createInitialHydration(todayStr) {
  return {
    [todayStr]: { waterMl: 1500, teaCups: 1, coffeeCups: 1 },
    [shiftIsoDate(todayStr, -1)]: { waterMl: 2000, teaCups: 2, coffeeCups: 1 },
    [shiftIsoDate(todayStr, -2)]: { waterMl: 1750, teaCups: 1, coffeeCups: 2 },
    [shiftIsoDate(todayStr, -3)]: { waterMl: 2250, teaCups: 1, coffeeCups: 0 },
  };
}

export function createInitialBurn(todayStr) {
  return {
    [todayStr]: 0,
    [shiftIsoDate(todayStr, -1)]: 350,
    [shiftIsoDate(todayStr, -2)]: 150,
    [shiftIsoDate(todayStr, -3)]: 500,
  };
}

export function createInitialWeightLog(todayStr, profile = DEFAULT_PROFILE) {
  const current = Number(profile.weight) || 78.0;
  const step = profile.goal === 'gain' ? -0.14 : profile.goal === 'maintain' ? 0.03 : 0.16;
  const offsets = [6, 5, 4, 3, 2, 1, 0];
  const jitter = [0.0, 0.1, -0.05, 0.05, -0.05, 0.05, 0.0];
  return offsets.map((daysAgo, idx) => ({
    date: shiftIsoDate(todayStr, -daysAgo),
    weight: +(current + daysAgo * step + jitter[idx]).toFixed(1),
  }));
}

export function createInitialMeals(todayStr) {
  const dayMinus1 = shiftIsoDate(todayStr, -1);
  const dayMinus2 = shiftIsoDate(todayStr, -2);
  const dayMinus3 = shiftIsoDate(todayStr, -3);

  return [
    {
      id: 1,
      date: todayStr,
      time: '09:15',
      source: 'ai',
      mealType: 'breakfast',
      name: 'Eggs & Oatmeal Bowl',
      grams: 220,
      kcal: 420,
      protein: 24,
      carbs: 45,
      fat: 14,
      fiber: 5.5,
      iron: 3.8,
      vitC: 2,
      imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #3b2d22 0%, #1c1612 100%)',
    },
    {
      id: 2,
      date: todayStr,
      time: '13:40',
      source: 'manual',
      mealType: 'lunch',
      name: 'Grilled Chicken Breast & Rice',
      grams: 250,
      kcal: 350,
      protein: 44,
      carbs: 40,
      fat: 7,
      fiber: 2.0,
      iron: 2.2,
      vitC: 3,
      imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #27374d 0%, #151f2e 100%)',
    },
    {
      id: 3,
      date: dayMinus1,
      time: '08:45',
      source: 'ai',
      mealType: 'breakfast',
      name: 'Cottage Cheese & Fresh Berries',
      grams: 260,
      kcal: 286,
      protein: 31,
      carbs: 21,
      fat: 8.3,
      fiber: 4.9,
      iron: 1.3,
      vitC: 46,
      imageUrl: 'https://images.unsplash.com/photo-1497888329096-51c27beff665?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #2d2540 0%, #161322 100%)',
    },
    {
      id: 4,
      date: dayMinus1,
      time: '14:10',
      source: 'ai',
      mealType: 'lunch',
      name: 'Salmon & Steamed Vegetables',
      grams: 290,
      kcal: 508,
      protein: 49,
      carbs: 15,
      fat: 27.5,
      fiber: 6.4,
      iron: 3.2,
      vitC: 68,
      imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #203747 0%, #101d28 100%)',
    },
    {
      id: 5,
      date: dayMinus1,
      time: '19:30',
      source: 'manual',
      mealType: 'dinner',
      name: 'Chicken Caesar Salad',
      grams: 280,
      kcal: 378,
      protein: 31,
      carbs: 17,
      fat: 21,
      fiber: 4.2,
      iron: 2.8,
      vitC: 34,
      imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #1d352b 0%, #0f1d18 100%)',
    },
    {
      id: 6,
      date: dayMinus2,
      time: '09:05',
      source: 'manual',
      mealType: 'breakfast',
      name: 'Eggs & Oatmeal Bowl',
      grams: 250,
      kcal: 400,
      protein: 24,
      carbs: 45,
      fat: 13.8,
      fiber: 6.0,
      iron: 4.5,
      vitC: 0,
      imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #3b2d22 0%, #1c1612 100%)',
    },
    {
      id: 7,
      date: dayMinus2,
      time: '13:20',
      source: 'ai',
      mealType: 'lunch',
      name: 'Grilled Chicken Breast & Rice',
      grams: 340,
      kcal: 493,
      protein: 61,
      carbs: 54,
      fat: 8.5,
      fiber: 2.7,
      iron: 3.1,
      vitC: 3,
      imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #27374d 0%, #151f2e 100%)',
    },
    {
      id: 8,
      date: dayMinus2,
      time: '19:50',
      source: 'manual',
      mealType: 'dinner',
      name: 'Red Lentil Soup',
      grams: 320,
      kcal: 304,
      protein: 20,
      carbs: 45,
      fat: 5.8,
      fiber: 12.2,
      iron: 7.4,
      vitC: 13,
      imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #40281b 0%, #1d1410 100%)',
    },
    {
      id: 9,
      date: dayMinus3,
      time: '12:40',
      source: 'ai',
      mealType: 'lunch',
      name: 'Salmon & Steamed Vegetables',
      grams: 270,
      kcal: 473,
      protein: 46,
      carbs: 14,
      fat: 25.6,
      fiber: 5.9,
      iron: 3.0,
      vitC: 65,
      imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #203747 0%, #101d28 100%)',
    },
    {
      id: 10,
      date: dayMinus3,
      time: '18:55',
      source: 'manual',
      mealType: 'dinner',
      name: 'Chicken Caesar Salad',
      grams: 300,
      kcal: 405,
      protein: 33,
      carbs: 18,
      fat: 22.5,
      fiber: 4.5,
      iron: 3.0,
      vitC: 36,
      imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80',
      fallbackGradient: 'linear-gradient(135deg, #1d352b 0%, #0f1d18 100%)',
    },
  ];
}
