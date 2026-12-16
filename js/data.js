// All site content lives here. Add one line to add a class, program, exercise, meal or post.

// id, name, category, level, minutes, kcal (approx.), days, time, photo, about, benefits
const CLASSES = [
  ["strength","Strength Basics","Strength","Beginner",60,350,"Mon Wed","7 AM","squat","Learn squats, presses and pulls with good form.","Form coaching, Small groups, Weekly progress sheet"],
  ["power","Power Lifting","Strength","Advanced",75,420,"Tue Thu","6 PM","power","Build the three big lifts with a clear plan.","Platform and racks, Spotters, Peaking cycles"],
  ["muscle","Muscle Builder","Strength","Intermediate",60,380,"Fri Sat","8 AM","curl","Volume training for size and shape.","Split routines, Tempo work, Load tracking"],
  ["hiit","HIIT Blast","Cardio","Intermediate",45,500,"Mon Thu","7 PM","ropes","Short, hard intervals that burn fast.","Battle ropes, Heart rate zones, Quick finish"],
  ["spin","Spin Ride","Cardio","Beginner",45,450,"Wed Sat","6 PM","spin","Music-driven indoor cycling.","Low impact, Hill and sprint rounds, All levels"],
  ["run","Road Runners","Cardio","Beginner",60,520,"Sun","6 AM","runners","Group runs from 3 km up to 10 km.","Pace groups, Warm up drills, Race prep"],
  ["box","Boxing Club","Combat","Intermediate",60,560,"Tue Fri","6 PM","padwork","Footwork, pads and a serious sweat.","Gloves provided, Pad rounds, Core finisher"],
  ["spar","Fight Lab","Combat","Advanced",75,600,"Sat","5 PM","sparring","Controlled sparring for experienced boxers.","Head gear required, Coach refereed, Video notes"],
  ["cross","CrossFit WOD","Functional","Advanced",60,580,"Mon Wed Fri","5 PM","kettle","A new workout of the day, every day.","Kettlebells, Gymnastics, Scoreboard"],
  ["bootcamp","Team Bootcamp","Functional","Beginner",50,430,"Sat Sun","7 AM","team","Train in teams and finish together.","Partner drills, Sled push, Fun challenges"],
  ["yoga","Sunrise Yoga","Mind & Body","Beginner",60,200,"Tue Thu Sat","6 AM","yogaflow","Stretch, breathe and start the day calm.","Mats provided, Breath work, Flexibility"],
  ["mobility","Mobility Reset","Mind & Body","Beginner",40,160,"Sun","10 AM","mobility","Undo stiff hips and shoulders.","Joint care, Foam rolling, Recovery"],
].map(([id,name,cat,level,mins,kcal,days,time,img,about,points]) => ({ id,name,cat,level,mins,kcal,days:days.split(" "),time,img,about,points:points.split(", ") }));

const PROGRAMS = [
  { id:"start", name:"First 30 Days", weeks:4, per:3, img:"coach", goal:"Start training safely", plan:["Week 1: learn the movements","Week 2: add light weight","Week 3: three full body days","Week 4: first strength check"] },
  { id:"lean", name:"Lean and Fit", weeks:8, per:4, img:"sprint", goal:"Lose fat, keep muscle", plan:["2 strength days","2 interval days","8,000 steps a day","Protein at every meal"] },
  { id:"bulk", name:"Mass Gain", weeks:12, per:5, img:"back", goal:"Build muscle", plan:["Push, pull, legs split","Add weight every week","Small calorie surplus","8 hours of sleep"] },
  { id:"athlete", name:"Athlete Engine", weeks:10, per:5, img:"jump", goal:"Speed and stamina", plan:["Sprint work","Jumps and throws","Easy long cardio","Mobility after each day"] },
];

// id, name, muscle, sets, photo, steps, common mistake
const EXERCISES = [
  ["squat","Back Squat","Legs","4 x 8","squat","Bar on upper back|Sit down between the hips|Drive up through mid foot","Knees caving inward"],
  ["deadlift","Deadlift","Back","4 x 5","deadlift","Bar over mid foot|Flat back, chest up|Push the floor away","Rounding the lower back"],
  ["press","Overhead Press","Shoulders","4 x 8","press","Grip just outside shoulders|Squeeze glutes|Press straight up","Leaning back too far"],
  ["pullup","Pull Up","Back","3 x max","pullup","Start from a full hang|Pull elbows down|Chin over the bar","Swinging for momentum"],
  ["curl","Barbell Curl","Arms","3 x 12","curl","Elbows close to the body|Curl without swinging|Lower slowly","Using the hips to lift"],
  ["swing","Kettlebell Work","Full body","3 x 15","kettle","Hinge at the hips|Snap the hips forward|Keep the arms relaxed","Squatting the swing"],
  ["ropes","Battle Ropes","Cardio","6 x 30 sec","ropes","Soft knees|Alternate waves|Breathe steadily","Holding the breath"],
  ["grip","Barbell Row","Back","4 x 10","grip","Hinge forward|Pull to the lower ribs|Pause, then lower","Jerking the bar"],
].map(([id,name,muscle,sets,img,steps,mistake]) => ({ id,name,muscle,sets,img,steps:steps.split("|"),mistake }));

