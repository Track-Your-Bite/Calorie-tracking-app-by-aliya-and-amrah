import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import {
  DARK_PALETTES,
  DEFAULT_POST_COMMENTS,
  DEFAULT_PROFILE,
  DEMO_SCAN_FOOD,
  INITIAL_FEED_POSTS,
  LIGHT_PALETTES,
  MANUAL_FOODS,
  WHEEL_PRIZES,
  createInitialBurn,
  createInitialHydration,
  createInitialMeals,
  createInitialWeightLog,
  hydrateMealMedia,
  resolveMealMedia,
} from './data/mockData';
import {
  calculateNutritionMetrics,
  compressImage,
  computeWeeklyReplayStats,
  exportUserData,
  getSmartMealSuggestions,
  getTodayIsoDate,
  getTodayLabel,
  inferMealType,
} from './utils/nutrition';
import {
  CheckCircleIcon,
  CloseIcon,
  FeedTabIcon,
  HistoryTabIcon,
  HomeTabIcon,
  MagazineTabIcon,
  PlusIcon,
} from './components/Icons';
import { TopBar } from './components/TopBar';
import {
  buildInitialWeekDays,
  computeBmrTarget,
  getInitialCompactDate,
  getInitialGreeting,
  migrateLightPalette,
  normalizeHydrationEntry,
  readInitialAction,
  readInitialIosGuide,
} from './utils/appHelpers';
import { DashboardView } from './components/DashboardView';
import { BodyProgressView } from './components/BodyProgressView';
import { HistoryView } from './components/HistoryView';
import { FeedView } from './components/FeedView';
import { MagazinesView } from './components/MagazinesView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import {
  ArticleReaderModal,
  CommentsModal,
  MetricDetailModal,
  OnboardingModal,
  ReplayModal,
  ScanModal,
  StoryModal,
  WheelModal,
} from './components/Modals';

