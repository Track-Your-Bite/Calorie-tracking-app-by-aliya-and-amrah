export function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayLabel() {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const now = new Date();
  return `${weekdays[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}

export function compressImage(file, maxWidth = 800, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function computeRingMetrics(radius, current, target) {
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(1, Math.max(0, current / Math.max(1, target)));
  return {
    strokeDasharray: circumference,
    strokeDashoffset: circumference * (1 - ratio),
    pct: Math.min(100, Math.round(ratio * 100)),
  };
}

export function inferMealType(timeStr = '') {
  const hour = Number(String(timeStr).split(':')[0]);
  if (Number.isNaN(hour)) return 'lunch';
  if (hour < 11) return 'breakfast';
  if (hour < 16) return 'lunch';
  if (hour < 21) return 'dinner';
  return 'snack';
}

export function calculateNutritionMetrics(profile, todayMeals, bodyViewMode, options = {}) {
  const { futureWeeks = 0, activeBurnKcal = 0 } = options;
  const baseTarget = Number(profile.baseTarget) || 2200;
  const activeBurn = Math.max(0, Number(activeBurnKcal) || 0);
  const effectiveTarget = baseTarget + activeBurn;

  const totals = todayMeals.reduce(
    (acc, m) => ({
      kcal: acc.kcal + (Number(m.kcal) || 0),
      protein: acc.protein + (Number(m.protein) || 0),
      carbs: acc.carbs + (Number(m.carbs) || 0),
      fat: acc.fat + (Number(m.fat) || 0),
      fiber: acc.fiber + (Number(m.fiber) || 0),
      iron: acc.iron + (Number(m.iron) || 0),
      vitC: acc.vitC + (Number(m.vitC) || 0),
    }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, iron: 0, vitC: 0 }
  );

  const heightCm = Number(profile.height) || 178;
  const heightM = heightCm / 100;
  const weight = Number(profile.weight) || 78;
  const age = Number(profile.age) || 22;
  const activity = Number(profile.activity) || 1.55;
  const trainingKey = profile.trainingHistory || 'intermediate';
  const trainingMap = {
    beginner: { fatAdjust: 1.8, muscleFactor: 0.8, label: 'Beginner' },
    recreational: { fatAdjust: 0.2, muscleFactor: 0.94, label: 'Recreational' },
    intermediate: { fatAdjust: -1.8, muscleFactor: 1.08, label: 'Athletic' },
    advanced: { fatAdjust: -3.6, muscleFactor: 1.24, label: 'Advanced' },
  };
  const trainingMod = trainingMap[trainingKey] || trainingMap.intermediate;
  const activityFatAdjust =
    activity >= 1.725 ? -1.4 : activity >= 1.55 ? -0.6 : activity <= 1.2 ? 1.2 : 0;

  const currentBmi = +(weight / (heightM * heightM)).toFixed(1);
  const genderOffset = profile.gender === 'male' ? 16.2 : 5.4;
  const rawBaseFat =
    1.2 * currentBmi + 0.23 * age - genderOffset + trainingMod.fatAdjust + activityFatAdjust;
  const baseFat = +Math.max(6.5, Math.min(44, rawBaseFat)).toFixed(1);

  const dailyDelta = totals.kcal - effectiveTarget;
  const projectedWeightChange = +((dailyDelta * 14) / 7700).toFixed(1);
  const startW = Number(profile.startWeight) || weight;
  const currW = weight;
  const targW = Number(profile.targetWeight) || 73;

  const projectAtWeeks = (weeks) => {
    if (!weeks) {
      return { weight, fat: baseFat, deltaKg: 0 };
    }
    const weeklyRate =
      profile.goal === 'lose' ? -0.45 : profile.goal === 'gain' ? 0.25 : 0;
    let nextW = weight + weeklyRate * weeks;
    if (profile.goal === 'lose' && targW < weight) {
      nextW = Math.max(Math.max(46, targW), nextW);
    } else if (profile.goal === 'gain' && targW > weight) {
      nextW = Math.min(targW + 1.5, nextW);
    }
    nextW = +nextW.toFixed(1);
    const deltaKg = +(nextW - weight).toFixed(1);
    const fatShift = deltaKg * (profile.goal === 'lose' ? 0.62 : 0.28);
    const nextFat = +Math.max(6.5, Math.min(44, baseFat + fatShift)).toFixed(1);
    return { weight: nextW, fat: nextFat, deltaKg };
  };

  const futureProjection = projectAtWeeks(futureWeeks);
  const future12w = projectAtWeeks(12);

  const displayedWeight =
    futureWeeks > 0
      ? futureProjection.weight
      : bodyViewMode === 'forecast'
      ? +(weight + projectedWeightChange).toFixed(1)
      : weight;

  const displayedFat =
    futureWeeks > 0
      ? futureProjection.fat
      : Math.max(
          6.5,
          Math.min(
            45,
            +(baseFat + (bodyViewMode === 'forecast' ? projectedWeightChange * 0.6 : 0)).toFixed(1)
          )
        );

  const displayedBmi = +(displayedWeight / (heightM * heightM)).toFixed(1);
  const futureMuscleBoost = futureWeeks > 0 ? Math.min(0.1, (futureWeeks / 12) * 0.08) : 0;

  const physique = {
    muscleFactor: +Math.min(
      1.36,
      Math.max(
        0.74,
        trainingMod.muscleFactor +
          (activity >= 1.725 ? 0.08 : activity <= 1.2 ? -0.05 : 0) +
          futureMuscleBoost
      )
    ).toFixed(2),
    heightScale: +Math.min(1.12, Math.max(0.88, heightCm / 176)).toFixed(3),
    waistFactor: +Math.min(
      1.42,
      Math.max(
        0.74,
        0.84 + ((displayedFat - 14) / 28) * 0.42 + ((displayedBmi - 22) / 14) * 0.16
      )
    ).toFixed(3),
    fatSpread: +Math.min(1, Math.max(0.14, (displayedFat - 6.5) / 26)).toFixed(3),
    fatOpacity: +Math.min(0.9, Math.max(0.16, (displayedFat - 5.5) / 29)).toFixed(2),
    trainingLabel: trainingMod.label,
  };

  const bodyTheme =
    displayedFat < 18
      ? {
          label: 'Fit / Athletic',
          color: '#82C7A5',
          lightColor: '#A8DEC2',
          bgTint: 'rgba(130, 199, 165, 0.14)',
          waistExpand: 0,
          fatOpacity: 0.24,
        }
      : displayedFat < 26
      ? {
          label: 'Optimal Balance',
          color: '#87B5DC',
          lightColor: '#B8D8F0',
          bgTint: 'rgba(135, 181, 220, 0.14)',
          waistExpand: 5.5,
          fatOpacity: 0.34,
        }
      : {
          label: 'Elevated Fat',
          color: '#DFB67C',
          lightColor: '#EED0A3',
          bgTint: 'rgba(223, 182, 124, 0.15)',
          waistExpand: 11,
          fatOpacity: 0.48,
        };

  const w = bodyTheme.waistExpand;
  const fillHeight = Math.min(220, Math.max(55, (displayedFat / 40) * 230));
  const fillY = 285 - fillHeight;

  const humanContourPath = `
    M 92 50 L 108 50
    C 113 55, 130 58, ${138 + w * 0.25} 68
    C ${145 + w * 0.35} 78, ${147 + w * 0.4} 118, ${145 + w * 0.4} 162
    C ${144 + w * 0.4} 169, ${136 + w * 0.4} 169, ${135 + w * 0.4} 162
    L ${131 + w * 0.3} 94
    C ${128 + w * 0.6} 112, ${122 + w * 0.9} 126, ${120 + w * 0.95} 142
    C ${126 + w * 0.9} 160, ${127 + w * 0.7} 178, ${122 + w * 0.35} 210
    L ${118 + w * 0.2} 280 C 117 286, 108 286, 107 280
    L 102 184 C 100 180, 100 180, 98 184
    L 93 280 C 92 286, 83 286, ${82 - w * 0.2} 280
    L ${78 - w * 0.35} 210 C ${73 - w * 0.7} 178, ${74 - w * 0.9} 160, ${80 - w * 0.95} 142
    C ${78 - w * 0.9} 126, ${72 - w * 0.6} 112, ${69 - w * 0.3} 94
    L ${65 - w * 0.4} 162 C ${64 - w * 0.4} 169, ${56 - w * 0.4} 169, ${55 - w * 0.4} 162
    C ${53 - w * 0.4} 118, ${55 - w * 0.35} 78, ${62 - w * 0.25} 68
    C 70 58, 87 55, 92 50 Z
  `;
  const liquidWavePath = `M 0 ${fillY} Q 50 ${fillY - 6}, 100 ${fillY} T 200 ${fillY} L 200 300 L 0 300 Z`;

  const proteinTarget = Math.round((effectiveTarget * 0.28) / 4);
  const carbsTarget = Math.round((effectiveTarget * 0.45) / 4);
  const fatTarget = Math.round((effectiveTarget * 0.27) / 9);

  const outerRing = computeRingMetrics(48, totals.protein, proteinTarget);
  const middleRing = computeRingMetrics(35, totals.carbs, carbsTarget);
  const innerRing = computeRingMetrics(22, totals.fat, fatTarget);

  const totalDistance = Math.abs(startW - targW) || 1;
  const coveredDistance = Math.max(0, Math.abs(startW - currW));
  const goalCompletionPct = Math.min(100, Math.round((coveredDistance / totalDistance) * 100));
  const weightRemaining = Math.abs(currW - targW).toFixed(1);
  const estimatedCaloriesSaved = Math.max(
    450,
    Math.round(coveredDistance * 7700 + Math.max(0, effectiveTarget - totals.kcal))
  );

  const kcalDiff = Math.round(effectiveTarget - totals.kcal);
  const kcalPct = Math.min(100, Math.round((totals.kcal / Math.max(1, effectiveTarget)) * 100));

  return {
    baseTarget,
    activeBurn,
    effectiveTarget,
    totals,
    kcalDiff,
    kcalPct,
    currentBmi,
    projectedWeightChange,
    futureWeeks,
    future12w,
    displayedWeight,
    displayedFat,
    physique,
    bodyTheme,
    w,
    humanContourPath,
    liquidWavePath,
    proteinTarget,
    carbsTarget,
    fatTarget,
    outerRing,
    middleRing,
    innerRing,
    startW,
    currW,
    targW,
    goalCompletionPct,
    weightRemaining,
    estimatedCaloriesSaved,
  };
}

export function exportUserData(format, payload) {
  let content = '';
  let mime = '';
  let filename = '';

  if (format === 'json') {
    content = JSON.stringify(payload, null, 2);
    mime = 'application/json';
    filename = 'track-your-bite-export.json';
  } else {
    const header = 'Date,Time,Source,Meal,Grams,Calories,Protein,Carbs,Fat\n';
    const rows = payload.meals
      .map(
        (m) =>
          `${m.date},${m.time || ''},${m.source},"${m.name}",${m.grams},${m.kcal},${m.protein},${m.carbs},${m.fat}`
      )
      .join('\n');
    content = header + rows;
    mime = 'text/csv;charset=utf-8;';
    filename = 'track-your-bite-export.csv';
  }

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function getSmartMealSuggestions(metrics, foods = []) {
  const remainingKcal = Math.max(220, metrics?.kcalDiff ?? 600);
  const remainingProtein = Math.max(
    0,
    Math.round((metrics?.proteinTarget || 150) - (metrics?.totals?.protein || 0))
  );
  const remainingCarbs = Math.max(
    0,
    Math.round((metrics?.carbsTarget || 220) - (metrics?.totals?.carbs || 0))
  );

  const scored = foods.map((food) => {
    const idealGrams = Math.min(
      280,
      Math.max(160, Math.round(((Math.min(remainingKcal, 520) * 0.72) / Math.max(80, food.base100.kcal)) * 100 / 10) * 10)
    );
    const factor = idealGrams / 100;
    const kcal = Math.round(food.base100.kcal * factor);
    const protein = +(food.base100.protein * factor).toFixed(1);
    const carbs = +(food.base100.carbs * factor).toFixed(1);
    const fat = +(food.base100.fat * factor).toFixed(1);
    const fiber = +(food.base100.fiber * factor).toFixed(1);
    const iron = +(food.base100.iron * factor).toFixed(1);
    const vitC = Math.round(food.base100.vitC * factor);

    const proteinDensity = protein / Math.max(1, kcal / 100);
    const fitsBudget = kcal <= remainingKcal ? 20 : -15;
    const proteinNeedScore = remainingProtein > 30 ? proteinDensity * 6 : protein * 0.3;
    const carbNeedScore = remainingCarbs > 50 ? carbs * 0.25 : 0;
    const score = fitsBudget + proteinNeedScore + carbNeedScore;

    let reason = `Balanced ${kcal} kcal · keeps you on pace`;
    if (remainingProtein > 35 && protein >= 28) {
      reason = `${Math.round(protein)}g protein · fits your ${remainingProtein}g target`;
    } else if (kcal <= 320) {
      reason = `Light ${kcal} kcal · crisp macro boost`;
    } else if (vitC >= 20) {
      reason = `Rich in Vitamin C & lean protein`;
    }

    return {
      ...food,
      source: 'manual',
      grams: idealGrams,
      kcal,
      protein,
      carbs,
      fat,
      fiber,
      iron,
      vitC,
      reason,
      _score: score,
    };
  });

  return scored.sort((a, b) => b._score - a._score).slice(0, 3);
}

export function computeWeeklyReplayStats(
  meals,
  hydrationByDate,
  burnByDate,
  streakDays,
  metrics,
  profile,
  todayStr
) {
  const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const [y, m, d] = todayStr.split('-').map(Number);
  const baseTarget = Number(profile?.baseTarget) || 2200;

  const days = Array.from({ length: 7 }, (_, i) => {
    const dt = new Date(Date.UTC(y, m - 1, d - (6 - i)));
    const date = dt.toISOString().slice(0, 10);
    return {
      date,
      label: shortDays[dt.getUTCDay()],
      isToday: date === todayStr,
    };
  });

  const dateSet = new Set(days.map((item) => item.date));
  const weekMeals = meals.filter((meal) => dateSet.has(meal.date));

  const dailyCalories = days.map((day) => {
    const dayMeals = weekMeals.filter((meal) => meal.date === day.date);
    const kcal = Math.round(dayMeals.reduce((sum, meal) => sum + (Number(meal.kcal) || 0), 0));
    const burn = Number(burnByDate?.[day.date]) || 0;
    return {
      ...day,
      kcal,
      target: baseTarget + burn,
      burn,
    };
  });

  const activeDays = dailyCalories.filter((day) => day.kcal > 0);
  const avgKcal = activeDays.length
    ? Math.round(activeDays.reduce((sum, day) => sum + day.kcal, 0) / activeDays.length)
    : 0;
  const onPaceDays = activeDays.filter((day) => day.kcal <= day.target + 120).length;
  const totalProtein = Math.round(
    weekMeals.reduce((sum, meal) => sum + (Number(meal.protein) || 0), 0)
  );
  const totalBurnKcal = dailyCalories.reduce((sum, day) => sum + day.burn, 0);

  const mealCounts = {};
  for (const meal of weekMeals) {
    const key = meal.name;
    if (!mealCounts[key]) {
      mealCounts[key] = { count: 0, meal };
    }
    mealCounts[key].count += 1;
  }
  const topMealEntry = Object.values(mealCounts).sort((a, b) => b.count - a.count)[0];
  const topMeal = topMealEntry
    ? {
        name: topMealEntry.meal.name,
        count: topMealEntry.count,
        kcal: topMealEntry.meal.kcal,
        protein: topMealEntry.meal.protein,
        imageUrl: topMealEntry.meal.imageUrl,
        fallbackGradient: topMealEntry.meal.fallbackGradient,
      }
    : null;

  let totalHydrationMl = 0;
  let totalWaterCups = 0;
  let totalTeaCups = 0;
  let totalCoffeeCups = 0;
  for (const day of days) {
    const entry = hydrationByDate?.[day.date];
    if (!entry) continue;
    const wMl = typeof entry === 'number' ? entry : Number(entry.waterMl) || 0;
    const tea = typeof entry === 'object' ? Number(entry.teaCups) || 0 : 0;
    const coffee = typeof entry === 'object' ? Number(entry.coffeeCups) || 0 : 0;
    totalHydrationMl += wMl + tea * 180 + coffee * 120;
    totalWaterCups += Math.round(wMl / 250);
    totalTeaCups += tea;
    totalCoffeeCups += coffee;
  }

  return {
    dailyCalories,
    avgKcal,
    onPaceDays,
    totalMeals: weekMeals.length,
    totalProtein,
    totalBurnKcal,
    topMeal,
    totalHydrationLiters: +(totalHydrationMl / 1000).toFixed(1),
    totalWaterCups,
    totalTeaCups,
    totalCoffeeCups,
    streakDays,
    future12w: metrics?.future12w || {
      weight: Number(profile?.targetWeight) || 73,
      fat: Math.max(8, (metrics?.displayedFat || 16) - 3),
      deltaKg: -5,
    },
  };
}
