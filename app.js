const $=id=>document.getElementById(id), $$=s=>[...document.querySelectorAll(s)];
const escapeHtml=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store=(k,v)=>localStorage.setItem('jc_'+k,JSON.stringify(v)), load=(k,d)=>{try{return JSON.parse(localStorage.getItem('jc_'+k))??d}catch{return d}};
const state={profile:load('profile',{name:'',age:'',sex:'',height:71,activity:'moderate',primaryGoal:'fat-loss',goalWeight:230,goalBf:'',weeklyChange:-1,workoutDays:4,steps:8000,calories:2000,protein:180,carbs:200,fat:65,fiber:30,waterGoal:128,effort:'rpe',rest:120,warmups:true,autoRest:false,autoSave:true,units:'imperial',appearance:'system',notifications:{workout:false,meals:false,water:false,weighin:false,weekly:false},coach:{style:'balanced',frequency:'daily',workouts:true,nutrition:true,recovery:true,weight:true}}),programs:load('programs',[]),activeProgram:load('activeProgram',null),meals:load('meals',Array.from({length:5},(_,i)=>({name:`Meal ${i+1}`,foods:[]}))),water:load('water',0),waterHistory:load('waterHistory',[]),checkins:load('checkins',[]),builder:[],session:load('session',null),favorites:load('favorites',[]),charts:{}};
const exercises=[
["Barbell Bench Press", "Chest", "Barbell"],
["Paused Barbell Bench Press", "Chest", "Barbell"],
["Close-Grip Barbell Bench Press", "Chest", "Barbell"],
["Wide-Grip Barbell Bench Press", "Chest", "Barbell"],
["Spoto Press", "Chest", "Barbell"],
["Floor Press", "Chest", "Barbell"],
["Incline Barbell Bench Press", "Chest", "Barbell"],
["Low-Incline Barbell Bench Press", "Chest", "Barbell"],
["High-Incline Barbell Bench Press", "Chest", "Barbell"],
["Decline Barbell Bench Press", "Chest", "Barbell"],
["Guillotine Press", "Chest", "Barbell"],
["Reverse-Grip Bench Press", "Chest", "Barbell"],
["Board Press", "Chest", "Barbell"],
["Pin Press", "Chest", "Barbell"],
["Larsen Press", "Chest", "Barbell"],
["Feet-Up Bench Press", "Chest", "Barbell"],
["Tempo Bench Press", "Chest", "Barbell"],
["Banded Bench Press", "Chest", "Barbell"],
["Chain Bench Press", "Chest", "Barbell"],
["Dumbbell Bench Press", "Chest", "Dumbbell"],
["Neutral-Grip Dumbbell Bench Press", "Chest", "Dumbbell"],
["Alternating Dumbbell Bench Press", "Chest", "Dumbbell"],
["Single-Arm Dumbbell Bench Press", "Chest", "Dumbbell"],
["Incline Dumbbell Bench Press", "Chest", "Dumbbell"],
["Low-Incline Dumbbell Bench Press", "Chest", "Dumbbell"],
["Decline Dumbbell Bench Press", "Chest", "Dumbbell"],
["Dumbbell Floor Press", "Chest", "Dumbbell"],
["Dumbbell Squeeze Press", "Chest", "Dumbbell"],
["Crush-Grip Dumbbell Press", "Chest", "Dumbbell"],
["Dumbbell Fly", "Chest", "Dumbbell"],
["Incline Dumbbell Fly", "Chest", "Dumbbell"],
["Decline Dumbbell Fly", "Chest", "Dumbbell"],
["Dumbbell Pullover", "Chest", "Dumbbell"],
["Standing Cable Chest Press", "Chest", "Cable"],
["Single-Arm Cable Chest Press", "Chest", "Cable"],
["Seated Cable Chest Press", "Chest", "Cable"],
["Cable Fly", "Chest", "Cable"],
["Mid Cable Fly", "Chest", "Cable"],
["Low-to-High Cable Fly", "Chest", "Cable"],
["High-to-Low Cable Fly", "Chest", "Cable"],
["Single-Arm Cable Fly", "Chest", "Cable"],
["Cable Crossover", "Chest", "Cable"],
["Incline Cable Fly", "Chest", "Cable"],
["Lying Cable Fly", "Chest", "Cable"],
["Cable Press-Around", "Chest", "Cable"],
["Machine Chest Press", "Chest", "Machine"],
["Incline Machine Chest Press", "Chest", "Machine"],
["Decline Machine Chest Press", "Chest", "Machine"],
["Plate-Loaded Chest Press", "Chest", "Machine"],
["Iso-Lateral Chest Press", "Chest", "Machine"],
["Smith Machine Bench Press", "Chest", "Machine"],
["Smith Machine Incline Press", "Chest", "Machine"],
["Smith Machine Decline Press", "Chest", "Machine"],
["Pec Deck Fly", "Chest", "Machine"],
["Machine Fly", "Chest", "Machine"],
["Push-Up", "Chest", "Bodyweight"],
["Knee Push-Up", "Chest", "Bodyweight"],
["Incline Push-Up", "Chest", "Bodyweight"],
["Decline Push-Up", "Chest", "Bodyweight"],
["Wide Push-Up", "Chest", "Bodyweight"],
["Close-Grip Push-Up", "Chest", "Bodyweight"],
["Diamond Push-Up", "Chest", "Bodyweight"],
["Deficit Push-Up", "Chest", "Bodyweight"],
["Paused Push-Up", "Chest", "Bodyweight"],
["Tempo Push-Up", "Chest", "Bodyweight"],
["Hand-Release Push-Up", "Chest", "Bodyweight"],
["Archer Push-Up", "Chest", "Bodyweight"],
["One-Arm Push-Up", "Chest", "Bodyweight"],
["Ring Push-Up", "Chest", "Bodyweight"],
["Weighted Push-Up", "Chest", "Bodyweight"],
["Banded Push-Up", "Chest", "Bodyweight"],
["Chest Dip", "Chest", "Bodyweight"],
["Ring Dip", "Chest", "Bodyweight"],
["Barbell Bent-Over Row", "Back", "Barbell"],
["Pendlay Row", "Back", "Barbell"],
["Yates Row", "Back", "Barbell"],
["Underhand Barbell Row", "Back", "Barbell"],
["Wide-Grip Barbell Row", "Back", "Barbell"],
["Snatch-Grip Barbell Row", "Back", "Barbell"],
["T-Bar Row", "Back", "Barbell"],
["Landmine Row", "Back", "Barbell"],
["Meadows Row", "Back", "Barbell"],
["Seal Row", "Back", "Barbell"],
["Chest-Supported Barbell Row", "Back", "Barbell"],
["Barbell Pullover", "Back", "Barbell"],
["Rack Pull", "Back", "Barbell"],
["Snatch-Grip Rack Pull", "Back", "Barbell"],
["One-Arm Dumbbell Row", "Back", "Dumbbell"],
["Two-Arm Dumbbell Row", "Back", "Dumbbell"],
["Chest-Supported Dumbbell Row", "Back", "Dumbbell"],
["Incline Dumbbell Row", "Back", "Dumbbell"],
["Dumbbell Seal Row", "Back", "Dumbbell"],
["Kroc Row", "Back", "Dumbbell"],
["Renegade Row", "Back", "Dumbbell"],
["Dumbbell Pullover", "Back", "Dumbbell"],
["Dumbbell Shrug Row", "Back", "Dumbbell"],
["Elbow-Out Dumbbell Row", "Back", "Dumbbell"],
["Lat Pulldown", "Back", "Cable"],
["Wide-Grip Lat Pulldown", "Back", "Cable"],
["Close-Grip Lat Pulldown", "Back", "Cable"],
["Neutral-Grip Lat Pulldown", "Back", "Cable"],
["Underhand Lat Pulldown", "Back", "Cable"],
["Single-Arm Lat Pulldown", "Back", "Cable"],
["Half-Kneeling Lat Pulldown", "Back", "Cable"],
["Kneeling Lat Pulldown", "Back", "Cable"],
["Seated Cable Row", "Back", "Cable"],
["Wide-Grip Cable Row", "Back", "Cable"],
["Close-Grip Cable Row", "Back", "Cable"],
["Single-Arm Cable Row", "Back", "Cable"],
["High Cable Row", "Back", "Cable"],
["Low Cable Row", "Back", "Cable"],
["Rope Cable Row", "Back", "Cable"],
["Straight-Arm Pulldown", "Back", "Cable"],
["Single-Arm Straight-Arm Pulldown", "Back", "Cable"],
["Cable Pullover", "Back", "Cable"],
["Face Pull Row", "Back", "Cable"],
["Machine Row", "Back", "Machine"],
["Chest-Supported Machine Row", "Back", "Machine"],
["Iso-Lateral Row", "Back", "Machine"],
["High Row Machine", "Back", "Machine"],
["Low Row Machine", "Back", "Machine"],
["Plate-Loaded Row", "Back", "Machine"],
["Machine Pullover", "Back", "Machine"],
["Assisted Pull-Up", "Back", "Machine"],
["Assisted Chin-Up", "Back", "Machine"],
["Pull-Up", "Back", "Bodyweight"],
["Chin-Up", "Back", "Bodyweight"],
["Neutral-Grip Pull-Up", "Back", "Bodyweight"],
["Wide-Grip Pull-Up", "Back", "Bodyweight"],
["Close-Grip Pull-Up", "Back", "Bodyweight"],
["Commando Pull-Up", "Back", "Bodyweight"],
["Sternum Pull-Up", "Back", "Bodyweight"],
["Chest-to-Bar Pull-Up", "Back", "Bodyweight"],
["L-Sit Pull-Up", "Back", "Bodyweight"],
["Archer Pull-Up", "Back", "Bodyweight"],
["Typewriter Pull-Up", "Back", "Bodyweight"],
["Weighted Pull-Up", "Back", "Bodyweight"],
["Weighted Chin-Up", "Back", "Bodyweight"],
["Band-Assisted Pull-Up", "Back", "Bodyweight"],
["Scapular Pull-Up", "Back", "Bodyweight"],
["Inverted Row", "Back", "Bodyweight"],
["Feet-Elevated Inverted Row", "Back", "Bodyweight"],
["Ring Row", "Back", "Bodyweight"],
["Towel Pull-Up", "Back", "Bodyweight"],
["Back Squat", "Quads", "Barbell"],
["High-Bar Back Squat", "Quads", "Barbell"],
["Low-Bar Back Squat", "Quads", "Barbell"],
["Front Squat", "Quads", "Barbell"],
["Paused Back Squat", "Quads", "Barbell"],
["Paused Front Squat", "Quads", "Barbell"],
["Tempo Back Squat", "Quads", "Barbell"],
["Box Squat", "Quads", "Barbell"],
["Pin Squat", "Quads", "Barbell"],
["Anderson Squat", "Quads", "Barbell"],
["Zercher Squat", "Quads", "Barbell"],
["Safety Bar Squat", "Quads", "Barbell"],
["Overhead Squat", "Quads", "Barbell"],
["Cyclist Squat", "Quads", "Barbell"],
["Heels-Elevated Squat", "Quads", "Barbell"],
["Barbell Split Squat", "Quads", "Barbell"],
["Barbell Bulgarian Split Squat", "Quads", "Barbell"],
["Front-Foot-Elevated Split Squat", "Quads", "Barbell"],
["Barbell Walking Lunge", "Quads", "Barbell"],
["Barbell Reverse Lunge", "Quads", "Barbell"],
["Goblet Squat", "Quads", "Dumbbell"],
["Heels-Elevated Goblet Squat", "Quads", "Dumbbell"],
["Dumbbell Front Squat", "Quads", "Dumbbell"],
["Dumbbell Split Squat", "Quads", "Dumbbell"],
["Dumbbell Bulgarian Split Squat", "Quads", "Dumbbell"],
["Dumbbell Walking Lunge", "Quads", "Dumbbell"],
["Dumbbell Forward Lunge", "Quads", "Dumbbell"],
["Dumbbell Reverse Lunge", "Quads", "Dumbbell"],
["Dumbbell Lateral Lunge", "Quads", "Dumbbell"],
["Dumbbell Step-Up", "Quads", "Dumbbell"],
["Dumbbell Cyclist Squat", "Quads", "Dumbbell"],
["Leg Press", "Quads", "Machine"],
["45-Degree Leg Press", "Quads", "Machine"],
["Horizontal Leg Press", "Quads", "Machine"],
["Single-Leg Press", "Quads", "Machine"],
["Hack Squat", "Quads", "Machine"],
["Reverse Hack Squat", "Quads", "Machine"],
["Pendulum Squat", "Quads", "Machine"],
["V-Squat", "Quads", "Machine"],
["Belt Squat", "Quads", "Machine"],
["Smith Machine Squat", "Quads", "Machine"],
["Smith Machine Front Squat", "Quads", "Machine"],
["Smith Machine Split Squat", "Quads", "Machine"],
["Smith Machine Bulgarian Split Squat", "Quads", "Machine"],
["Leg Extension", "Quads", "Machine"],
["Single-Leg Extension", "Quads", "Machine"],
["Sissy Squat Machine", "Quads", "Machine"],
["Bodyweight Squat", "Quads", "Bodyweight"],
["Tempo Bodyweight Squat", "Quads", "Bodyweight"],
["Wall Sit", "Quads", "Bodyweight"],
["Split Squat", "Quads", "Bodyweight"],
["Bulgarian Split Squat", "Quads", "Bodyweight"],
["Walking Lunge", "Quads", "Bodyweight"],
["Forward Lunge", "Quads", "Bodyweight"],
["Reverse Lunge", "Quads", "Bodyweight"],
["Lateral Lunge", "Quads", "Bodyweight"],
["Curtsy Lunge", "Quads", "Bodyweight"],
["Step-Up", "Quads", "Bodyweight"],
["Peterson Step-Up", "Quads", "Bodyweight"],
["Sissy Squat", "Quads", "Bodyweight"],
["Spanish Squat", "Quads", "Bodyweight"],
["Reverse Nordic Curl", "Quads", "Bodyweight"],
["Pistol Squat", "Quads", "Bodyweight"],
["Assisted Pistol Squat", "Quads", "Bodyweight"],
["Shrimp Squat", "Quads", "Bodyweight"],
["Romanian Deadlift", "Hamstrings", "Barbell"],
["Paused Romanian Deadlift", "Hamstrings", "Barbell"],
["Tempo Romanian Deadlift", "Hamstrings", "Barbell"],
["Stiff-Leg Deadlift", "Hamstrings", "Barbell"],
["Snatch-Grip Romanian Deadlift", "Hamstrings", "Barbell"],
["Deficit Romanian Deadlift", "Hamstrings", "Barbell"],
["Good Morning", "Hamstrings", "Barbell"],
["Seated Good Morning", "Hamstrings", "Barbell"],
["Safety Bar Good Morning", "Hamstrings", "Barbell"],
["Single-Leg Barbell RDL", "Hamstrings", "Barbell"],
["Dumbbell Romanian Deadlift", "Hamstrings", "Dumbbell"],
["Single-Leg Dumbbell RDL", "Hamstrings", "Dumbbell"],
["B-Stance Dumbbell RDL", "Hamstrings", "Dumbbell"],
["Dumbbell Stiff-Leg Deadlift", "Hamstrings", "Dumbbell"],
["Dumbbell Good Morning", "Hamstrings", "Dumbbell"],
["Seated Leg Curl", "Hamstrings", "Machine"],
["Lying Leg Curl", "Hamstrings", "Machine"],
["Standing Leg Curl", "Hamstrings", "Machine"],
["Single-Leg Seated Curl", "Hamstrings", "Machine"],
["Single-Leg Lying Curl", "Hamstrings", "Machine"],
["Nordic Curl Machine", "Hamstrings", "Machine"],
["Glute-Ham Raise", "Hamstrings", "Machine"],
["Reverse Hyperextension", "Hamstrings", "Machine"],
["Cable Pull-Through", "Hamstrings", "Cable"],
["Cable Romanian Deadlift", "Hamstrings", "Cable"],
["Single-Leg Cable RDL", "Hamstrings", "Cable"],
["Cable Leg Curl", "Hamstrings", "Cable"],
["Standing Cable Leg Curl", "Hamstrings", "Cable"],
["Nordic Hamstring Curl", "Hamstrings", "Bodyweight"],
["Assisted Nordic Curl", "Hamstrings", "Bodyweight"],
["Sliding Leg Curl", "Hamstrings", "Bodyweight"],
["Single-Leg Sliding Curl", "Hamstrings", "Bodyweight"],
["Swiss Ball Leg Curl", "Hamstrings", "Bodyweight"],
["Single-Leg Swiss Ball Curl", "Hamstrings", "Bodyweight"],
["Hamstring Walkout", "Hamstrings", "Bodyweight"],
["45-Degree Back Extension", "Hamstrings", "Bodyweight"],
["Single-Leg Back Extension", "Hamstrings", "Bodyweight"],
["Inchworm", "Hamstrings", "Bodyweight"],
["Barbell Hip Thrust", "Glutes", "Barbell"],
["Paused Barbell Hip Thrust", "Glutes", "Barbell"],
["Banded Barbell Hip Thrust", "Glutes", "Barbell"],
["Barbell Glute Bridge", "Glutes", "Barbell"],
["Barbell Frog Pump", "Glutes", "Barbell"],
["Sumo Deadlift", "Glutes", "Barbell"],
["Wide-Stance Back Squat", "Glutes", "Barbell"],
["Barbell Reverse Lunge", "Glutes", "Barbell"],
["Barbell Curtsy Lunge", "Glutes", "Barbell"],
["Dumbbell Hip Thrust", "Glutes", "Dumbbell"],
["Dumbbell Glute Bridge", "Glutes", "Dumbbell"],
["Dumbbell Frog Pump", "Glutes", "Dumbbell"],
["Dumbbell Sumo Squat", "Glutes", "Dumbbell"],
["Dumbbell Reverse Lunge", "Glutes", "Dumbbell"],
["Dumbbell Curtsy Lunge", "Glutes", "Dumbbell"],
["Dumbbell Step-Up", "Glutes", "Dumbbell"],
["Dumbbell Lateral Step-Up", "Glutes", "Dumbbell"],
["Cable Glute Kickback", "Glutes", "Cable"],
["Bent-Knee Cable Kickback", "Glutes", "Cable"],
["Straight-Leg Cable Kickback", "Glutes", "Cable"],
["Cable Hip Abduction", "Glutes", "Cable"],
["Cable Pull-Through", "Glutes", "Cable"],
["Cable Reverse Lunge", "Glutes", "Cable"],
["Cable Step-Up", "Glutes", "Cable"],
["Hip Thrust Machine", "Glutes", "Machine"],
["Glute Drive Machine", "Glutes", "Machine"],
["Hip Abduction Machine", "Glutes", "Machine"],
["Standing Glute Kickback Machine", "Glutes", "Machine"],
["Reverse Hyperextension", "Glutes", "Machine"],
["Smith Machine Hip Thrust", "Glutes", "Machine"],
["Smith Machine Glute Bridge", "Glutes", "Machine"],
["Glute Bridge", "Glutes", "Bodyweight"],
["Single-Leg Glute Bridge", "Glutes", "Bodyweight"],
["Elevated Glute Bridge", "Glutes", "Bodyweight"],
["Hip Thrust", "Glutes", "Bodyweight"],
["Single-Leg Hip Thrust", "Glutes", "Bodyweight"],
["Frog Pump", "Glutes", "Bodyweight"],
["Donkey Kick", "Glutes", "Bodyweight"],
["Fire Hydrant", "Glutes", "Bodyweight"],
["Clamshell", "Glutes", "Bodyweight"],
["Banded Lateral Walk", "Glutes", "Bodyweight"],
["Monster Walk", "Glutes", "Bodyweight"],
["Quadruped Hip Extension", "Glutes", "Bodyweight"],
["Standing Barbell Overhead Press", "Shoulders", "Barbell"],
["Seated Barbell Overhead Press", "Shoulders", "Barbell"],
["Push Press", "Shoulders", "Barbell"],
["Behind-the-Neck Press", "Shoulders", "Barbell"],
["Z Press", "Shoulders", "Barbell"],
["Bradford Press", "Shoulders", "Barbell"],
["Barbell Front Raise", "Shoulders", "Barbell"],
["Wide-Grip Upright Row", "Shoulders", "Barbell"],
["Barbell Upright Row", "Shoulders", "Barbell"],
["Landmine Press", "Shoulders", "Barbell"],
["Single-Arm Landmine Press", "Shoulders", "Barbell"],
["Viking Press", "Shoulders", "Barbell"],
["Dumbbell Shoulder Press", "Shoulders", "Dumbbell"],
["Seated Dumbbell Shoulder Press", "Shoulders", "Dumbbell"],
["Arnold Press", "Shoulders", "Dumbbell"],
["Alternating Dumbbell Press", "Shoulders", "Dumbbell"],
["Single-Arm Dumbbell Press", "Shoulders", "Dumbbell"],
["Dumbbell Lateral Raise", "Shoulders", "Dumbbell"],
["Seated Lateral Raise", "Shoulders", "Dumbbell"],
["Lean-Away Lateral Raise", "Shoulders", "Dumbbell"],
["Incline Lateral Raise", "Shoulders", "Dumbbell"],
["Dumbbell Front Raise", "Shoulders", "Dumbbell"],
["Alternating Front Raise", "Shoulders", "Dumbbell"],
["Rear Delt Fly", "Shoulders", "Dumbbell"],
["Chest-Supported Rear Delt Fly", "Shoulders", "Dumbbell"],
["Dumbbell Y-Raise", "Shoulders", "Dumbbell"],
["Cuban Press", "Shoulders", "Dumbbell"],
["Dumbbell High Pull", "Shoulders", "Dumbbell"],
["Cable Lateral Raise", "Shoulders", "Cable"],
["Behind-the-Back Cable Lateral Raise", "Shoulders", "Cable"],
["Cuffed Cable Lateral Raise", "Shoulders", "Cable"],
["Lean-Away Cable Lateral Raise", "Shoulders", "Cable"],
["Cable Front Raise", "Shoulders", "Cable"],
["Cable Rear Delt Fly", "Shoulders", "Cable"],
["Cross-Body Rear Delt Fly", "Shoulders", "Cable"],
["Face Pull", "Shoulders", "Cable"],
["Cable Y-Raise", "Shoulders", "Cable"],
["Cable Upright Row", "Shoulders", "Cable"],
["Single-Arm Cable Shoulder Press", "Shoulders", "Cable"],
["Machine Shoulder Press", "Shoulders", "Machine"],
["Plate-Loaded Shoulder Press", "Shoulders", "Machine"],
["Smith Machine Overhead Press", "Shoulders", "Machine"],
["Machine Lateral Raise", "Shoulders", "Machine"],
["Machine Rear Delt Fly", "Shoulders", "Machine"],
["Reverse Pec Deck", "Shoulders", "Machine"],
["Machine Front Raise", "Shoulders", "Machine"],
["Pike Push-Up", "Shoulders", "Bodyweight"],
["Feet-Elevated Pike Push-Up", "Shoulders", "Bodyweight"],
["Handstand Push-Up", "Shoulders", "Bodyweight"],
["Wall Handstand Push-Up", "Shoulders", "Bodyweight"],
["Scapular Wall Slide", "Shoulders", "Bodyweight"],
["Handstand Hold", "Shoulders", "Bodyweight"],
["Barbell Curl", "Biceps", "Barbell"],
["EZ-Bar Curl", "Biceps", "Barbell"],
["Wide-Grip Barbell Curl", "Biceps", "Barbell"],
["Close-Grip Barbell Curl", "Biceps", "Barbell"],
["Reverse Barbell Curl", "Biceps", "Barbell"],
["Drag Curl", "Biceps", "Barbell"],
["Preacher Barbell Curl", "Biceps", "Barbell"],
["Spider Barbell Curl", "Biceps", "Barbell"],
["21s Barbell Curl", "Biceps", "Barbell"],
["Dumbbell Curl", "Biceps", "Dumbbell"],
["Alternating Dumbbell Curl", "Biceps", "Dumbbell"],
["Hammer Curl", "Biceps", "Dumbbell"],
["Cross-Body Hammer Curl", "Biceps", "Dumbbell"],
["Incline Dumbbell Curl", "Biceps", "Dumbbell"],
["Bayesian-Style Incline Curl", "Biceps", "Dumbbell"],
["Concentration Curl", "Biceps", "Dumbbell"],
["Spider Dumbbell Curl", "Biceps", "Dumbbell"],
["Preacher Dumbbell Curl", "Biceps", "Dumbbell"],
["Zottman Curl", "Biceps", "Dumbbell"],
["Reverse Dumbbell Curl", "Biceps", "Dumbbell"],
["Waiter Curl", "Biceps", "Dumbbell"],
["Pinwheel Curl", "Biceps", "Dumbbell"],
["Strict Wall Curl", "Biceps", "Dumbbell"],
["Cable Curl", "Biceps", "Cable"],
["Straight-Bar Cable Curl", "Biceps", "Cable"],
["EZ-Bar Cable Curl", "Biceps", "Cable"],
["Rope Hammer Curl", "Biceps", "Cable"],
["Single-Arm Cable Curl", "Biceps", "Cable"],
["Bayesian Cable Curl", "Biceps", "Cable"],
["High Cable Curl", "Biceps", "Cable"],
["Cable Preacher Curl", "Biceps", "Cable"],
["Reverse Cable Curl", "Biceps", "Cable"],
["Behind-the-Back Cable Curl", "Biceps", "Cable"],
["Machine Preacher Curl", "Biceps", "Machine"],
["Selectorized Biceps Curl", "Biceps", "Machine"],
["Plate-Loaded Curl Machine", "Biceps", "Machine"],
["Chin-Up Curl", "Biceps", "Bodyweight"],
["Ring Curl", "Biceps", "Bodyweight"],
["Towel Curl Isometric", "Biceps", "Bodyweight"],
["Close-Grip Bench Press", "Triceps", "Barbell"],
["JM Press", "Triceps", "Barbell"],
["Barbell Skull Crusher", "Triceps", "Barbell"],
["EZ-Bar Skull Crusher", "Triceps", "Barbell"],
["Incline Skull Crusher", "Triceps", "Barbell"],
["Decline Skull Crusher", "Triceps", "Barbell"],
["Rolling Barbell Extension", "Triceps", "Barbell"],
["Barbell Overhead Triceps Extension", "Triceps", "Barbell"],
["Dumbbell Skull Crusher", "Triceps", "Dumbbell"],
["Rolling Dumbbell Extension", "Triceps", "Dumbbell"],
["Dumbbell Overhead Triceps Extension", "Triceps", "Dumbbell"],
["Single-Arm Overhead Dumbbell Extension", "Triceps", "Dumbbell"],
["Dumbbell Tate Press", "Triceps", "Dumbbell"],
["Dumbbell Kickback", "Triceps", "Dumbbell"],
["Cross-Body Dumbbell Extension", "Triceps", "Dumbbell"],
["Cable Triceps Pushdown", "Triceps", "Cable"],
["Rope Triceps Pushdown", "Triceps", "Cable"],
["Reverse-Grip Pushdown", "Triceps", "Cable"],
["Single-Arm Pushdown", "Triceps", "Cable"],
["Cross-Body Cable Extension", "Triceps", "Cable"],
["Overhead Cable Extension", "Triceps", "Cable"],
["Rope Overhead Extension", "Triceps", "Cable"],
["Single-Arm Overhead Cable Extension", "Triceps", "Cable"],
["Cable Skull Crusher", "Triceps", "Cable"],
["Cable Kickback", "Triceps", "Cable"],
["Machine Dip", "Triceps", "Machine"],
["Assisted Dip", "Triceps", "Machine"],
["Triceps Extension Machine", "Triceps", "Machine"],
["Plate-Loaded Dip Machine", "Triceps", "Machine"],
["Smith Machine Close-Grip Bench Press", "Triceps", "Machine"],
["Bench Dip", "Triceps", "Bodyweight"],
["Parallel-Bar Dip", "Triceps", "Bodyweight"],
["Ring Dip", "Triceps", "Bodyweight"],
["Diamond Push-Up", "Triceps", "Bodyweight"],
["Close-Grip Push-Up", "Triceps", "Bodyweight"],
["Bodyweight Skull Crusher", "Triceps", "Bodyweight"],
["Ring Triceps Extension", "Triceps", "Bodyweight"],
["Standing Calf Raise", "Calves", "Machine"],
["Seated Calf Raise", "Calves", "Machine"],
["Leg Press Calf Raise", "Calves", "Machine"],
["Hack Squat Calf Raise", "Calves", "Machine"],
["Donkey Calf Raise Machine", "Calves", "Machine"],
["Single-Leg Calf Raise Machine", "Calves", "Machine"],
["Barbell Standing Calf Raise", "Calves", "Barbell"],
["Barbell Seated Calf Raise", "Calves", "Barbell"],
["Dumbbell Standing Calf Raise", "Calves", "Dumbbell"],
["Single-Leg Dumbbell Calf Raise", "Calves", "Dumbbell"],
["Dumbbell Seated Calf Raise", "Calves", "Dumbbell"],
["Standing Calf Raise", "Calves", "Bodyweight"],
["Single-Leg Calf Raise", "Calves", "Bodyweight"],
["Bent-Knee Calf Raise", "Calves", "Bodyweight"],
["Donkey Calf Raise", "Calves", "Bodyweight"],
["Pogo Jump", "Calves", "Bodyweight"],
["Tibialis Raise", "Calves", "Bodyweight"],
["Single-Leg Tibialis Raise", "Calves", "Bodyweight"],
["Smith Machine Standing Calf Raise", "Calves", "Smith Machine"],
["Smith Machine Seated Calf Raise", "Calves", "Smith Machine"],
["Front Plank", "Core", "Bodyweight"],
["Side Plank", "Core", "Bodyweight"],
["Long-Lever Plank", "Core", "Bodyweight"],
["RKC Plank", "Core", "Bodyweight"],
["Plank Shoulder Tap", "Core", "Bodyweight"],
["Bear Plank", "Core", "Bodyweight"],
["Dead Bug", "Core", "Bodyweight"],
["Bird Dog", "Core", "Bodyweight"],
["Hollow Body Hold", "Core", "Bodyweight"],
["Hollow Rock", "Core", "Bodyweight"],
["Reverse Crunch", "Core", "Bodyweight"],
["Crunch", "Core", "Bodyweight"],
["Bicycle Crunch", "Core", "Bodyweight"],
["V-Up", "Core", "Bodyweight"],
["Toe Touch", "Core", "Bodyweight"],
["Sit-Up", "Core", "Bodyweight"],
["Decline Sit-Up", "Core", "Bodyweight"],
["Hanging Knee Raise", "Core", "Bodyweight"],
["Hanging Leg Raise", "Core", "Bodyweight"],
["Toes-to-Bar", "Core", "Bodyweight"],
["L-Sit", "Core", "Bodyweight"],
["Dragon Flag", "Core", "Bodyweight"],
["Ab Wheel Rollout", "Core", "Bodyweight"],
["Body Saw", "Core", "Bodyweight"],
["Mountain Climber", "Core", "Bodyweight"],
["Cross-Body Mountain Climber", "Core", "Bodyweight"],
["Russian Twist", "Core", "Bodyweight"],
["Windshield Wiper", "Core", "Bodyweight"],
["Side Crunch", "Core", "Bodyweight"],
["Heel Tap", "Core", "Bodyweight"],
["Cable Crunch", "Core", "Cable"],
["Kneeling Cable Crunch", "Core", "Cable"],
["Standing Cable Crunch", "Core", "Cable"],
["Pallof Press", "Core", "Cable"],
["Half-Kneeling Pallof Press", "Core", "Cable"],
["Pallof Press Hold", "Core", "Cable"],
["Cable Wood Chop", "Core", "Cable"],
["Low-to-High Cable Chop", "Core", "Cable"],
["High-to-Low Cable Chop", "Core", "Cable"],
["Cable Side Bend", "Core", "Cable"],
["Cable Dead Bug", "Core", "Cable"],
["Ab Crunch Machine", "Core", "Machine"],
["Rotary Torso Machine", "Core", "Machine"],
["Captain Chair Knee Raise", "Core", "Machine"],
["Dumbbell Russian Twist", "Core", "Dumbbell"],
["Dumbbell Side Bend", "Core", "Dumbbell"],
["Weighted Crunch", "Core", "Dumbbell"],
["Dumbbell Dead Bug", "Core", "Dumbbell"],
["Suitcase Carry", "Core", "Dumbbell"],
["Barbell Rollout", "Core", "Barbell"],
["Landmine Rotation", "Core", "Barbell"],
["Barbell Side Bend", "Core", "Barbell"],
["Barbell Wrist Curl", "Forearms & Grip", "Barbell"],
["Reverse Barbell Wrist Curl", "Forearms & Grip", "Barbell"],
["Behind-the-Back Wrist Curl", "Forearms & Grip", "Barbell"],
["Barbell Finger Curl", "Forearms & Grip", "Barbell"],
["Barbell Static Hold", "Forearms & Grip", "Barbell"],
["Dumbbell Wrist Curl", "Forearms & Grip", "Dumbbell"],
["Reverse Dumbbell Wrist Curl", "Forearms & Grip", "Dumbbell"],
["Hammer Wrist Curl", "Forearms & Grip", "Dumbbell"],
["Dumbbell Pronation", "Forearms & Grip", "Dumbbell"],
["Dumbbell Supination", "Forearms & Grip", "Dumbbell"],
["Farmer Carry", "Forearms & Grip", "Dumbbell"],
["Heavy Farmer Carry", "Forearms & Grip", "Dumbbell"],
["Suitcase Carry", "Forearms & Grip", "Dumbbell"],
["Plate Pinch Carry", "Forearms & Grip", "Dumbbell"],
["Cable Wrist Curl", "Forearms & Grip", "Cable"],
["Reverse Cable Wrist Curl", "Forearms & Grip", "Cable"],
["Cable Pronation", "Forearms & Grip", "Cable"],
["Cable Supination", "Forearms & Grip", "Cable"],
["Dead Hang", "Forearms & Grip", "Bodyweight"],
["Towel Dead Hang", "Forearms & Grip", "Bodyweight"],
["One-Arm Dead Hang", "Forearms & Grip", "Bodyweight"],
["Fingertip Plank", "Forearms & Grip", "Bodyweight"],
["Wrist Roller", "Forearms & Grip", "Other"],
["Hand Gripper", "Forearms & Grip", "Other"],
["Rice Bucket Grip Drill", "Forearms & Grip", "Other"],
["Barbell Shrug", "Traps", "Barbell"],
["Behind-the-Back Barbell Shrug", "Traps", "Barbell"],
["Snatch-Grip Shrug", "Traps", "Barbell"],
["Power Shrug", "Traps", "Barbell"],
["Rack Pull Shrug", "Traps", "Barbell"],
["Dumbbell Shrug", "Traps", "Dumbbell"],
["Incline Dumbbell Shrug", "Traps", "Dumbbell"],
["Chest-Supported Dumbbell Shrug", "Traps", "Dumbbell"],
["Machine Shrug", "Traps", "Machine"],
["Smith Machine Shrug", "Traps", "Machine"],
["Cable Shrug", "Traps", "Cable"],
["Single-Arm Cable Shrug", "Traps", "Cable"],
["Scapular Pull-Up", "Traps", "Bodyweight"],
["Conventional Deadlift", "Lower Back", "Barbell"],
["Deficit Deadlift", "Lower Back", "Barbell"],
["Paused Deadlift", "Lower Back", "Barbell"],
["Tempo Deadlift", "Lower Back", "Barbell"],
["Block Pull", "Lower Back", "Barbell"],
["Rack Pull", "Lower Back", "Barbell"],
["Good Morning", "Lower Back", "Barbell"],
["Jefferson Curl", "Lower Back", "Barbell"],
["Back Extension", "Lower Back", "Bodyweight"],
["45-Degree Back Extension", "Lower Back", "Bodyweight"],
["Superman", "Lower Back", "Bodyweight"],
["Bird Dog", "Lower Back", "Bodyweight"],
["Reverse Hyperextension", "Lower Back", "Bodyweight"],
["Back Extension Machine", "Lower Back", "Machine"],
["Reverse Hyperextension Machine", "Lower Back", "Machine"],
["Dumbbell Romanian Deadlift", "Lower Back", "Dumbbell"],
["Dumbbell Back Extension", "Lower Back", "Dumbbell"],
["Hip Adduction Machine", "Adductors & Abductors", "Machine"],
["Hip Abduction Machine", "Adductors & Abductors", "Machine"],
["Cable Hip Adduction", "Adductors & Abductors", "Cable"],
["Cable Hip Abduction", "Adductors & Abductors", "Cable"],
["Standing Cable Hip Flexion", "Adductors & Abductors", "Cable"],
["Copenhagen Plank", "Adductors & Abductors", "Bodyweight"],
["Short-Lever Copenhagen Plank", "Adductors & Abductors", "Bodyweight"],
["Side-Lying Hip Abduction", "Adductors & Abductors", "Bodyweight"],
["Clamshell", "Adductors & Abductors", "Bodyweight"],
["Lateral Band Walk", "Adductors & Abductors", "Bodyweight"],
["Monster Walk", "Adductors & Abductors", "Bodyweight"],
["Cossack Squat", "Adductors & Abductors", "Bodyweight"],
["Lateral Lunge", "Adductors & Abductors", "Bodyweight"],
["Banded Hip Adduction", "Adductors & Abductors", "Other"],
["Banded Hip Abduction", "Adductors & Abductors", "Other"],
["Neck Flexion", "Neck", "Bodyweight"],
["Neck Extension", "Neck", "Bodyweight"],
["Lateral Neck Flexion", "Neck", "Bodyweight"],
["Neck Rotation Isometric", "Neck", "Bodyweight"],
["Plate Neck Flexion", "Neck", "Other"],
["Plate Neck Extension", "Neck", "Other"],
["Neck Harness Extension", "Neck", "Other"],
["Band Neck Flexion", "Neck", "Other"],
["Band Neck Extension", "Neck", "Other"],
["Band Lateral Neck Flexion", "Neck", "Other"],
["Conventional Deadlift", "Full Body", "Barbell"],
["Sumo Deadlift", "Full Body", "Barbell"],
["Trap-Bar Deadlift", "Full Body", "Barbell"],
["Clean", "Full Body", "Barbell"],
["Power Clean", "Full Body", "Barbell"],
["Hang Clean", "Full Body", "Barbell"],
["Clean Pull", "Full Body", "Barbell"],
["Snatch", "Full Body", "Barbell"],
["Power Snatch", "Full Body", "Barbell"],
["Hang Snatch", "Full Body", "Barbell"],
["Snatch Pull", "Full Body", "Barbell"],
["Clean and Jerk", "Full Body", "Barbell"],
["Push Jerk", "Full Body", "Barbell"],
["Split Jerk", "Full Body", "Barbell"],
["Thruster", "Full Body", "Barbell"],
["Barbell Complex", "Full Body", "Barbell"],
["Dumbbell Thruster", "Full Body", "Dumbbell"],
["Dumbbell Clean", "Full Body", "Dumbbell"],
["Dumbbell Power Clean", "Full Body", "Dumbbell"],
["Dumbbell Snatch", "Full Body", "Dumbbell"],
["Alternating Dumbbell Snatch", "Full Body", "Dumbbell"],
["Devil Press", "Full Body", "Dumbbell"],
["Dumbbell Man Maker", "Full Body", "Dumbbell"],
["Dumbbell Bear Complex", "Full Body", "Dumbbell"],
["Renegade Row", "Full Body", "Dumbbell"],
["Kettlebell Swing", "Full Body", "Kettlebell"],
["Single-Arm Kettlebell Swing", "Full Body", "Kettlebell"],
["Kettlebell Clean", "Full Body", "Kettlebell"],
["Kettlebell Snatch", "Full Body", "Kettlebell"],
["Kettlebell Clean and Press", "Full Body", "Kettlebell"],
["Kettlebell Thruster", "Full Body", "Kettlebell"],
["Kettlebell Goblet Squat", "Full Body", "Kettlebell"],
["Turkish Get-Up", "Full Body", "Kettlebell"],
["Kettlebell High Pull", "Full Body", "Kettlebell"],
["Kettlebell Windmill", "Full Body", "Kettlebell"],
["Kettlebell Figure Eight", "Full Body", "Kettlebell"],
["Burpee", "Full Body", "Bodyweight"],
["Burpee Pull-Up", "Full Body", "Bodyweight"],
["Bear Crawl", "Full Body", "Bodyweight"],
["Crab Walk", "Full Body", "Bodyweight"],
["Inchworm", "Full Body", "Bodyweight"],
["Sprawl", "Full Body", "Bodyweight"],
["Turkish Get-Up Bodyweight", "Full Body", "Bodyweight"],
["Sled Push", "Full Body", "Other"],
["Sled Pull", "Full Body", "Other"],
["Backward Sled Drag", "Full Body", "Other"],
["Prowler Sprint", "Full Body", "Other"],
["Tire Flip", "Full Body", "Other"],
["Sandbag Clean", "Full Body", "Other"],
["Sandbag Carry", "Full Body", "Other"],
["Sandbag Shouldering", "Full Body", "Other"],
["Battle Rope Slam", "Full Body", "Other"],
["Rope Climb", "Full Body", "Other"],
["Treadmill Walk", "Cardio", "Cardio"],
["Treadmill Run", "Cardio", "Cardio"],
["Incline Treadmill Walk", "Cardio", "Cardio"],
["Treadmill Sprint", "Cardio", "Cardio"],
["Outdoor Walk", "Cardio", "Cardio"],
["Outdoor Run", "Cardio", "Cardio"],
["Track Sprint", "Cardio", "Cardio"],
["Stationary Bike", "Cardio", "Cardio"],
["Air Bike", "Cardio", "Cardio"],
["Recumbent Bike", "Cardio", "Cardio"],
["Spin Bike", "Cardio", "Cardio"],
["Rowing Machine", "Cardio", "Cardio"],
["Ski Erg", "Cardio", "Cardio"],
["Elliptical", "Cardio", "Cardio"],
["Stair Climber", "Cardio", "Cardio"],
["StepMill", "Cardio", "Cardio"],
["Arc Trainer", "Cardio", "Cardio"],
["Swimming", "Cardio", "Cardio"],
["Lap Swimming", "Cardio", "Cardio"],
["Water Jogging", "Cardio", "Cardio"],
["Jumping Jack", "Cardio", "Bodyweight"],
["High Knees", "Cardio", "Bodyweight"],
["Butt Kicks", "Cardio", "Bodyweight"],
["Skater Hop", "Cardio", "Bodyweight"],
["Mountain Climber", "Cardio", "Bodyweight"],
["Burpee", "Cardio", "Bodyweight"],
["Seal Jack", "Cardio", "Bodyweight"],
["Lateral Shuffle", "Cardio", "Bodyweight"],
["Carioca Drill", "Cardio", "Bodyweight"],
["Jump Rope", "Cardio", "Other"],
["Double-Under Jump Rope", "Cardio", "Other"],
["Battle Rope Alternating Wave", "Cardio", "Other"],
["Battle Rope Slam", "Cardio", "Other"],
["Sled Push", "Cardio", "Other"],
["Sled Drag", "Cardio", "Other"],
["Boxing Heavy Bag", "Cardio", "Other"],
["Shadow Boxing", "Cardio", "Other"],
["Box Jump", "Plyometrics", "Bodyweight"],
["Step-Up Jump", "Plyometrics", "Bodyweight"],
["Depth Jump", "Plyometrics", "Bodyweight"],
["Broad Jump", "Plyometrics", "Bodyweight"],
["Tuck Jump", "Plyometrics", "Bodyweight"],
["Squat Jump", "Plyometrics", "Bodyweight"],
["Split Squat Jump", "Plyometrics", "Bodyweight"],
["Lunge Jump", "Plyometrics", "Bodyweight"],
["Skater Jump", "Plyometrics", "Bodyweight"],
["Lateral Bound", "Plyometrics", "Bodyweight"],
["Single-Leg Hop", "Plyometrics", "Bodyweight"],
["Pogo Jump", "Plyometrics", "Bodyweight"],
["Clap Push-Up", "Plyometrics", "Bodyweight"],
["Plyometric Push-Up", "Plyometrics", "Bodyweight"],
["Burpee Broad Jump", "Plyometrics", "Bodyweight"],
["Medicine Ball Chest Pass", "Plyometrics", "Medicine Ball"],
["Medicine Ball Overhead Throw", "Plyometrics", "Medicine Ball"],
["Medicine Ball Rotational Throw", "Plyometrics", "Medicine Ball"],
["Medicine Ball Slam", "Plyometrics", "Medicine Ball"],
["Medicine Ball Scoop Toss", "Plyometrics", "Medicine Ball"],
["Cat-Cow", "Mobility", "Bodyweight"],
["Child Pose", "Mobility", "Bodyweight"],
["Thoracic Rotation", "Mobility", "Bodyweight"],
["Open Book Stretch", "Mobility", "Bodyweight"],
["World Greatest Stretch", "Mobility", "Bodyweight"],
["Couch Stretch", "Mobility", "Bodyweight"],
["Hip Flexor Stretch", "Mobility", "Bodyweight"],
["90-90 Hip Switch", "Mobility", "Bodyweight"],
["Pigeon Stretch", "Mobility", "Bodyweight"],
["Deep Squat Hold", "Mobility", "Bodyweight"],
["Ankle Dorsiflexion Mobilization", "Mobility", "Bodyweight"],
["Hamstring Stretch", "Mobility", "Bodyweight"],
["Adductor Rock Back", "Mobility", "Bodyweight"],
["Wall Shoulder Slide", "Mobility", "Bodyweight"],
["Scapular Push-Up", "Mobility", "Bodyweight"],
["Banded Shoulder Dislocate", "Mobility", "Bodyweight"],
["Prone Y-T-W", "Mobility", "Bodyweight"],
["Hip Airplane", "Mobility", "Bodyweight"],
["Controlled Articular Rotation Shoulder", "Mobility", "Bodyweight"],
["Controlled Articular Rotation Hip", "Mobility", "Bodyweight"],
["Thoracic Foam Roll", "Mobility", "Foam Roller"],
["Quad Foam Roll", "Mobility", "Foam Roller"],
["Hamstring Foam Roll", "Mobility", "Foam Roller"],
["Calf Foam Roll", "Mobility", "Foam Roller"],
["Glute Foam Roll", "Mobility", "Foam Roller"],
["Lat Foam Roll", "Mobility", "Foam Roller"]
].map((x,i)=>{
const name=x[0];
const compound=/Press|Squat|Deadlift|Row|Pull-Up|Chin-Up|Dip|Lunge|Step-Up|Clean|Snatch|Jerk|Thruster|Carry|Swing|Push-Up|Burpee|Sled|Jump|Throw|Crawl|Get-Up/.test(name);
const advanced=/One-Arm Push-Up|Archer|Typewriter|Dragon Flag|Handstand|Nordic|Pistol|Shrimp|Depth Jump|Clean and Jerk|Split Jerk|Snatch|Jefferson Curl|Copenhagen|Ring Dip|Toes-to-Bar|L-Sit/.test(name);
const beginner=/Machine|Assisted|Wall |Knee Push-Up|Walk|Stretch|Mobilization|Foam Roll|Dead Bug|Bird Dog|Clamshell/.test(name);
return {id:i+1,name,muscle:x[1],equipment:x[2],difficulty:advanced?'Advanced':beginner?'Beginner':compound?'Intermediate':'Beginner',type:compound?'Compound':'Isolation',tip:compound?'Use a controlled range of motion, brace well, and stop when technique breaks down.':'Keep tension on the target area and use a smooth, controlled tempo.'};
});
function nav(view){$$('.view').forEach(v=>v.classList.toggle('active',v.id===view));$$('.bottom button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));$('pageTitle').textContent=view[0].toUpperCase()+view.slice(1);window.scrollTo(0,0);render()}
$$('[data-view]').forEach(b=>b.onclick=()=>nav(b.dataset.view));$$('[data-go]').forEach(b=>b.onclick=()=>nav(b.dataset.go));
function sub(id){$$('.sub').forEach(x=>x.classList.toggle('active',x.id===id));$$('.section-tabs button').forEach(x=>x.classList.toggle('active',x.dataset.sub===id));}
$$('[data-sub]').forEach(b=>b.onclick=()=>sub(b.dataset.sub));$$('[data-subgo]').forEach(b=>b.onclick=()=>sub(b.dataset.subgo));
function applyAppearance(){const mode=state.profile.appearance||'system',systemDark=window.matchMedia?.('(prefers-color-scheme: dark)').matches;document.body.classList.toggle('dark',mode==='dark'||(mode==='system'&&systemDark));document.querySelector('meta[name=theme-color]')?.setAttribute('content',document.body.classList.contains('dark')?'#0b1220':'#f5f7fb')}
$('themeBtn').onclick=()=>{state.profile.appearance=document.body.classList.contains('dark')?'light':'dark';store('profile',state.profile);applyAppearance();renderSettings()};applyAppearance();window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if((state.profile.appearance||'system')==='system')applyAppearance()});
const isMetric=()=>state.profile.units==='metric', lbToKg=v=>v*0.45359237, kgToLb=v=>v/0.45359237, inToCm=v=>v*2.54, cmToIn=v=>v/2.54, ozToMl=v=>v*29.5735, mlToOz=v=>v/29.5735;
function weightText(v){return isMetric()?`${lbToKg(v).toFixed(1)} kg`:`${v.toFixed(1)} lb`} function waistText(v){return isMetric()?`${inToCm(v).toFixed(1)} cm`:`${v.toFixed(1)} in`} function waterText(v){return isMetric()?`${Math.round(ozToMl(v))} ml`:`${Math.round(v)} oz`}
function totals(){return state.meals.flatMap(m=>m.foods).reduce((a,f)=>(a.cal+=+f.cal||0,a.p+=+f.p||0,a.c+=+f.c||0,a.f+=+f.f||0,a),{cal:0,p:0,c:0,f:0})}
function bmi(w){return state.profile.height?703*w/(state.profile.height**2):0} function latest(){return [...state.checkins].sort((a,b)=>a.date.localeCompare(b.date)).at(-1)}
function renderDashboard(){const t=totals(),l=latest();$('dashCalories').textContent=`${Math.round(t.cal)} / ${state.profile.calories.toLocaleString()}`;$('dashProtein').textContent=`Protein ${Math.round(t.p)} / ${state.profile.protein}g`;$('dashWater').textContent=`${waterText(state.water)} / ${waterText(state.profile.waterGoal)}`;$('dashWaterBar').style.width=Math.min(100,state.water/state.profile.waterGoal*100)+'%';$('dashWeight').textContent=l?weightText(l.weight):'—';$('dashGoal').textContent='Goal '+weightText(state.profile.goalWeight);$('dashBf').textContent=l?.bf?l.bf.toFixed(1)+'%':'—';$('dashBmi').textContent=l?'BMI '+bmi(l.weight).toFixed(1):'BMI —';
let next='<div class="empty">Choose an active program to load today’s session.</div>';const p=state.programs.find(x=>x.id===state.activeProgram);if(p){const w=p.workouts[0];next=`<h3>${p.name}</h3><p>${w?.name||'Workout'} · ${w?.exercises.length||0} exercises</p><button class="primary" onclick="startWorkout('${p.id}',0);nav('workouts')">Start session</button>`}$('nextWorkout').innerHTML=next;
const tips=[];if(t.p<state.profile.protein*.6)tips.push(['Protein pace',`${Math.max(0,state.profile.protein-Math.round(t.p))}g remaining today.`]);if(state.water<state.profile.waterGoal*.5)tips.push(['Hydration',`${waterText(Math.max(0,state.profile.waterGoal-state.water))} remain to reach your water goal.`]);if(l&&l.bf)tips.push(['Body composition',`At ${l.bf.toFixed(1)}% estimated body fat, focus on a steady trend and strength retention.`]);if(!p)tips.push(['Workout library','Upload or build a program, then set it active.']);$('coachTips').innerHTML=tips.slice(0,3).map(x=>`<div class="tip"><strong>${x[0]}</strong><span>${x[1]}</span></div>`).join('');}
function renderPrograms(){$('programList').innerHTML=state.programs.length?state.programs.map(p=>`<article class="program-card ${p.id===state.activeProgram?'active-program':''}"><small>${p.workouts.length} WORKOUT${p.workouts.length!==1?'S':''}</small><h3>${p.name}</h3><p>${p.workouts.map(w=>w.name).join(' · ')}</p><div class="actions"><button onclick="activateProgram('${p.id}')">${p.id===state.activeProgram?'Active':'Set active'}</button><button onclick="startWorkout('${p.id}',0)">Start</button><button onclick="deleteProgram('${p.id}')">Delete</button></div></article>`).join(''):'<div class="empty">No programs yet. Build one or upload an Excel file.</div>'}
window.activateProgram=id=>{state.activeProgram=id;store('activeProgram',id);render()};window.deleteProgram=id=>{state.programs=state.programs.filter(p=>p.id!==id);if(state.activeProgram===id)state.activeProgram=null;store('programs',state.programs);store('activeProgram',state.activeProgram);render()};
function renderLibrary(){const q=$('exerciseSearch').value.toLowerCase(),m=$('muscleFilter').value,e=$('equipmentFilter').value,d=$('difficultyFilter').value;const list=exercises.filter(x=>(!q||[x.name,x.muscle,x.equipment,x.type].some(v=>v.toLowerCase().includes(q)))&&(!m||x.muscle===m)&&(!e||x.equipment===e)&&(!d||x.difficulty===d));$('exerciseLibrary').innerHTML=list.map(x=>`<button class="exercise-item" draggable="true" data-id="${x.id}"><strong>${x.name}</strong><span>${x.muscle} · ${x.equipment}</span><div class="exercise-tags"><em>${x.difficulty}</em><em>${x.type}</em></div><small>${x.tip}</small></button>`).join('')||'<div class="empty">No exercises match those filters.</div>';$$('.exercise-item').forEach(b=>{b.onclick=()=>addExercise(+b.dataset.id);b.ondragstart=ev=>ev.dataTransfer.setData('text/plain',b.dataset.id)})}
[...new Set(exercises.map(x=>x.muscle))].forEach(x=>$('muscleFilter').insertAdjacentHTML('beforeend',`<option>${x}</option>`));[...new Set(exercises.map(x=>x.equipment))].forEach(x=>$('equipmentFilter').insertAdjacentHTML('beforeend',`<option>${x}</option>`));['exerciseSearch','muscleFilter','equipmentFilter','difficultyFilter'].forEach(id=>$(id).oninput=renderLibrary);
function addExercise(id){const x=exercises.find(e=>e.id===id);state.builder.push({...x,sets:3,reps:'8-12',rest:120,note:''});renderBuilder()} function renderBuilder(){$('builderDrop').innerHTML=state.builder.length?state.builder.map((x,i)=>`<div class="drop-exercise"><button aria-label="Remove ${escapeHtml(x.name)}" onclick="removeBuilder(${i})">×</button><strong>${escapeHtml(x.name)}</strong><span>${escapeHtml(x.muscle)} · ${escapeHtml(x.equipment)}</span><div class="fields"><label>Sets<input value="${escapeHtml(x.sets)}" onchange="editBuilder(${i},'sets',this.value)"></label><label>Reps<input value="${escapeHtml(x.reps)}" onchange="editBuilder(${i},'reps',this.value)"></label><label>Rest<input value="${escapeHtml(x.rest)}" onchange="editBuilder(${i},'rest',this.value)"></label></div><details class="exercise-notes" ${x.note?'data-has-note="true"':''}><summary>Exercise note${x.note?' · Added':''}</summary><textarea rows="3" placeholder="Add setup cues, substitutions, pain notes, tempo, or reminders…" oninput="editBuilder(${i},'note',this.value)">${escapeHtml(x.note||'')}</textarea></details></div>`).join(''):'<div class="empty">Tap or drag exercises here</div>'}window.removeBuilder=i=>{state.builder.splice(i,1);renderBuilder()};window.editBuilder=(i,k,v)=>{state.builder[i][k]=v;if(k==='note'){const details=$('builderDrop').querySelectorAll('.exercise-notes')[i];if(details){details.dataset.hasNote=v.trim()?'true':'false';details.querySelector('summary').textContent=v.trim()?'Exercise note · Added':'Exercise note'}}};
$('builderDrop').ondragover=e=>e.preventDefault();$('builderDrop').ondrop=e=>{e.preventDefault();addExercise(+e.dataTransfer.getData('text/plain'))};$('clearBuilder').onclick=()=>{state.builder=[];renderBuilder()};$('saveProgram').onclick=()=>{if(!$('programName').value.trim()||!state.builder.length)return alert('Add a program name and at least one exercise.');state.programs.push({id:crypto.randomUUID(),name:$('programName').value.trim(),workouts:[{name:$('workoutName').value.trim()||'Workout 1',exercises:state.builder.map(x=>({...x}))}]});store('programs',state.programs);state.builder=[];$('programName').value='';$('workoutName').value='';render();sub('programs')};
window.startWorkout=(pid,wi)=>{const p=state.programs.find(x=>x.id===pid),w=p?.workouts[wi];if(!w)return;state.session={programId:pid,programName:p.name,workoutName:w.name,exercises:w.exercises.map(x=>({...x,logged:Array.from({length:+x.sets||3},(_,i)=>({set:i+1,weight:'',reps:'',rpe:'',done:false}))}))};store('session',state.session);renderSession();sub('today')};
function renderSession(){if(!state.session){$('sessionTitle').textContent='No workout selected';$('sessionExercises').innerHTML='<div class="empty">Select a program and workout from your library.</div>';return}$('sessionTitle').textContent=`${state.session.programName} · ${state.session.workoutName}`;$('sessionExercises').innerHTML=state.session.exercises.map((x,ei)=>`<div class="session-exercise"><strong>${escapeHtml(x.name)}</strong><small>${escapeHtml(x.sets)} sets · ${escapeHtml(x.reps)} reps · ${escapeHtml(x.rest)}s rest</small><details class="exercise-notes" ${x.note?'data-has-note="true"':''}><summary>Exercise note${x.note?' · Added':''}</summary><textarea rows="3" placeholder="Add setup cues, substitutions, pain notes, tempo, or reminders…" oninput="logExerciseNote(${ei},this.value,this)">${escapeHtml(x.note||'')}</textarea></details>${x.logged.map((s,si)=>`<div class="set-row"><span>${s.set}</span><input placeholder="lb" value="${escapeHtml(s.weight)}" onchange="logSet(${ei},${si},'weight',this.value)"><input placeholder="reps" value="${escapeHtml(s.reps)}" onchange="logSet(${ei},${si},'reps',this.value)"><input class="rpe" placeholder="RPE" value="${escapeHtml(s.rpe)}" onchange="logSet(${ei},${si},'rpe',this.value)"><input type="checkbox" ${s.done?'checked':''} onchange="logSet(${ei},${si},'done',this.checked)"></div>`).join('')}</div>`).join('')}window.logSet=(ei,si,k,v)=>{state.session.exercises[ei].logged[si][k]=v;store('session',state.session)};window.logExerciseNote=(ei,v,el)=>{state.session.exercises[ei].note=v;store('session',state.session);const d=el.closest('.exercise-notes'),summary=d?.querySelector('summary');if(d)d.dataset.hasNote=v.trim()?'true':'false';if(summary)summary.textContent=v.trim()?'Exercise note · Added':'Exercise note'};$('finishWorkout').onclick=()=>{if(!state.session)return;const history=load('workoutHistory',[]);history.push({...state.session,finished:new Date().toISOString()});store('workoutHistory',history);state.session=null;store('session',null);render();alert('Workout saved.')};
function renderFavorites(){
$('favoriteTarget').innerHTML=state.meals.map((m,i)=>`<option value="${i}">${m.name}</option>`).join('');
$('favoriteMeals').innerHTML=state.favorites.length?state.favorites.map((m,i)=>`<div class="favorite-meal"><div><strong>${m.name}</strong><small>${Math.round(m.foods.reduce((a,f)=>a+(+f.cal||0),0))} cal · ${Math.round(m.foods.reduce((a,f)=>a+(+f.p||0),0))}g protein</small></div><div><button onclick="logFavorite(${i})">Add</button><button class="danger-text" onclick="deleteFavorite(${i})">×</button></div></div>`).join(''):'<div class="empty">Save a logged meal to add it here.</div>';
}
function renderMeals(){const t=totals();$('nutritionCalories').textContent=`${Math.round(t.cal)} / ${state.profile.calories}`;$('nutritionProtein').textContent=`${Math.round(t.p)} / ${state.profile.protein}g`;$('nutritionCarbs').textContent=Math.round(t.c)+'g';$('nutritionFat').textContent=Math.round(t.f)+'g';$('calorieRemaining').textContent=`${Math.max(0,state.profile.calories-Math.round(t.cal)).toLocaleString()} calories left`;$('waterTotal').textContent=`${waterText(state.water)} / ${waterText(state.profile.waterGoal)}`;$('waterBar').style.width=Math.min(100,state.water/state.profile.waterGoal*100)+'%';$('mealList').innerHTML=state.meals.map((m,i)=>{const mt=m.foods.reduce((a,f)=>a+(+f.cal||0),0);return `<article class="meal"><div class="card-head"><div><small>MEAL ${i+1}</small><h3>${m.name}</h3></div><div><strong>${Math.round(mt)} cal</strong> <button class="text-btn" onclick="openFood(${i})">+ Add</button> <button class="text-btn" onclick="saveFavorite(${i})" ${m.foods.length?'':'disabled'}>☆ Save favorite</button></div></div><div class="meal-foods">${m.foods.map((f,j)=>`<div class="food-row"><div><strong>${f.name}</strong><small>${f.p}g protein · ${f.c}g carbs · ${f.f}g fat</small></div><b>${f.cal} cal</b><button onclick="removeFood(${i},${j})">×</button></div>`).join('')||'<div class="empty">No foods logged.</div>'}</div></article>`}).join('');renderFavorites()}
let activeMeal=0;window.openFood=i=>{activeMeal=i;$('foodMealLabel').textContent=state.meals[i].name.toUpperCase();$('foodDialog').showModal()};window.removeFood=(i,j)=>{state.meals[i].foods.splice(j,1);store('meals',state.meals);render()};
window.saveFavorite=i=>{const meal=state.meals[i];if(!meal.foods.length)return;const name=prompt('Favorite meal name',meal.name);if(!name)return;state.favorites.push({name:name.trim(),foods:meal.foods.map(f=>({...f}))});store('favorites',state.favorites);render()};
window.logFavorite=i=>{const target=+$('favoriteTarget').value||0;const fav=state.favorites[i];if(!fav||!state.meals[target])return;state.meals[target].foods.push(...fav.foods.map(f=>({...f})));store('meals',state.meals);render()};
window.deleteFavorite=i=>{state.favorites.splice(i,1);store('favorites',state.favorites);render()};
$('saveFood').onclick=e=>{e.preventDefault();const name=$('foodName').value.trim();if(!name)return;state.meals[activeMeal].foods.push({name,cal:+$('foodCalories').value||0,p:+$('foodProtein').value||0,c:+$('foodCarbs').value||0,f:+$('foodFat').value||0});store('meals',state.meals);['foodName','foodCalories','foodProtein','foodCarbs','foodFat'].forEach(id=>$(id).value='');$('foodDialog').close();render()};$('addMeal').onclick=()=>{state.meals.push({name:`Meal ${state.meals.length+1}`,foods:[]});store('meals',state.meals);render()};$$('[data-water]').forEach(b=>b.onclick=()=>{const amt=+b.dataset.water;state.water+=amt;state.waterHistory.push(amt);store('water',state.water);store('waterHistory',state.waterHistory);render()});$('undoWater').onclick=()=>{state.water=Math.max(0,state.water-(state.waterHistory.pop()||0));store('water',state.water);store('waterHistory',state.waterHistory);render()};
$('newCheckin').onclick=()=>{$('ciDate').value=new Date().toISOString().slice(0,10);document.querySelector('label[for=ciWeight]');$('ciWeight').closest('label').childNodes[0].nodeValue=isMetric()?'Weight (kg)':'Weight (lb)';$('ciWaist').closest('label').childNodes[0].nodeValue=isMetric()?'Waist (cm)':'Waist (in)';$('checkinDialog').showModal()};$('saveCheckin').onclick=e=>{e.preventDefault();const weight=+$('ciWeight').value;if(!weight)return;state.checkins.push({date:$('ciDate').value||new Date().toISOString().slice(0,10),weight:isMetric()?kgToLb(weight):weight,bf:+$('ciBf').value||0,waist:isMetric()?cmToIn(+$('ciWaist').value||0):+$('ciWaist').value||0});store('checkins',state.checkins);$('checkinDialog').close();render()};
function renderProgress(){const list=[...state.checkins].sort((a,b)=>a.date.localeCompare(b.date)),l=list.at(-1);$('progressWeight').textContent=l?weightText(l.weight):'—';$('progressBmi').textContent=l?bmi(l.weight).toFixed(1):'—';$('progressBf').textContent=l?.bf?l.bf.toFixed(1)+'%':'—';$('progressLean').textContent=l?.bf?weightText(l.weight*(1-l.bf/100)):'—';$('checkinRows').innerHTML=list.length?[...list].reverse().map(x=>`<tr><td>${x.date}</td><td>${weightText(x.weight)}</td><td>${x.bf?x.bf.toFixed(1)+'%':'—'}</td><td>${bmi(x.weight).toFixed(1)}</td><td>${x.waist?waistText(x.waist):'—'}</td></tr>`).join(''):'<tr><td colspan="5">No check-ins yet.</td></tr>';chart('weightChart','Weight',list.map(x=>x.date),list.map(x=>x.weight));chart('bfChart','Body fat %',list.filter(x=>x.bf).map(x=>x.date),list.filter(x=>x.bf).map(x=>x.bf))}
function chart(id,label,labels,data){state.charts[id]?.destroy();const el=$(id);if(!el||typeof Chart==='undefined')return;state.charts[id]=new Chart(el,{type:'line',data:{labels,datasets:[{label,data,tension:.3,fill:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{grid:{color:'rgba(130,140,160,.15)'}}}}})}
$('programFile').onchange=e=>importProgram(e.target.files[0]);const drop=$('.drop');drop.ondragover=e=>e.preventDefault();drop.ondrop=e=>{e.preventDefault();importProgram(e.dataTransfer.files[0])};async function importProgram(file){if(!file)return;try{const wb=XLSX.read(await file.arrayBuffer(),{type:'array'}),rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''});if(!rows.length)throw Error('No rows found');const key=(r,names)=>{const k=Object.keys(r).find(x=>names.some(n=>x.toLowerCase().includes(n)));return k?r[k]:''};const grouped={};rows.forEach(r=>{const program=String(key(r,['program'])||file.name.replace(/\.[^.]+$/,'')).trim(),workout=String(key(r,['workout','day','session'])||'Workout 1').trim(),name=String(key(r,['exercise','movement'])).trim();if(!name)return;grouped[program]??={};grouped[program][workout]??=[];grouped[program][workout].push({name,muscle:String(key(r,['muscle'])||'Other'),equipment:String(key(r,['equipment'])||'Other'),sets:+key(r,['sets'])||3,reps:String(key(r,['reps'])||'8-12'),rest:+key(r,['rest'])||120,note:String(key(r,['note','cue','instruction'])||'')})});Object.entries(grouped).forEach(([name,ws])=>state.programs.push({id:crypto.randomUUID(),name,workouts:Object.entries(ws).map(([name,exercises])=>({name,exercises}))}));store('programs',state.programs);$('programFileStatus').textContent=`Imported ${file.name}`;render();sub('programs')}catch(err){alert('Could not import: '+err.message)}}
$('downloadProgramTemplate').onclick=()=>{const rows=[['Program','Workout','Exercise','Muscle Group','Equipment','Sets','Reps','Rest (sec)','Notes'],['Upper Lower','Upper A','Barbell Bench Press','Chest','Barbell',4,'6-8',180,''],['Upper Lower','Upper A','Chest-Supported Row','Back','Dumbbell',4,'8-12',120,''],['Upper Lower','Lower A','Back Squat','Quads','Barbell',4,'5-8',180,'']];const ws=XLSX.utils.aoa_to_sheet(rows),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Programs');XLSX.writeFile(wb,'Journey_Coach_Program_Template.xlsx')};
function ensureProfileDefaults(){
 const d={activity:'moderate',primaryGoal:'fat-loss',weeklyChange:-1,workoutDays:4,steps:8000,carbs:200,fat:65,fiber:30,effort:'rpe',rest:120,warmups:true,autoRest:false,autoSave:true,notifications:{workout:false,meals:false,water:false,weighin:false,weekly:false},coach:{style:'balanced',frequency:'daily',workouts:true,nutrition:true,recovery:true,weight:true}};
 Object.entries(d).forEach(([k,v])=>{if(state.profile[k]===undefined)state.profile[k]=v});
 state.profile.notifications={...d.notifications,...(state.profile.notifications||{})};state.profile.coach={...d.coach,...(state.profile.coach||{})};
}
function renderSettings(){ensureProfileDefaults();const p=state.profile,u=p.units||'imperial';
 const set=(id,v)=>{if($(id))$(id).value=v??''},check=(id,v)=>{if($(id))$(id).checked=!!v};
 set('setName',p.name);set('setAge',p.age);set('setSex',p.sex);set('setActivity',p.activity);set('setPrimaryGoal',p.primaryGoal);set('setHeight',u==='metric'?inToCm(p.height).toFixed(1):p.height);set('setGoalWeight',u==='metric'?lbToKg(p.goalWeight).toFixed(1):p.goalWeight);set('setCalories',p.calories);set('setProtein',p.protein);set('setCarbs',p.carbs);set('setFat',p.fat);set('setFiber',p.fiber);set('setWaterGoal',u==='metric'?Math.round(ozToMl(p.waterGoal)):p.waterGoal);set('setGoalBf',p.goalBf);set('setWeeklyChange',p.weeklyChange);set('setWorkoutDays',p.workoutDays);set('setSteps',p.steps);set('setEffort',p.effort);set('setRest',p.rest);set('setCoachStyle',p.coach.style);set('setCoachFrequency',p.coach.frequency);
 check('setWarmups',p.warmups);check('setAutoRest',p.autoRest);check('setAutoSave',p.autoSave);check('notifyWorkout',p.notifications.workout);check('notifyMeals',p.notifications.meals);check('notifyWater',p.notifications.water);check('notifyWeighin',p.notifications.weighin);check('notifyWeekly',p.notifications.weekly);check('coachWorkouts',p.coach.workouts);check('coachNutrition',p.coach.nutrition);check('coachRecovery',p.coach.recovery);check('coachWeight',p.coach.weight);
 document.querySelector(`input[name=units][value=${u}]`).checked=true;document.querySelector(`input[name=appearance][value=${p.appearance||'system'}]`).checked=true;
 $('heightSettingLabel').childNodes[0].nodeValue=u==='metric'?'Height (cm)':'Height (in)';$('goalWeightSettingLabel').childNodes[0].nodeValue=u==='metric'?'Goal weight (kg)':'Goal weight (lb)';$('waterGoalSettingLabel').childNodes[0].nodeValue=u==='metric'?'Water goal (ml)':'Water goal (oz)';
 $$('[data-water]').forEach((b,i)=>{const oz=[8,16,24][i];b.textContent=u==='metric'?`+${[250,500,750][i]} ml`:`+${oz} oz`;b.dataset.water=u==='metric'?mlToOz([250,500,750][i]):oz});
}
function saveSettings(){ensureProfileDefaults();const oldUnits=state.profile.units||'imperial',newUnits=document.querySelector('input[name=units]:checked')?.value||oldUnits;const val=id=>$(id)?.value??'',checked=id=>!!$(id)?.checked;
 const calories=Number(val('setCalories'));
 if(!Number.isFinite(calories)||calories<500||calories>10000){showSettingsStatus('Enter a calorie goal between 500 and 10,000.',true);$('setCalories')?.focus();return false;}
 state.profile.name=val('setName').trim();state.profile.age=+val('setAge')||'';state.profile.sex=val('setSex');state.profile.activity=val('setActivity');state.profile.primaryGoal=val('setPrimaryGoal');
 const enteredHeight=+val('setHeight')||state.profile.height,stateGoal=+val('setGoalWeight')||state.profile.goalWeight,water=+val('setWaterGoal')||state.profile.waterGoal;state.profile.height=oldUnits==='metric'?cmToIn(enteredHeight):enteredHeight;state.profile.goalWeight=oldUnits==='metric'?kgToLb(stateGoal):stateGoal;state.profile.waterGoal=oldUnits==='metric'?mlToOz(water):water;
 state.profile.calories=Math.round(calories);state.profile.protein=+val('setProtein')||0;state.profile.carbs=+val('setCarbs')||0;state.profile.fat=+val('setFat')||0;state.profile.fiber=+val('setFiber')||0;state.profile.goalBf=+val('setGoalBf')||'';state.profile.weeklyChange=+val('setWeeklyChange')||0;state.profile.workoutDays=+val('setWorkoutDays')||4;state.profile.steps=+val('setSteps')||0;state.profile.effort=val('setEffort');state.profile.rest=+val('setRest')||120;state.profile.warmups=checked('setWarmups');state.profile.autoRest=checked('setAutoRest');state.profile.autoSave=checked('setAutoSave');
 state.profile.notifications={workout:checked('notifyWorkout'),meals:checked('notifyMeals'),water:checked('notifyWater'),weighin:checked('notifyWeighin'),weekly:checked('notifyWeekly')};state.profile.coach={style:val('setCoachStyle'),frequency:val('setCoachFrequency'),workouts:checked('coachWorkouts'),nutrition:checked('coachNutrition'),recovery:checked('coachRecovery'),weight:checked('coachWeight')};state.profile.units=newUnits;state.profile.appearance=document.querySelector('input[name=appearance]:checked')?.value||'system';
 try{store('profile',state.profile);const saved=load('profile',{});if(Number(saved.calories)!==state.profile.calories)throw Error('Storage verification failed');}
 catch(err){showSettingsStatus('Settings could not be saved in this browser.',true);return false;}
 applyAppearance();render();showSettingsStatus(`Settings saved. Calorie goal: ${state.profile.calories.toLocaleString()}.`);return true;}
function showSettingsStatus(msg,error=false){$('settingsStatus').textContent=msg;$('settingsStatus').style.color=error?'var(--danger)':'var(--success)';setTimeout(()=>$('settingsStatus').textContent='',2600)}
$('saveSettings').onclick=saveSettings;
const calorieInput=$('setCalories');
function saveCalorieGoalOnly(){
 const calories=Number(calorieInput.value);
 const status=$('calorieGoalStatus');
 if(!Number.isFinite(calories)||calories<500||calories>10000){status.textContent='Use 500–10,000 calories.';status.classList.add('error');return false;}
 state.profile.calories=Math.round(calories);
 try{store('profile',state.profile);const saved=load('profile',{});if(Number(saved.calories)!==state.profile.calories)throw Error('Storage verification failed');}
 catch(err){status.textContent='Could not save in this browser.';status.classList.add('error');return false;}
 status.textContent=`Saved: ${state.profile.calories.toLocaleString()} calories`;status.classList.remove('error');
 renderDashboard();renderMeals();return true;
}
calorieInput.addEventListener('change',saveCalorieGoalOnly);
calorieInput.addEventListener('blur',()=>{if(calorieInput.value!=='')saveCalorieGoalOnly()});
calorieInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();saveCalorieGoalOnly();calorieInput.blur();}});$$('input[name=units]').forEach(r=>r.onchange=()=>{const old=state.profile.units||'imperial',next=r.value;if(old===next)return;const h=+$('setHeight').value,g=+$('setGoalWeight').value,w=+$('setWaterGoal').value;$('setHeight').value=next==='metric'?inToCm(h).toFixed(1):cmToIn(h).toFixed(1);$('setGoalWeight').value=next==='metric'?lbToKg(g).toFixed(1):kgToLb(g).toFixed(1);$('setWaterGoal').value=next==='metric'?Math.round(ozToMl(w)):Math.round(mlToOz(w));state.profile.units=next;renderSettings()});
function downloadBlob(name,content,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$('exportData').onclick=()=>{const backup={version:'1.0',exportedAt:new Date().toISOString(),profile:state.profile,programs:state.programs,activeProgram:state.activeProgram,meals:state.meals,water:state.water,waterHistory:state.waterHistory,checkins:state.checkins,session:state.session,favorites:state.favorites};downloadBlob('journey-coach-backup.json',JSON.stringify(backup,null,2),'application/json');showSettingsStatus('Backup exported.')};
$('importData').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());['profile','programs','activeProgram','meals','water','waterHistory','checkins','session','favorites'].forEach(k=>{if(data[k]!==undefined){state[k]=data[k];store(k,data[k])}});applyAppearance();render();showSettingsStatus('Backup restored.')}catch{showSettingsStatus('That backup file could not be read.',true)}e.target.value=''};
$('exportCsv').onclick=()=>{const rows=[['Date','Weight (lb)','Body Fat %','BMI','Waist (in)'],...state.checkins.map(x=>[x.date,x.weight,x.bf||'',bmi(x.weight).toFixed(1),x.waist||''])];downloadBlob('journey-coach-checkins.csv',rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n'),'text/csv')};
$('clearData').onclick=()=>{if(!confirm('Clear all Journey Coach data from this browser? This cannot be undone.'))return;Object.keys(localStorage).filter(k=>k.startsWith('jc_')).forEach(k=>localStorage.removeItem(k));location.reload()};
function render(){renderDashboard();renderPrograms();renderLibrary();renderBuilder();renderSession();renderMeals();renderProgress();renderSettings()}render();

// Barcode food scanning and Open Food Facts lookup
let barcodeStream=null, barcodeTimer=null, barcodeDetector=null, zxingControls=null, zxingReader=null, barcodeBusy=false;
function setFoodMode(mode){
  $$('[data-food-mode]').forEach(b=>b.classList.toggle('active',b.dataset.foodMode===mode));
  $('manualFoodPanel').hidden=mode!=='manual';
  $('barcodeFoodPanel').hidden=mode!=='barcode';
  if(mode==='manual') stopBarcodeScanner();
}
$$('[data-food-mode]').forEach(b=>b.addEventListener('click',()=>setFoodMode(b.dataset.foodMode)));
function setBarcodeStatus(message,type=''){
  const el=$('barcodeStatus'); el.textContent=message; el.className='scanner-status'+(type?' '+type:'');
}
async function lookupBarcodeFood(code){
  code=String(code||'').replace(/\D/g,'');
  if(!code){setBarcodeStatus('Enter or scan a barcode first.','lookup-error');return;}
  $('barcodeInput').value=code; setBarcodeStatus('Looking up product…');
  try{
    const fields='product_name,brands,serving_size,nutriments';
    const res=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}?fields=${fields}`);
    if(!res.ok) throw new Error('Lookup failed');
    const data=await res.json();
    if(data.status!==1||!data.product) throw new Error('Product not found');
    const p=data.product,n=p.nutriments||{};
    const servingCalories=Number(n['energy-kcal_serving']);
    const per100Calories=Number(n['energy-kcal_100g']);
    const useServing=Number.isFinite(servingCalories)&&servingCalories>0;
    const value=k=>{const v=Number(n[`${k}_${useServing?'serving':'100g'}`]);return Number.isFinite(v)?Math.round(v*10)/10:0};
    $('foodName').value=[p.product_name,p.brands].filter(Boolean).join(' — ')||`Barcode ${code}`;
    $('foodCalories').value=Math.round(useServing?servingCalories:(per100Calories||0));
    $('foodProtein').value=value('proteins'); $('foodCarbs').value=value('carbohydrates'); $('foodFat').value=value('fat');
    setFoodMode('manual');
    setBarcodeStatus(`Found ${p.product_name||'product'}${useServing?p.serving_size?` · ${p.serving_size}`:' · per serving':' · values per 100 g'}.`,'lookup-success');
  }catch(err){setBarcodeStatus('Product not found. You can enter its nutrition manually.','lookup-error');}
}
async function handleDetectedBarcode(code){
  if(barcodeBusy||!code)return;
  barcodeBusy=true;
  if(navigator.vibrate) navigator.vibrate(80);
  stopBarcodeScanner();
  await lookupBarcodeFood(code);
  barcodeBusy=false;
}
async function startZxingScanner(){
  if(!window.ZXingBrowser?.BrowserMultiFormatReader) return false;
  const video=$('barcodeVideo');
  zxingReader=new ZXingBrowser.BrowserMultiFormatReader();
  setBarcodeStatus('Starting rear camera…');
  zxingControls=await zxingReader.decodeFromConstraints(
    {video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false},
    video,
    (result,error)=>{if(result?.getText) handleDetectedBarcode(result.getText());}
  );
  setBarcodeStatus('Scanning… hold the barcode steady inside the frame.');
  return true;
}
async function startNativeScanner(){
  if(!navigator.mediaDevices?.getUserMedia||!('BarcodeDetector' in window)) return false;
  barcodeStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false});
  const video=$('barcodeVideo'); video.srcObject=barcodeStream; await video.play();
  const supported=await BarcodeDetector.getSupportedFormats();
  const desired=['ean_13','ean_8','upc_a','upc_e','code_128'].filter(x=>supported.includes(x));
  barcodeDetector=new BarcodeDetector({formats:desired.length?desired:undefined});
  setBarcodeStatus('Scanning… hold the barcode steady inside the frame.');
  barcodeTimer=setInterval(async()=>{
    if(video.readyState<2||!barcodeDetector||barcodeBusy)return;
    try{const found=await barcodeDetector.detect(video);if(found[0]?.rawValue)handleDetectedBarcode(found[0].rawValue)}catch{}
  },350);
  return true;
}
async function startBarcodeScanner(){
  stopBarcodeScanner(); barcodeBusy=false;
  if(!window.isSecureContext){setBarcodeStatus('Camera access requires the app to be opened from an HTTPS link. Use Take barcode photo or manual lookup.','lookup-error');return;}
  try{
    if(await startZxingScanner()) return;
    if(await startNativeScanner()) return;
    setBarcodeStatus('Live scanning is unavailable. Use Take barcode photo or manual lookup.','lookup-error');
  }catch(err){
    const denied=err?.name==='NotAllowedError'||err?.name==='PermissionDeniedError';
    setBarcodeStatus(denied?'Camera permission is blocked. Enable Camera for Safari in iPhone Settings, then reopen the app.':'The camera could not start. Try Take barcode photo or manual lookup.','lookup-error');
  }
}
function stopBarcodeScanner(){
  if(barcodeTimer){clearInterval(barcodeTimer);barcodeTimer=null;}
  try{zxingControls?.stop?.();}catch{} zxingControls=null;
  try{zxingReader?.reset?.();}catch{} zxingReader=null;
  if(barcodeStream){barcodeStream.getTracks().forEach(t=>t.stop());barcodeStream=null;}
  const video=$('barcodeVideo'); if(video){if(video.srcObject)try{video.srcObject.getTracks().forEach(t=>t.stop())}catch{} video.srcObject=null;}
}
async function scanBarcodePhoto(file){
  if(!file)return;
  if(!window.ZXingBrowser?.BrowserMultiFormatReader){setBarcodeStatus('Photo scanning could not load. Check your internet connection or enter the barcode manually.','lookup-error');return;}
  setBarcodeStatus('Reading barcode photo…');
  const url=URL.createObjectURL(file);
  try{
    const reader=new ZXingBrowser.BrowserMultiFormatReader();
    const result=await reader.decodeFromImageUrl(url);
    await handleDetectedBarcode(result.getText());
  }catch(err){setBarcodeStatus('No barcode was found in that photo. Retake it closer, in good light, or enter the number manually.','lookup-error');}
  finally{URL.revokeObjectURL(url);$('barcodePhotoInput').value='';}
}
$('startBarcodeScan').onclick=startBarcodeScanner;
$('stopBarcodeScan').onclick=()=>{stopBarcodeScanner();setBarcodeStatus('Scanner stopped.');};
$('barcodePhotoBtn').onclick=()=>$('barcodePhotoInput').click();
$('barcodePhotoInput').onchange=e=>scanBarcodePhoto(e.target.files?.[0]);
$('lookupBarcode').onclick=()=>lookupBarcodeFood($('barcodeInput').value);
$('foodDialog').addEventListener('close',stopBarcodeScanner);