function App() {
  const [todayStr] = useState(() => getTodayIsoDate());
  const [todayLabel] = useState(() => getTodayLabel());
  const [compactDateLabel] = useState(() => getInitialCompactDate());
  const [greeting] = useState(() => getInitialGreeting());
  const [weekBase] = useState(() => buildInitialWeekDays());

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedDate, setSelectedDate] = useState(() => getTodayIsoDate());
  const [futureWeeks, setFutureWeeks] = useState(0);
  const [showIosGuide, setShowIosGuide] = useState(() => readInitialIosGuide());
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const paletteRef = useRef(null);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const scanTimerRef = useRef(null);

  const showToast = (message, tone = 'default', action = null) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, tone, action });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, action ? 4200 : 2600);
  };

  useEffect(
    () => () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    },
    []
  );

  const [fabOffset, setFabOffset] = useState({ x: 0, y: 0 });
  const [isDraggingFab, setIsDraggingFab] = useState(false);
  const activeTabRef = useRef(activeTab);
  const fabCleanupRef = useRef(null);
  const fabDragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    moved: false,
    suppressClick: false,
  });

  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  useEffect(() => () => fabCleanupRef.current?.(), []);

  const [profile, setProfile] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tyb_profile') || '{}');
      const merged = { ...DEFAULT_PROFILE, ...saved };
      return {
        ...merged,
        startWeight: Number(merged.startWeight) || Number(merged.weight) || 81.5,
        weight: Number(merged.weight) || 78.0,
        targetWeight: Number(merged.targetWeight) || 73.0,
        height: Number(merged.height) || 178,
        age: Number(merged.age) || 22,
        activity: Number(merged.activity) || 1.55,
        trainingHistory: merged.trainingHistory || DEFAULT_PROFILE.trainingHistory,
        baseTarget: Number(merged.baseTarget) || 2200,
        waterTargetMl: Math.max(1000, Math.min(5000, Number(merged.waterTargetMl) || 2500)),
      };
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [streakDays] = useState(() => {
    const saved = localStorage.getItem('tyb_streak');
    return saved ? +saved : 6;
  });

  const [wonPrizes, setWonPrizes] = useState(() => {
    try {
      const saved = localStorage.getItem('tyb_prizes');
      const parsed = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item) =>
        item.prize === '3-Day Premium' ? { ...item, prize: 'Custom Macro Preset' } : item
      );
    } catch {
      return [];
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tyb_settings') || '{}');
      return {
        hideNumbers: Boolean(saved.hideNumbers),
        darkMode: saved.darkMode !== undefined ? Boolean(saved.darkMode) : true,
        darkPalette: DARK_PALETTES.some((p) => p.id === saved.darkPalette)
          ? saved.darkPalette
          : 'midnight',
        lightPalette: migrateLightPalette(saved.lightPalette),
      };
    } catch {
      return {
        hideNumbers: false,
        darkMode: true,
        darkPalette: 'midnight',
        lightPalette: 'cappuccino',
      };
    }
  });

  const [meals, setMeals] = useState(() => {
    const today = getTodayIsoDate();
    const seedMeals = createInitialMeals(today);
    try {
      const saved = localStorage.getItem('tyb_meals');
      if (!saved) return seedMeals;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return seedMeals;
      const hydrated = parsed.map((m) => ({
        ...hydrateMealMedia(m),
        mealType: m.mealType || inferMealType(m.time),
      }));
      const uniqueDates = new Set(hydrated.map((m) => m.date));
      if (uniqueDates.size <= 1) {
        const pastSeed = seedMeals.filter((m) => !uniqueDates.has(m.date) && m.date !== today);
        return [...hydrated, ...pastSeed];
      }
      return hydrated;
    } catch {
      return seedMeals;
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('tyb_favorites');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [weightLog, setWeightLog] = useState(() => {
    const today = getTodayIsoDate();
    try {
      const saved = localStorage.getItem('tyb_weight_log');
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      return createInitialWeightLog(today, DEFAULT_PROFILE);
    } catch {
      return createInitialWeightLog(today, DEFAULT_PROFILE);
    }
  });

  const [burnByDate, setBurnByDate] = useState(() => {
    const today = getTodayIsoDate();
    const seedBurn = createInitialBurn(today);
    try {
      const saved = JSON.parse(localStorage.getItem('tyb_burn') || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        return { ...seedBurn, ...saved };
      }
      return seedBurn;
    } catch {
      return seedBurn;
    }
  });

  const [feedPosts, setFeedPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('tyb_feed');
      const parsed = saved ? JSON.parse(saved) : INITIAL_FEED_POSTS;
      if (!Array.isArray(parsed)) return INITIAL_FEED_POSTS;
      return parsed.map((post) => {
        const migratedImg = post.imageUrl?.includes('1517673132405-a56a62b18caf')
          ? 'https://images.unsplash.com/photo-1497888329096-51c27beff665?auto=format&fit=crop&w=900&q=80'
          : post.imageUrl;
        const commentsList = Array.isArray(post.commentsList)
          ? post.commentsList
          : DEFAULT_POST_COMMENTS[post.id] || [];
        return {
          ...post,
          imageUrl: migratedImg,
          commentsList,
          comments: Array.isArray(post.commentsList) ? post.comments : commentsList.length,
        };
      });
    } catch {
      return INITIAL_FEED_POSTS;
    }
  });

  const [scansLeft, setScansLeft] = useState(() => {
    try {
      const today = getTodayIsoDate();
      const saved = JSON.parse(localStorage.getItem('tyb_scans') || '{}');
      return saved.date === today ? saved.count : 3;
    } catch {
      return 3;
    }
  });

  const [waterByDate, setWaterByDate] = useState(() => {
    const today = getTodayIsoDate();
    const seedHydration = createInitialHydration(today);
    try {
      const saved = JSON.parse(localStorage.getItem('tyb_water') || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        const normalized = { ...seedHydration };
        for (const [dateKey, entry] of Object.entries(saved)) {
          normalized[dateKey] = normalizeHydrationEntry(entry, dateKey === today);
        }
        return normalized;
      }
      return seedHydration;
    } catch {
      return seedHydration;
    }
  });

  const [bodyViewMode, setBodyViewMode] = useState('current');
  const [magCategory, setMagCategory] = useState('All');
  const [savedArticleIds, setSavedArticleIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tyb_saved_articles') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [activeArticle, setActiveArticle] = useState(null);

  const [isWheelOpen, setIsWheelOpen] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [isSpinningWheel, setIsSpinningWheel] = useState(false);
  const [lastWonPrize, setLastWonPrize] = useState(null);

  const [activeStory, setActiveStory] = useState(null);
  const [seenStories, setSeenStories] = useState({});
  const [heartBurstPostId, setHeartBurstPostId] = useState(null);
  const [activeCommentsPostId, setActiveCommentsPostId] = useState(null);
  const [activeMetric, setActiveMetric] = useState(null);
  const [isReplayOpen, setIsReplayOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(
    () => typeof window !== 'undefined' && !localStorage.getItem('tyb_onboarded')
  );

  const [isModalOpen, setIsModalOpen] = useState(() => Boolean(readInitialAction()));
  const [modalMode, setModalMode] = useState(() => readInitialAction() || 'scan');
  const [editingMealId, setEditingMealId] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStageData, setScanStageData] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);
  const [shareToFeed, setShareToFeed] = useState(false);

  const currentPalettes = settings.darkMode ? DARK_PALETTES : LIGHT_PALETTES;
  const activePaletteId = settings.darkMode ? settings.darkPalette : settings.lightPalette;
  const activePalette =
    currentPalettes.find((p) => p.id === activePaletteId) || currentPalettes[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  useEffect(() => {
    const bg = activePalette.themeColor;
    const fg = settings.darkMode ? '#EEF3FA' : '#231D17';
    document.documentElement.style.backgroundColor = bg;
    document.documentElement.style.colorScheme = settings.darkMode ? 'dark' : 'light';
    document.body.style.backgroundColor = bg;
    document.body.style.color = fg;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', bg);
    }
  }, [settings.darkMode, activePalette.themeColor]);

  useEffect(() => {
    if (!isPaletteOpen) return undefined;
    const handlePointerDown = (e) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target)) {
        setIsPaletteOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsPaletteOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isPaletteOpen]);

  useEffect(() => {
    const anyOverlayOpen =
      isModalOpen ||
      isWheelOpen ||
      isReplayOpen ||
      Boolean(activeStory) ||
      Boolean(activeArticle) ||
      Boolean(activeMetric) ||
      Boolean(activeCommentsPostId) ||
      isOnboardingOpen;
    if (!anyOverlayOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (activeStory) setActiveStory(null);
      else if (activeArticle) setActiveArticle(null);
      else if (isReplayOpen) setIsReplayOpen(false);
      else if (activeCommentsPostId) setActiveCommentsPostId(null);
      else if (activeMetric) setActiveMetric(null);
      else if (isWheelOpen) setIsWheelOpen(false);
      else if (isModalOpen) {
        if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
        setIsScanning(false);
        setScanStageData(null);
        setEditingMealId(null);
        setIsModalOpen(false);
      } else if (isOnboardingOpen) {
        localStorage.setItem('tyb_onboarded', '1');
        setIsOnboardingOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    isModalOpen,
    isWheelOpen,
    isReplayOpen,
    activeStory,
    activeArticle,
    activeMetric,
    activeCommentsPostId,
    isOnboardingOpen,
  ]);

  useEffect(() => {
    localStorage.setItem('tyb_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('tyb_meals', JSON.stringify(meals));
  }, [meals]);

  useEffect(() => {
    localStorage.setItem('tyb_feed', JSON.stringify(feedPosts));
  }, [feedPosts]);

  useEffect(() => {
    localStorage.setItem('tyb_streak', String(streakDays));
  }, [streakDays]);

  useEffect(() => {
    localStorage.setItem('tyb_prizes', JSON.stringify(wonPrizes));
  }, [wonPrizes]);

  useEffect(() => {
    localStorage.setItem('tyb_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('tyb_scans', JSON.stringify({ date: todayStr, count: scansLeft }));
  }, [scansLeft, todayStr]);

  useEffect(() => {
    localStorage.setItem('tyb_water', JSON.stringify(waterByDate));
  }, [waterByDate]);

  useEffect(() => {
    localStorage.setItem('tyb_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('tyb_weight_log', JSON.stringify(weightLog));
  }, [weightLog]);

  useEffect(() => {
    localStorage.setItem('tyb_burn', JSON.stringify(burnByDate));
  }, [burnByDate]);

  useEffect(() => {
    localStorage.setItem('tyb_saved_articles', JSON.stringify(savedArticleIds));
  }, [savedArticleIds]);

  const weekDays = useMemo(() => {
    const mealDates = new Set(meals.map((m) => m.date));
    return weekBase.map((d) => ({
      ...d,
      hasMeals: mealDates.has(d.key),
    }));
  }, [weekBase, meals]);

  const activeDayMeals = useMemo(
    () => meals.filter((m) => m.date === selectedDate),
    [meals, selectedDate]
  );

  const activeBurnKcal = Number(burnByDate[selectedDate]) || 0;

  const metrics = useMemo(
    () =>
      calculateNutritionMetrics(profile, activeDayMeals, bodyViewMode, {
        futureWeeks: activeTab === 'dashboard' ? futureWeeks : 0,
        activeBurnKcal,
      }),
    [profile, activeDayMeals, bodyViewMode, activeTab, futureWeeks, activeBurnKcal]
  );

  const smartSuggestions = useMemo(
    () => getSmartMealSuggestions(metrics, MANUAL_FOODS),
    [metrics]
  );

  const replayStats = useMemo(
    () =>
      computeWeeklyReplayStats(
        meals,
        waterByDate,
        burnByDate,
        streakDays,
        metrics,
        profile,
        todayStr
      ),
    [meals, waterByDate, burnByDate, streakDays, metrics, profile, todayStr]
  );

  const computedPreview = useMemo(() => {
    if (!previewItem) return null;
    const factor = previewItem.grams / 100;
    const oilKcal = previewItem.extraOil ? 45 : 0;
    const oilFat = previewItem.extraOil ? 5 : 0;
    const sauceKcal = previewItem.extraSauce ? 70 : 0;
    const sauceFat = previewItem.extraSauce ? 6 : 0;
    const sauceCarbs = previewItem.extraSauce ? 4 : 0;

    return {
      kcal: Math.round(previewItem.base100.kcal * factor + oilKcal + sauceKcal),
      protein: +(previewItem.base100.protein * factor).toFixed(1),
      carbs: +(previewItem.base100.carbs * factor + sauceCarbs).toFixed(1),
      fat: +(previewItem.base100.fat * factor + oilFat + sauceFat).toFixed(1),
      fiber: +(previewItem.base100.fiber * factor).toFixed(1),
      iron: +(previewItem.base100.iron * factor).toFixed(1),
      vitC: Math.round(previewItem.base100.vitC * factor),
    };
  }, [previewItem]);

  const mask = (val) => (settings.hideNumbers ? '•••' : val);
  const isWheelUnlocked = streakDays > 0 && streakDays % 7 === 0;
  const userInitial = (profile.name?.trim()?.[0] || 'M').toUpperCase();
  const activeCommentsPost =
    feedPosts.find((p) => p.id === activeCommentsPostId) || null;

  const waterTargetMl = Math.max(1000, Math.min(5000, Number(profile.waterTargetMl) || 2500));
  const hydration = normalizeHydrationEntry(
    waterByDate[selectedDate],
    selectedDate === todayStr
  );
  const effectiveHydrationMl =
    hydration.waterMl + hydration.teaCups * 180 + hydration.coffeeCups * 120;

  const handleAdjustDrink = (drink, delta) => {
    setWaterByDate((prev) => {
      const current = normalizeHydrationEntry(prev[selectedDate], selectedDate === todayStr);
      if (drink === 'water') {
        return {
          ...prev,
          [selectedDate]: {
            ...current,
            waterMl: Math.max(0, Math.min(5000, current.waterMl + delta * 250)),
          },
        };
      }
      if (drink === 'tea') {
        return {
          ...prev,
          [selectedDate]: {
            ...current,
            teaCups: Math.max(0, Math.min(12, current.teaCups + delta)),
          },
        };
      }
      return {
        ...prev,
        [selectedDate]: {
          ...current,
          coffeeCups: Math.max(0, Math.min(10, current.coffeeCups + delta)),
        },
      };
    });

    if (drink === 'water') {
      showToast(delta > 0 ? '+250 ml Water' : '-250 ml Water', 'water');
    } else if (drink === 'tea') {
      showToast(delta > 0 ? '+1 Cup Tea' : '-1 Cup Tea', 'tea');
    } else {
      showToast(delta > 0 ? '+1 Cup Coffee' : '-1 Cup Coffee', 'coffee');
    }
  };

  const handleLogWeight = (rawWeight) => {
    const nextWeight = +Math.max(30, Math.min(250, Number(rawWeight) || profile.weight)).toFixed(1);
    setProfile((prev) => ({ ...prev, weight: nextWeight }));
    setWeightLog((prev) => {
      const filtered = prev.filter((item) => item.date !== todayStr);
      return [...filtered, { date: todayStr, weight: nextWeight }]
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-14);
    });
    showToast(`Logged ${nextWeight.toFixed(1)} kg`, 'success');
  };

  const handleAdjustBurn = (deltaKcal) => {
    setBurnByDate((prev) => {
      const current = Number(prev[selectedDate]) || 0;
      const next = deltaKcal === 0 ? 0 : Math.min(2500, Math.max(0, current + deltaKcal));
      return { ...prev, [selectedDate]: next };
    });
    if (deltaKcal === 0) {
      showToast('Cleared active burn', 'default');
    } else {
      showToast(`+${deltaKcal} kcal Active Burn`, 'burn');
    }
  };

  const handleToggleFavorite = (meal) => {
    if (!meal?.name) return;
    const key = meal.name.toLowerCase();
    const exists = favorites.some((f) => f.name.toLowerCase() === key);
    if (exists) {
      setFavorites((prev) => prev.filter((f) => f.name.toLowerCase() !== key));
      showToast('Removed from Favorites', 'default');
      return;
    }
    const grams = Math.max(10, Number(meal.grams) || 200);
    const factor = grams / 100;
    const resolvedMedia = resolveMealMedia(meal.name);
    const base100 = meal.base100 || {
      kcal: Math.round((Number(meal.kcal) || 0) / factor),
      protein: +((Number(meal.protein) || 0) / factor).toFixed(1),
      carbs: +((Number(meal.carbs) || 0) / factor).toFixed(1),
      fat: +((Number(meal.fat) || 0) / factor).toFixed(1),
      fiber: +((Number(meal.fiber) || 0) / factor).toFixed(1),
      iron: +((Number(meal.iron) || 0) / factor).toFixed(1),
      vitC: Math.round((Number(meal.vitC) || 0) / factor),
    };
    const template = {
      name: meal.name,
      source: meal.source || 'manual',
      mealType: meal.mealType || inferMealType(meal.time),
      imageUrl: meal.imageUrl || resolvedMedia.imageUrl,
      fallbackGradient: meal.fallbackGradient || resolvedMedia.fallbackGradient,
      base100,
      grams,
      kcal: Number(meal.kcal) || Math.round(base100.kcal * factor),
      protein: Number(meal.protein) || +(base100.protein * factor).toFixed(1),
      carbs: Number(meal.carbs) || +(base100.carbs * factor).toFixed(1),
      fat: Number(meal.fat) || +(base100.fat * factor).toFixed(1),
      fiber: Number(meal.fiber) || +(base100.fiber * factor).toFixed(1),
      iron: Number(meal.iron) || +(base100.iron * factor).toFixed(1),
      vitC: Number(meal.vitC) || Math.round(base100.vitC * factor),
    };
    setFavorites((prev) => [template, ...prev]);
    showToast('Saved to Favorites', 'amber');
  };

  const handleQuickAddMeal = (item) => {
    if (!item?.name) return;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const grams = Math.max(10, Number(item.grams) || 200);
    const factor = grams / 100;
    const resolvedMedia = resolveMealMedia(item.name);
    const kcal =
      Number(item.kcal) || Math.round((Number(item.base100?.kcal) || 150) * factor);
    const newMeal = {
      id: Date.now(),
      date: selectedDate || todayStr,
      time: nowTime,
      source: item.source || 'manual',
      mealType: item.mealType || inferMealType(nowTime),
      name: item.name,
      grams,
      kcal,
      protein:
        Number(item.protein) || +((Number(item.base100?.protein) || 12) * factor).toFixed(1),
      carbs:
        Number(item.carbs) || +((Number(item.base100?.carbs) || 15) * factor).toFixed(1),
      fat: Number(item.fat) || +((Number(item.base100?.fat) || 5) * factor).toFixed(1),
      fiber:
        Number(item.fiber) || +((Number(item.base100?.fiber) || 2) * factor).toFixed(1),
      iron: Number(item.iron) || +((Number(item.base100?.iron) || 1.2) * factor).toFixed(1),
      vitC: Number(item.vitC) || Math.round((Number(item.base100?.vitC) || 6) * factor),
      imageUrl: item.imageUrl || resolvedMedia.imageUrl,
      fallbackGradient: item.fallbackGradient || resolvedMedia.fallbackGradient,
    };
    setMeals((prev) => [newMeal, ...prev]);
    showToast(`Logged ${item.name} · ${kcal} kcal`, 'success');
  };

  const openMealModal = (mode, share = false) => {
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    setIsPaletteOpen(false);
    setEditingMealId(null);
    setIsScanning(false);
    setScanStageData(null);
    setModalMode(mode);
    setPreviewItem(null);
    setShareToFeed(share);
    setIsModalOpen(true);
  };

  const handleStartEditMeal = (meal) => {
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    const grams = Math.max(10, Number(meal.grams) || 100);
    const factor = grams / 100;
    const resolvedMedia = resolveMealMedia(meal.name);
    setEditingMealId(meal.id);
    setIsScanning(false);
    setScanStageData(null);
    setModalMode(meal.source || 'manual');
    setShareToFeed(false);
    setPreviewItem({
      name: meal.name,
      source: meal.source || 'manual',
      mealType: meal.mealType || inferMealType(meal.time),
      imageUrl: meal.imageUrl || resolvedMedia.imageUrl,
      fallbackGradient: meal.fallbackGradient || resolvedMedia.fallbackGradient,
      base100: {
        kcal: Math.round((Number(meal.kcal) || 0) / factor),
        protein: +((Number(meal.protein) || 0) / factor).toFixed(1),
        carbs: +((Number(meal.carbs) || 0) / factor).toFixed(1),
        fat: +((Number(meal.fat) || 0) / factor).toFixed(1),
        fiber: +((Number(meal.fiber) || 0) / factor).toFixed(1),
        iron: +((Number(meal.iron) || 0) / factor).toFixed(1),
        vitC: Math.round((Number(meal.vitC) || 0) / factor),
      },
      grams,
      extraOil: false,
      extraSauce: false,
    });
    setIsModalOpen(true);
  };

  const handleSelectPalette = (paletteId) => {
    setSettings((prev) =>
      prev.darkMode
        ? { ...prev, darkPalette: paletteId }
        : { ...prev, lightPalette: paletteId }
    );
  };

  const handleFabPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    fabCleanupRef.current?.();
    const buttonEl = e.currentTarget;
    const pointerId = e.pointerId;
    fabDragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      suppressClick: false,
    };
    try {
      buttonEl.setPointerCapture(pointerId);
    } catch {
      // Synthetic mouse events may not support pointer capture.
    }

    const handleWindowMove = (moveEvent) => {
      const drag = fabDragRef.current;
      if (!drag.active) return;
      const dx = moveEvent.clientX - drag.startX;
      const dy = moveEvent.clientY - drag.startY;
      if (Math.hypot(dx, dy) >= 8) {
        drag.moved = true;
      }
      setFabOffset({ x: dx, y: dy });
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowEnd);
      window.removeEventListener('pointercancel', handleWindowEnd);
      window.removeEventListener('blur', handleWindowEnd);
      fabCleanupRef.current = null;
      try {
        buttonEl.releasePointerCapture(pointerId);
      } catch {
        // Ignore if capture was already released.
      }
    };

    const handleWindowEnd = (endEvent) => {
      const drag = fabDragRef.current;
      if (!drag.active) return;
      const wasDragged = drag.moved;
      drag.active = false;
      drag.suppressClick = true;
      cleanup();
      setIsDraggingFab(false);
      setFabOffset({ x: 0, y: 0 });
      if (endEvent.type === 'pointerup' && !wasDragged) {
        openMealModal('scan', activeTabRef.current === 'feed');
      }
      setTimeout(() => {
        fabDragRef.current.suppressClick = false;
      }, 80);
    };

    fabCleanupRef.current = cleanup;
    window.addEventListener('pointermove', handleWindowMove);
    window.addEventListener('pointerup', handleWindowEnd);
    window.addEventListener('pointercancel', handleWindowEnd);
    window.addEventListener('blur', handleWindowEnd);
    setIsDraggingFab(true);
  };

  const handleFabClick = () => {
    if (fabDragRef.current.suppressClick) return;
    openMealModal('scan', activeTab === 'feed');
  };

  const runCinematicScan = (imageUrl, nextPreview, detections) => {
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    setScanStageData({ imageUrl, detections });
    setIsScanning(true);
    scanTimerRef.current = setTimeout(() => {
      setIsScanning(false);
      setScanStageData(null);
      setPreviewItem(nextPreview);
      scanTimerRef.current = null;
    }, 1450);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (scansLeft <= 0) {
      setModalMode('manual');
      return;
    }

    const compressedDataUrl = await compressImage(file, 800, 0.78);
    setScansLeft((prev) => Math.max(0, prev - 1));
    const nowTime = new Date().toTimeString().slice(0, 5);
    runCinematicScan(
      compressedDataUrl,
      {
        name: 'Scanned Meal (AI Estimate)',
        source: 'ai',
        mealType: inferMealType(nowTime),
        imageUrl: compressedDataUrl,
        fallbackGradient: 'linear-gradient(135deg, #1d3147 0%, #101b29 100%)',
        base100: {
          kcal: 152,
          protein: 13.5,
          carbs: 15.0,
          fat: 4.2,
          fiber: 2.1,
          iron: 1.5,
          vitC: 8,
        },
        grams: 220,
        extraOil: false,
        extraSauce: false,
      },
      ['Protein Rich', 'Balanced Carbs', '220g', '334 kcal']
    );
  };

  const handleDemoScan = () => {
    if (isScanning) return;
    runCinematicScan(
      DEMO_SCAN_FOOD.imageUrl,
      {
        name: DEMO_SCAN_FOOD.name,
        source: 'ai',
        mealType: DEMO_SCAN_FOOD.mealType,
        imageUrl: DEMO_SCAN_FOOD.imageUrl,
        fallbackGradient: DEMO_SCAN_FOOD.fallbackGradient,
        base100: DEMO_SCAN_FOOD.base100,
        grams: DEMO_SCAN_FOOD.grams,
        extraOil: false,
        extraSauce: false,
      },
      DEMO_SCAN_FOOD.detections
    );
  };

  const handleConfirmMeal = () => {
    if (!previewItem || !computedPreview) return;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const resolvedMedia = resolveMealMedia(previewItem.name);
    const mealImageUrl = previewItem.imageUrl || resolvedMedia.imageUrl;
    const mealFallbackGradient = previewItem.fallbackGradient || resolvedMedia.fallbackGradient;
    const mealType = previewItem.mealType || inferMealType(nowTime);

    if (editingMealId !== null) {
      setMeals((prev) =>
        prev.map((m) =>
          m.id === editingMealId
            ? {
                ...m,
                name: previewItem.name,
                mealType,
                grams: previewItem.grams,
                imageUrl: mealImageUrl,
                fallbackGradient: mealFallbackGradient,
                ...computedPreview,
              }
            : m
        )
      );
      setEditingMealId(null);
      setPreviewItem(null);
      setShareToFeed(false);
      setIsModalOpen(false);
      showToast(`Updated ${previewItem.name} · ${computedPreview.kcal} kcal`, 'success');
      return;
    }

    const newMeal = {
      id: Date.now(),
      date: selectedDate || todayStr,
      time: nowTime,
      source: previewItem.source,
      mealType,
      name: previewItem.name,
      grams: previewItem.grams,
      imageUrl: mealImageUrl,
      fallbackGradient: mealFallbackGradient,
      ...computedPreview,
    };
    setMeals((prev) => [newMeal, ...prev]);

    if (shareToFeed) {
      const newPost = {
        id: `p_${Date.now()}`,
        user: 'you',
        avatar: userInitial,
        time: 'Just now',
        foodName: previewItem.name,
        grams: previewItem.grams,
        kcal: computedPreview.kcal,
        protein: computedPreview.protein,
        carbs: computedPreview.carbs,
        fat: computedPreview.fat,
        imageUrl: mealImageUrl,
        bgGradient: mealFallbackGradient,
        caption: `Logged a ${previewItem.grams}g portion to my daily balance.`,
        likes: 1,
        comments: 0,
        commentsList: [],
        liked: true,
        bookmarked: false,
      };
      setFeedPosts((prev) => [newPost, ...prev]);
    }

    setPreviewItem(null);
    setShareToFeed(false);
    setIsModalOpen(false);
    showToast(`Logged ${previewItem.name} · ${computedPreview.kcal} kcal`, 'success');
  };

  const handleAddComment = (postId, rawText) => {
    const text = rawText.trim();
    if (!text) return;
    const handle = profile.name?.trim()
      ? profile.name.trim().toLowerCase().replace(/\s+/g, '.')
      : 'you';
    const newComment = {
      id: `c_${Date.now()}`,
      user: handle,
      text,
      time: 'Just now',
    };
    setFeedPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const nextList = [...(p.commentsList || []), newComment];
        return {
          ...p,
          commentsList: nextList,
          comments: nextList.length,
        };
      })
    );
    showToast('Comment posted', 'success');
  };

  const handleDeleteMeal = (mealId) => {
    const idx = meals.findIndex((m) => m.id === mealId);
    if (idx === -1) return;
    const deletedMeal = meals[idx];
    setMeals((prev) => prev.filter((m) => m.id !== mealId));
    showToast(`Removed ${deletedMeal.name}`, 'default', {
      label: 'Undo',
      onClick: () => {
        setMeals((prev) => {
          if (prev.some((m) => m.id === deletedMeal.id)) return prev;
          const next = [...prev];
          next.splice(Math.min(idx, next.length), 0, deletedMeal);
          return next;
        });
        showToast(`Restored ${deletedMeal.name}`, 'success');
      },
    });
  };

  const handleCreateCustomMeal = ({
    name,
    grams,
    kcal,
    protein,
    carbs,
    fat,
    mealType,
    saveFavorite,
  }) => {
    const cleanName = String(name || '').trim();
    if (!cleanName) return;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const portion = Math.max(10, Number(grams) || 200);
    const factor = portion / 100;
    const resolvedMedia = resolveMealMedia(cleanName);
    const roundedKcal = Math.max(0, Math.round(Number(kcal) || 0));
    const pVal = +(Number(protein) || 0).toFixed(1);
    const cVal = +(Number(carbs) || 0).toFixed(1);
    const fVal = +(Number(fat) || 0).toFixed(1);
    const newMeal = {
      id: Date.now(),
      date: selectedDate || todayStr,
      time: nowTime,
      source: 'manual',
      mealType: mealType || inferMealType(nowTime),
      name: cleanName,
      grams: portion,
      kcal: roundedKcal,
      protein: pVal,
      carbs: cVal,
      fat: fVal,
      fiber: 2.0,
      iron: 1.5,
      vitC: 6,
      imageUrl: resolvedMedia.imageUrl,
      fallbackGradient: resolvedMedia.fallbackGradient,
      base100: {
        kcal: Math.round(roundedKcal / factor),
        protein: +(pVal / factor).toFixed(1),
        carbs: +(cVal / factor).toFixed(1),
        fat: +(fVal / factor).toFixed(1),
        fiber: +(2.0 / factor).toFixed(1),
        iron: +(1.5 / factor).toFixed(1),
        vitC: Math.round(6 / factor),
      },
    };
    setMeals((prev) => [newMeal, ...prev]);
    if (saveFavorite && !favorites.some((f) => f.name.toLowerCase() === cleanName.toLowerCase())) {
      setFavorites((prev) => [newMeal, ...prev]);
    }
    setIsModalOpen(false);
    showToast(`Logged ${cleanName} · ${roundedKcal} kcal`, 'success');
  };

  const handleLogFeedPost = (post) => {
    if (!post?.foodName) return;
    handleQuickAddMeal({
      name: post.foodName,
      grams: post.grams || 250,
      kcal: post.kcal,
      protein: post.protein,
      carbs: post.carbs,
      fat: post.fat,
      source: 'manual',
      imageUrl: post.imageUrl,
      fallbackGradient: post.bgGradient,
    });
  };

  const handleToggleSaveArticle = (articleId) => {
    if (!articleId) return;
    const isSaved = savedArticleIds.includes(articleId);
    setSavedArticleIds((prev) =>
      isSaved ? prev.filter((id) => id !== articleId) : [articleId, ...prev]
    );
    showToast(isSaved ? 'Removed from Saved' : 'Saved story to Library', isSaved ? 'default' : 'amber');
  };

  const handleToggleLike = (postId) => {
    setFeedPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleDoubleTapLike = (postId) => {
    setHeartBurstPostId(postId);
    setTimeout(() => setHeartBurstPostId((curr) => (curr === postId ? null : curr)), 700);
    setFeedPosts((prev) =>
      prev.map((p) =>
        p.id === postId && !p.liked ? { ...p, liked: true, likes: p.likes + 1 } : p
      )
    );
  };

  const handleToggleBookmark = (postId) => {
    setFeedPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, bookmarked: !p.bookmarked } : p))
    );
  };

  const handleSpinWheel = () => {
    if (isSpinningWheel) return;
    setIsSpinningWheel(true);
    setLastWonPrize(null);

    const prizeIdx = Math.floor(Math.random() * WHEEL_PRIZES.length);
    const sliceAngle = 360 / WHEEL_PRIZES.length;
    const targetRotation = wheelRotation + 1440 + (360 - prizeIdx * sliceAngle - sliceAngle / 2);
    setWheelRotation(targetRotation);

    setTimeout(() => {
      const won = WHEEL_PRIZES[prizeIdx].label;
      setIsSpinningWheel(false);
      setLastWonPrize(won);
      setWonPrizes((prev) => [{ id: Date.now(), prize: won, day: streakDays }, ...prev]);
      if (won.includes('+5 Free AI Scans')) {
        setScansLeft((prev) => prev + 5);
      }
      showToast(`Unlocked: ${won}`, 'amber');
    }, 3400);
  };

  const handleRecalculateBmr = (e) => {
    e.preventDefault();
    const newTarget = computeBmrTarget(profile);
    setProfile((prev) => ({ ...prev, baseTarget: newTarget }));
    setActiveTab('dashboard');
  };

  const handleCompleteOnboarding = (draftProfile) => {
    const merged = {
      ...profile,
      ...draftProfile,
      age: Number(draftProfile.age) || 22,
      height: Number(draftProfile.height) || 178,
      weight: Number(draftProfile.weight) || 78,
      targetWeight: Number(draftProfile.targetWeight) || 73,
      activity: Number(draftProfile.activity) || 1.55,
    };
    const baseTarget = computeBmrTarget(merged);
    setProfile({
      ...merged,
      startWeight: Number(merged.startWeight) || merged.weight,
      baseTarget,
    });
    localStorage.setItem('tyb_onboarded', '1');
    setIsOnboardingOpen(false);
    setActiveTab('dashboard');
  };

  const handleSkipOnboarding = () => {
    localStorage.setItem('tyb_onboarded', '1');
    setIsOnboardingOpen(false);
  };

  return (
    <div
      className={`app-root ${settings.darkMode ? 'theme-dark' : 'theme-light'} palette-${activePalette.id}`}
    >
      <div className="live-backdrop" aria-hidden="true">
        <span className="live-orb orb-1" />
        <span className="live-orb orb-2" />
        <span className="live-orb orb-3" />
        <span className="live-vignette" />
      </div>

      <div className="island-toast-host" aria-live="polite">
        {toast && (
          <div
            key={toast.id}
            className={`island-toast tone-${toast.tone} ${toast.action ? 'interactive' : ''}`}
            role="status"
          >
            <span className="island-toast-icon" aria-hidden="true">
              <CheckCircleIcon size={14} />
            </span>
            <span className="island-toast-msg">{toast.message}</span>
            {toast.action && (
              <button
                type="button"
                className="island-toast-action"
                onClick={() => {
                  const fn = toast.action.onClick;
                  if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
                  setToast(null);
                  fn?.();
                }}
              >
                {toast.action.label}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="app-container">
        <TopBar
          paletteRef={paletteRef}
          isPaletteOpen={isPaletteOpen}
          setIsPaletteOpen={setIsPaletteOpen}
          settings={settings}
          setSettings={setSettings}
          currentPalettes={currentPalettes}
          activePalette={activePalette}
          onSelectPalette={handleSelectPalette}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {showIosGuide && (
          <div className="ios-pwa-banner">
            <span>
              Install on iPhone: tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>.
            </span>
            <button
              type="button"
              className="ios-pwa-close"
              aria-label="Dismiss install tip"
              onClick={() => {
                localStorage.setItem('tyb_ios_guide_dismissed', '1');
                setShowIosGuide(false);
              }}
            >
              <CloseIcon size={14} />
            </button>
          </div>
        )}

        <main className="app-main" key={activeTab}>
          {activeTab === 'dashboard' && (
            <DashboardView
              greeting={greeting}
              todayStr={todayStr}
              todayLabel={todayLabel}
              compactDateLabel={compactDateLabel}
              weekDays={weekDays}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              futureWeeks={futureWeeks}
              setFutureWeeks={setFutureWeeks}
              streakDays={streakDays}
              isWheelUnlocked={isWheelUnlocked}
              scansLeft={scansLeft}
              metrics={metrics}
              profile={profile}
              todayMeals={activeDayMeals}
              bodyViewMode={bodyViewMode}
              setBodyViewMode={setBodyViewMode}
              hideNumbers={settings.hideNumbers}
              mask={mask}
              onOpenWheel={() => setIsWheelOpen(true)}
              onOpenMetric={(metricKey) => setActiveMetric(metricKey)}
              onOpenBodyProgress={() => setActiveTab('body')}
              onOpenScan={() => openMealModal('scan', false)}
              onOpenManual={() => openMealModal('manual', false)}
              onDeleteMeal={handleDeleteMeal}
              onOpenHistory={() => setActiveTab('history')}
              hydration={hydration}
              effectiveHydrationMl={effectiveHydrationMl}
              waterMl={hydration.waterMl}
              waterTargetMl={waterTargetMl}
              onAdjustDrink={handleAdjustDrink}
              onAddWater={() => handleAdjustDrink('water', 1)}
              onRemoveWater={() => handleAdjustDrink('water', -1)}
            />
          )}

          {activeTab === 'body' && (
            <BodyProgressView
              metrics={metrics}
              profile={profile}
              bodyViewMode={bodyViewMode}
              setBodyViewMode={setBodyViewMode}
              hideNumbers={settings.hideNumbers}
              mask={mask}
              weightLog={weightLog}
              dailyCalories={replayStats.dailyCalories}
              activeBurnKcal={activeBurnKcal}
              onLogWeight={handleLogWeight}
              onAdjustBurn={handleAdjustBurn}
              onOpenReplay={() => setIsReplayOpen(true)}
              onBack={() => setActiveTab('dashboard')}
            />
          )}

          {activeTab === 'history' && (
            <HistoryView
              meals={meals}
              todayStr={todayStr}
              mask={mask}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onQuickAddMeal={handleQuickAddMeal}
              onDeleteMeal={handleDeleteMeal}
              onEditMeal={handleStartEditMeal}
              onOpenReplay={() => setIsReplayOpen(true)}
              onOpenManual={() => openMealModal('manual', false)}
              onOpenScan={() => openMealModal('scan', false)}
            />
          )}

          {activeTab === 'feed' && (
            <FeedView
              feedPosts={feedPosts}
              seenStories={seenStories}
              heartBurstPostId={heartBurstPostId}
              onOpenStory={(story) => {
                setActiveStory(story);
                setSeenStories((prev) => ({ ...prev, [story.id]: true }));
              }}
              onShareScan={() => openMealModal('scan', true)}
              onToggleLike={handleToggleLike}
              onDoubleTapLike={handleDoubleTapLike}
              onToggleBookmark={handleToggleBookmark}
              onLogFeedPost={handleLogFeedPost}
              onOpenComments={(postId) => setActiveCommentsPostId(postId)}
            />
          )}

          {activeTab === 'magazines' && (
            <MagazinesView
              category={magCategory}
              setCategory={setMagCategory}
              savedArticleIds={savedArticleIds}
              onToggleSaveArticle={handleToggleSaveArticle}
              onOpenArticle={(article) => setActiveArticle(article)}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              profile={profile}
              setProfile={setProfile}
              currentBmi={metrics.currentBmi}
              mask={mask}
              onSubmit={handleRecalculateBmr}
              onOpenOnboarding={() => setIsOnboardingOpen(true)}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              setSettings={setSettings}
              wonPrizes={wonPrizes}
              onExport={(fmt) => exportUserData(fmt, { profile, streakDays, wonPrizes, meals })}
            />
          )}
        </main>

        <button
          type="button"
          className={`spring-fab ${isDraggingFab ? 'dragging' : ''}`}
          style={{
            transform: `translate3d(${fabOffset.x}px, ${fabOffset.y}px, 0) scale(${
              isDraggingFab ? 1.07 : 1
            })`,
          }}
          onPointerDown={handleFabPointerDown}
          onClick={handleFabClick}
          aria-label="Log or scan meal"
          title="Tap to log meal · Drag anywhere"
        >
          <PlusIcon size={24} />
        </button>

        <div className="floating-nav-wrap">
          <nav className="floating-nav-pill liquid-dock" aria-label="Main navigation">
            <button
              type="button"
              className={`nav-tab ${activeTab === 'dashboard' || activeTab === 'body' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
              aria-label="Home"
              title="Home"
            >
              <HomeTabIcon active={activeTab === 'dashboard' || activeTab === 'body'} size={22} />
            </button>

            <button
              type="button"
              className={`nav-tab ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
              aria-label="History"
              title="History"
            >
              <HistoryTabIcon active={activeTab === 'history'} size={22} />
            </button>

            <button
              type="button"
              className={`nav-tab ${activeTab === 'feed' ? 'active' : ''}`}
              onClick={() => setActiveTab('feed')}
              aria-label="Feed"
              title="Feed"
            >
              <FeedTabIcon active={activeTab === 'feed'} size={22} />
            </button>

            <button
              type="button"
              className={`nav-tab ${activeTab === 'magazines' ? 'active' : ''}`}
              onClick={() => setActiveTab('magazines')}
              aria-label="Journal"
              title="Journal"
            >
              <MagazineTabIcon active={activeTab === 'magazines'} size={22} />
            </button>
          </nav>
        </div>

        <ScanModal
          isOpen={isModalOpen}
          onClose={() => {
            if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
            setIsScanning(false);
            setScanStageData(null);
            setEditingMealId(null);
            setIsModalOpen(false);
          }}
          isEditing={editingMealId !== null}
          modalMode={modalMode}
          setModalMode={setModalMode}
          scansLeft={scansLeft}
          isScanning={isScanning}
          scanStageData={scanStageData}
          previewItem={previewItem}
          setPreviewItem={setPreviewItem}
          computedPreview={computedPreview}
          shareToFeed={shareToFeed}
          setShareToFeed={setShareToFeed}
          todayMeals={activeDayMeals}
          favorites={favorites}
          smartSuggestions={smartSuggestions}
          mask={mask}
          onToggleFavorite={handleToggleFavorite}
          onQuickAddMeal={handleQuickAddMeal}
          onDeleteMeal={handleDeleteMeal}
          onPhotoUpload={handlePhotoUpload}
          onDemoScan={handleDemoScan}
          onCreateCustomMeal={handleCreateCustomMeal}
          onConfirmMeal={handleConfirmMeal}
        />

        <MetricDetailModal
          metricKey={activeMetric}
          onClose={() => setActiveMetric(null)}
          metrics={metrics}
          todayMeals={activeDayMeals}
          smartSuggestions={smartSuggestions}
          mask={mask}
          hideNumbers={settings.hideNumbers}
          onQuickAddMeal={(item) => {
            handleQuickAddMeal(item);
            setActiveMetric(null);
          }}
          onLogMeal={() => {
            setActiveMetric(null);
            openMealModal('scan', false);
          }}
        />

        <ReplayModal
          isOpen={isReplayOpen}
          onClose={() => setIsReplayOpen(false)}
          replayStats={replayStats}
          profile={profile}
          metrics={metrics}
          mask={mask}
          hideNumbers={settings.hideNumbers}
        />

        <CommentsModal
          post={activeCommentsPost}
          onClose={() => setActiveCommentsPostId(null)}
          onAddComment={handleAddComment}
        />

        <OnboardingModal
          isOpen={isOnboardingOpen}
          profile={profile}
          onComplete={handleCompleteOnboarding}
          onSkip={handleSkipOnboarding}
        />

        <WheelModal
          isOpen={isWheelOpen}
          onClose={() => setIsWheelOpen(false)}
          streakDays={streakDays}
          isWheelUnlocked={isWheelUnlocked}
          wheelRotation={wheelRotation}
          isSpinningWheel={isSpinningWheel}
          lastWonPrize={lastWonPrize}
          onSpinWheel={handleSpinWheel}
        />

        <StoryModal
          story={activeStory}
          onClose={() => setActiveStory(null)}
          onScanNow={() => {
            setActiveStory(null);
            openMealModal('scan', true);
          }}
        />

        <ArticleReaderModal
          article={activeArticle}
          isSaved={Boolean(activeArticle && savedArticleIds.includes(activeArticle.id))}
          onToggleSave={handleToggleSaveArticle}
          onClose={() => setActiveArticle(null)}
        />
      </div>
    </div>
  );
}

export default App;