// id, name, type, kcal, protein g, photo, items
const MEALS = [
  ["bowls","Power Lunch Boxes","Lunch",520,32,"prep","Brown rice, Chickpeas, Greens, Seeds"],
  ["plate","Egg and Greens Box","Breakfast",430,28,"bowl","Boiled eggs, Kale, Tomato, Olive oil"],
  ["chop","Fresh Chop Plate","Dinner",380,22,"veggies","Avocado, Eggs, Mushroom, Spring onion"],
  ["oats","Overnight Oat Jars","Breakfast",350,18,"jars","Oats, Curd, Fruit, Nuts"],
  ["salmon","Salmon and Lentils","Dinner",560,40,"fish","Salmon, Lentils, Lemon, Beetroot leaves"],
].map(([id,name,type,kcal,protein,img,items]) => ({ id,name,type,kcal,protein,img,items:items.split(", ") }));

const TRAINERS = [
  { id:"vikram", name:"Vikram", role:"Strength head coach", years:10, classes:["strength","power","muscle"], bio:"Teaches clean lifting before heavy lifting." },
  { id:"nisha", name:"Nisha", role:"Yoga and mobility", years:8, classes:["yoga","mobility"], bio:"Helps desk workers move without pain." },
  { id:"farhan", name:"Farhan", role:"Boxing coach", years:12, classes:["box","spar"], bio:"Footwork first, power second." },
  { id:"leena", name:"Leena", role:"Conditioning coach", years:7, classes:["hiit","cross","spin","bootcamp","run"], bio:"Loud, fair and always on time." },
];

const PLANS = [
  { id:"basic", name:"Basic", price:999, points:["Gym floor access","Locker","1 assessment"] },
  { id:"plus", name:"Plus", price:1799, points:["Everything in Basic","All group classes","Diet guide"], best:true },
  { id:"pro", name:"Pro", price:2999, points:["Everything in Plus","8 personal sessions","All gyms"] },
];

const PLACES = [
  { id:"hsr", name:"HSR Layout", img:"floor", hours:"5 AM to 11 PM", notes:["Free weights floor","Boxing ring","Showers"] },
  { id:"jayanagar", name:"Jayanagar", img:"studio", hours:"6 AM to 10 PM", notes:["Yoga studio","Women-only hours","Parking"] },
  { id:"hebbal", name:"Hebbal", img:"hall", hours:"24 hours", notes:["Open all night","CrossFit rig","Cafe corner"] },
];

const POSTS = [
  { id:"form", title:"Form before weight", img:"power", tag:"Training", text:["Good form lets you train for years without long breaks.","Film one set from the side and compare it with your coach's cues.","Add weight only when every rep looks the same."] },
  { id:"sleep", title:"Recovery is training", img:"meditate", tag:"Recovery", text:["Muscles grow between sessions, not during them.","Aim for seven to nine hours of sleep.","A light walk on rest days helps soreness."] },
  { id:"protein", title:"Protein made simple", img:"prep", tag:"Nutrition", text:["Include a protein food in every meal.","Eggs, paneer, lentils, curd, chicken and fish all count.","For medical diet needs, talk to a qualified professional."] },
  { id:"run", title:"Your first 5 km", img:"runners", tag:"Cardio", text:["Start by mixing one minute of jogging with two minutes of walking.","Train three days a week.","Slow enough to talk is the right speed."] },
];

const REVIEWS = [
  ["Sneha","HSR Layout",5,"Coaches correct my form every time."],
  ["Arun","Hebbal",5,"The 24 hour floor suits my night shift."],
  ["Fatima","Jayanagar",4,"Yoga mornings are the best part of my week."],
  ["Rohit","HSR Layout",5,"Boxing class is tough and friendly."],
];

const FAQS = [
  ["I have never trained. Can I join?","Yes. Start with the First 30 Days program and Beginner classes."],
  ["Is there a free trial?","This is a demo site. The trial form shows how a request would look."],
  ["What should I bring?","Shoes, a towel and water."],
  ["Can I freeze my membership?","Plus and Pro plans in this demo allow one freeze a year."],
  ["Are the BMI and calorie numbers medical advice?","No. They are general estimates only."],
];

const PHOTOS = ["hero","floor","studio","racks","hall","night","deadlift","back","squat","power","curl","grip","press","pullup","ropes","kettle","team","yogaflow","yogagroup","meditate","stretch","mobility","boxing","sparring","padwork","bag","runners","sprint","jump","coach","assess","spin","bike","dumbbells","weights"];
