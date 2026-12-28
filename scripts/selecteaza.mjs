// Curatează un set de exerciții uzuale de sală din free-exercise-db.
// Caută după nume exact/parțial și raportează ce lipsește, ca să nu rămână găuri.
import fs from 'node:fs';

const toate = JSON.parse(fs.readFileSync('scripts/sursa-exercitii.json', 'utf8'));

const cauta = (termen) => {
  const t = termen.toLowerCase();
  const exact = toate.find((e) => e.nume.toLowerCase() === t);
  if (exact) return exact;
  const potriviri = toate.filter((e) => e.nume.toLowerCase().includes(t));
  potriviri.sort((a, b) => a.nume.length - b.nume.length);
  return potriviri[0] ?? null;
};

// grupa -> [nume englez de căutat]
const DORITE = {
  piept: [
    'Barbell Bench Press - Medium Grip', 'Incline Dumbbell Press', 'Dumbbell Bench Press',
    'Decline Dumbbell Bench Press', 'Chest Press', 'Cable Crossover', 'Dumbbell Flyes',
    'Pushups', 'Incline Push-Up', 'Dips - Chest Version', 'Machine Bench Press',
    'Barbell Incline Bench Press - Medium Grip', 'Butterfly', 'Decline Barbell Bench Press',
  ],
  spate: [
    'Pullups', 'Wide-Grip Lat Pulldown', 'Bent Over Barbell Row', 'One-Arm Dumbbell Row',
    'Seated Cable Rows', 'T-Bar Row', 'Chin-Up', 'Close-Grip Front Lat Pulldown',
    'Straight-Arm Pulldown', 'Inverted Row', 'Reverse Grip Bent-Over Row', 'Rope Straight-Arm Pulldown',
  ],
  umeri: [
    'Standing Military Press', 'Dumbbell Shoulder Press', 'Side Lateral Raise',
    'Front Dumbbell Raise', 'Reverse Flyes', 'Arnold Dumbbell Press', 'Upright Barbell Row',
    'Standing Dumbbell Upright Row', 'Face Pull', 'Machine Shoulder (Military) Press',
    'Seated Dumbbell Press', 'Cable Rear Delt Fly',
  ],
  biceps: [
    'Barbell Curl', 'Dumbbell Alternate Bicep Curl', 'Hammer Curls', 'Preacher Curl',
    'Concentration Curls', 'Cable Curl', 'Incline Dumbbell Curl', 'EZ-Bar Curl',
    'Spider Curl', 'Reverse Barbell Curl',
  ],
  triceps: [
    'Triceps Pushdown', 'Lying Triceps Press', 'Dips - Triceps Version',
    'Standing Dumbbell Triceps Extension', 'Close-Grip Barbell Bench Press',
    'Bench Dips', 'Cable Rope Overhead Triceps Extension', 'Triceps Overhead Extension with Rope',
    'Tricep Dumbbell Kickback', 'Body-Up',
  ],
  antebrate: [
    'Wrist Roller', 'Palms-Down Wrist Curl Over A Bench', 'Palms-Up Barbell Wrist Curl Over A Bench',
    "Farmer's Walk", 'Cable Wrist Curl', 'Plate Pinch', 'Finger Curls',
    'Standing Palms-Up Barbell Behind The Back Wrist Curl',
  ],
  abdomen: [
    'Crunches', 'Plank', 'Hanging Leg Raise', 'Russian Twist', 'Air Bike',
    'Cable Crunch', 'Decline Crunch', 'Mountain Climber', 'Side Bridge',
    'Flat Bench Lying Leg Raise', 'Ab Roller', 'Sit-Up', 'Cross-Body Crunch',
  ],
  trapez: [
    'Dumbbell Shrug', 'Barbell Shrug', 'Cable Shrugs', 'Upright Cable Row',
    'Leverage Shrug', 'Scapular Pull-Up', 'Clean Shrug',
  ],
  lombari: [
    'Hyperextensions (Back Extensions)', 'Good Morning', 'Superman',
    'Romanian Deadlift', 'Barbell Deadlift', 'Back Extension',
  ],
  fesieri: [
    'Barbell Hip Thrust', 'Glute Bridge', 'Bodyweight Walking Lunge', 'Step-up with Knee Raise',
    'Butt Lift (Bridge)', 'Kettlebell Thruster', 'One Leg Barbell Squat',
    'Flutter Kicks', 'Hip Lift with Band',
  ],
  cvadricepsi: [
    'Barbell Full Squat', 'Leg Press', 'Front Barbell Squat', 'Dumbbell Lunges',
    'Leg Extensions', 'Bulgarian Split Squat', 'Hack Squat', 'Goblet Squat',
    'Bodyweight Squat', 'Smith Machine Squat', 'Box Squat',
    'Barbell Side Split Squat', 'Split Squat with Dumbbells', 'Freehand Jump Squat',
  ],
  femurali: [
    'Lying Leg Curls', 'Seated Leg Curl', 'Stiff-Legged Barbell Deadlift',
    'Romanian Deadlift from Deficit', 'Glute Ham Raise', 'Stiff-Legged Dumbbell Deadlift',
  ],
  gambe: [
    'Standing Calf Raises', 'Seated Calf Raise', 'Calf Press On The Leg Press Machine',
    'Donkey Calf Raises', 'Standing Dumbbell Calf Raise', 'Smith Machine Calf Raise',
  ],
  cardio: [
    'Rope Jumping', 'Rowing, Stationary', 'Stairmaster', 'Elliptical Trainer',
    'Bicycling, Stationary', 'Running, Treadmill', 'Walking, Treadmill', 'Step Mill',
    'Knee Tuck Jump', 'Frog Hops',
  ],
  mobilitate: [
    'Hamstring Stretch', 'Cat Stretch', "Child's Pose", 'All Fours Quad Stretch',
    'Chin To Chest Stretch', 'Groin and Back Stretch', 'Calf Stretch Hands Against Wall',
    'Ankle On The Knee', 'Chest And Front Of Shoulder Stretch', 'Elbows Back',
  ],
  incalzire: [
    'Arm Circles', 'Dynamic Back Stretch', 'Dynamic Chest Stretch', 'Elbow Circles',
    'Ankle Circles', 'Wrist Circles', 'Front Leg Raises', 'Groiners',
    'Fast Skipping', 'Double Leg Butt Kick',
  ],
};

const ales = new Map();
const lipsa = [];

for (const [grupa, nume] of Object.entries(DORITE)) {
  for (const n of nume) {
    const e = cauta(n);
    if (!e) {
      lipsa.push(`${grupa}: ${n}`);
      continue;
    }
    if (ales.has(e.id)) continue;
    ales.set(e.id, { ...e, grupa });
  }
}

const iesire = [...ales.values()].map((e) => ({
  id: e.id,
  grupa: e.grupa,
  numeEn: e.nume,
  echipament: e.echipament,
  nivel: e.nivel,
  mecanica: e.mecanica,
  muschiPrimari: e.muschiPrimari,
  muschiSecundari: e.muschiSecundari,
  poze: e.poze,
  pasiEn: e.pasi,
}));

fs.writeFileSync('scripts/selectie.json', JSON.stringify(iesire, null, 1));

const peGrupa = {};
for (const e of iesire) peGrupa[e.grupa] = (peGrupa[e.grupa] ?? 0) + 1;

console.log('selectate:', iesire.length);
console.log(JSON.stringify(peGrupa, null, 1));
console.log('fara poze:', iesire.filter((e) => e.poze.length < 2).length);
if (lipsa.length) console.log('LIPSA:\n' + lipsa.join('\n'));
