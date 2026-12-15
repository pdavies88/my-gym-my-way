/**
 * The published sources behind the app's health and training guidance. App Store guideline 1.4.1
 * asks apps to disclose the data and methods behind health information and to remind people to see
 * a doctor. Every link was opened and its title checked on December 14, 2026. Keep this list in
 * step with lib/bmi.ts, lib/cardio.ts (EFFORT_GUIDE), lib/progress.ts, lib/program.ts and
 * lib/challenges.ts.
 */

export type Source = { title: string; publisher: string; url: string };

export type Method = { topic: string; summary: string; sources: Source[] };

const WHO_BMI: Source = {
  title: 'Body mass index (BMI)',
  publisher: 'World Health Organization',
  url: 'https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index',
};

const CDC_BMI: Source = {
  title: 'Adult BMI Categories',
  publisher: 'Centers for Disease Control and Prevention',
  url: 'https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html',
};

const CDC_INTENSITY: Source = {
  title: 'How to Measure Physical Activity Intensity',
  publisher: 'Centers for Disease Control and Prevention',
  url: 'https://www.cdc.gov/physical-activity-basics/measuring/index.html',
};

const AHA_HEART_RATE: Source = {
  title: 'Target Heart Rates Chart',
  publisher: 'American Heart Association',
  url: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates',
};

const TANAKA: Source = {
  title: 'Age-predicted maximal heart rate revisited (2001)',
  publisher: 'Tanaka H, et al. Journal of the American College of Cardiology, via PubMed',
  url: 'https://pubmed.ncbi.nlm.nih.gov/11153730/',
};

const ACSM_PROGRESSION: Source = {
  title: 'Progression models in resistance training for healthy adults (2009)',
  publisher: 'American College of Sports Medicine position stand. Medicine & Science in Sports & Exercise, via PubMed',
  url: 'https://pubmed.ncbi.nlm.nih.gov/19204579/',
};

const ACSM_QUANTITY: Source = {
  title: 'Quantity and quality of exercise for developing and maintaining fitness in healthy adults (2011)',
  publisher: 'Garber CE, et al. ACSM position stand. Medicine & Science in Sports & Exercise, via PubMed',
  url: 'https://pubmed.ncbi.nlm.nih.gov/21694556/',
};

const CDC_ADULTS: Source = {
  title: 'Adult Activity: An Overview',
  publisher: 'Centers for Disease Control and Prevention',
  url: 'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html',
};

const WHO_ACTIVITY: Source = {
  title: 'Physical activity fact sheet',
  publisher: 'World Health Organization',
  url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
};

const TABATA: Source = {
  title:
    'Effects of moderate-intensity endurance and high-intensity intermittent training on anaerobic capacity and VO2max (1996)',
  publisher: 'Tabata I, et al. Medicine & Science in Sports & Exercise, via PubMed',
  url: 'https://pubmed.ncbi.nlm.nih.gov/8897392/',
};

const AHA_WARM_UP: Source = {
  title: 'Warm Up, Cool Down',
  publisher: 'American Heart Association',
  url: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down',
};

const CDC_WATER: Source = {
  title: 'About Water and Healthier Drinks',
  publisher: 'Centers for Disease Control and Prevention',
  url: 'https://www.cdc.gov/healthy-weight-growth/water-healthy-drinks/index.html',
};

const PAR_Q: Source = {
  title: 'PAR-Q+: the international standard for pre-participation screening',
  publisher: 'PAR-Q+ Collaboration',
  url: 'https://eparmedx.com/',
};

export const METHODS: Method[] = [
  {
    topic: 'Before you start',
    summary:
      'Check with a doctor before you start a new exercise program or challenge, especially if you have a heart condition, high blood pressure, diabetes, an injury, or are pregnant. The PAR-Q+ is a short questionnaire that shows whether you should get advice first. Stop and get help if you feel chest pain or pressure, dizziness, or unusual shortness of breath.',
    sources: [PAR_Q, ACSM_QUANTITY],
  },
  {
    topic: 'How hard to go',
    summary:
      'Guided sessions describe effort with the talk test. Easy means you can hold a conversation. Moderate means you can talk in short sentences. Hard means you can say only a few words at a time. All out is your hardest safe effort, held only for a short interval. The timer also shows a 1–10 effort score, a simple version of the rate of perceived exertion scale.',
    sources: [CDC_INTENSITY, ACSM_QUANTITY],
  },
  {
    topic: 'Heart rate zones',
    summary:
      'The heart rates in guided sessions are a percent of your maximum heart rate, estimated as 220 minus your age. This estimate is rough: your real maximum can be quite a bit higher or lower, and research suggests 208 minus 0.7 times your age is closer for many adults. The American Heart Association puts moderate effort at about 50–70% of maximum and vigorous effort at about 70–85%. The app never measures your heart rate. If you take medicine that changes your heart rate, such as a beta blocker, go by the talk test instead and ask your doctor about safe limits.',
    sources: [AHA_HEART_RATE, TANAKA],
  },
  {
    topic: 'Set suggestions',
    summary:
      'The set logger uses double progression. You add reps until every set reaches the top of the rep range, then the app suggests the smallest usual weight step (2.5 kg or 5 lb) and the bottom of the range again. The ACSM suggests adding about 2–10% load once you can do 1–2 reps more than the target. Only add weight when your form stays good.',
    sources: [ACSM_PROGRESSION],
  },
  {
    topic: '4-week program',
    summary:
      'The same workouts repeat each week so you can add a little reps or weight over time, and the last week has fewer sets so your body can recover. Planned changes in training volume, including lighter periods, are part of the ACSM progression models. Each program trains every major muscle group 2 or more days a week.',
    sources: [ACSM_PROGRESSION, CDC_ADULTS],
  },
  {
    topic: 'How much to train',
    summary:
      'Adults should aim for at least 150 minutes of moderate activity or 75 minutes of vigorous activity a week, plus muscle strengthening on 2 or more days. Challenge goals such as 45 minutes a day go beyond this minimum. Scale them to what is safe for you, and rest when you are sick or hurt.',
    sources: [CDC_ADULTS, WHO_ACTIVITY],
  },
  {
    topic: 'Tabata intervals',
    summary:
      'Tabata intervals come from a 1996 study: 20 seconds of very hard work and 10 seconds off, for 8 rounds. The app keeps you moving gently in the 10 seconds. The study tested trained young men on an exercise bike, so treat "all out" as your own hardest safe effort, and choose an easier session if you are new to exercise.',
    sources: [TABATA],
  },
  {
    topic: 'Warm-up, cool-down and stretching',
    summary:
      'Sessions start with an easier warm-up and end with a cool-down. Stretches should feel like a gentle pull, never pain. Hold them still instead of bouncing, and breathe slowly.',
    sources: [AHA_WARM_UP],
  },
  {
    topic: 'Drinking water',
    summary:
      'The challenge water task has no fixed amount, because needs differ with age, size, activity, heat and health. Drink your usual amount, more when you sweat, and ask your doctor if you have a condition that limits fluids.',
    sources: [CDC_WATER],
  },
  {
    topic: 'BMI',
    summary:
      'BMI is your weight in kilograms divided by your height in meters squared. The categories are the WHO adult ranges: under 18.5 is underweight, 18.5 to 24.9 is a healthy range, 25 to 29.9 is overweight, and 30 or more is obesity. BMI is a rough screening number for adults 18 and over. It does not measure body fat and does not account for muscle, age, sex or ethnicity.',
    sources: [WHO_BMI, CDC_BMI],
  },
];
