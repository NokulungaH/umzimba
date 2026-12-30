/* The exercise library. Add an exercise by adding one add(...) call.
 *
 * add(id, name, main muscles, helper muscles, equipment, level, drawing, steps, watch out)
 *   equipment: every item is needed. 'a|b' means either one works. Empty = body weight only.
 *   level: 1 beginner, 2 intermediate, 3 advanced
 *   drawing: poses a (start) and b (finish); see js/figure.js for how angles work.
 */
(function () {
  const all = [];
  const add = (id, name, primary, secondary, needs, level, anim, steps, tip) => {
    const list = (s) => s ? s.split(' ') : [];
    all.push({ id, name, primary: list(primary), secondary: list(secondary), needs: list(needs), level, anim, steps, tip });
  };

  /* ---- shared starting positions ---- */
  const stand = { pin: 'ankle', at: [150, 5], shin: 90, thigh: 90, torso: 90, ua: -90, fa: -85 };
  const S = (o) => ({ ...stand, ...o });
  const front = { pin: 'ankle', at: [169, 5], shin: 90, thigh: 90, torso: 90, ua: -82, fa: -84 };
  const F = (o) => ({ ...front, ...o });
  const onBench = (o) => ({ pin: 'hip', at: [185, 53], torso: 180, thigh: 172, shin: 90, ...o });
  const BENCH = [['bench', 88, 42, 122]];
  const onFloor = (o) => ({ pin: 'hip', at: [180, 13], torso: 180, thigh: 227, shin: 108, ua: -2, fa: 0, ...o });
  const MAT = [['mat', 60, 0, 200]];
  const pushTop = { pin: 'ankle', at: [80, 11], shin: 21, thigh: 21, torso: 21, hand: [212, 4], foot: -75, head: 8 };
  const pushLow = { ...pushTop, shin: 5, thigh: 5, torso: 5, head: 4 };
  const fours = (o) => ({ pin: 'hip', at: [112, 51], torso: 4, thigh: 90, shin: 0, thigh2: 90, shin2: 0, foot: 180, foot2: 180, hand: [166, 4], head: 6, ...o });
  const hinge = { shin: 80, thigh: 112, torso: 30 };

  /* ================= CHEST ================= */
  add('push-up', 'Push-up', 'chest', 'triceps shoulders abs', '', 1,
    { a: pushTop, b: pushLow, props: MAT },
    ['Place your hands on the floor a little wider than your shoulders and step your feet back.', 'Keep a straight line from head to heels and lower until your chest is just above the floor.', 'Push the floor away until your arms are straight again.'],
    'Hips sagging or sticking up. Squeeze your stomach and glutes to stay straight.');
  add('knee-push-up', 'Knee push-up', 'chest', 'triceps shoulders', '', 1,
    { a: { pin: 'hip', at: [148, 29], torso: 30, thigh: 30, shin: -30, foot: 150, hand: [196, 4], head: 6 }, b: { pin: 'hip', at: [153, 16], torso: 11, thigh: 11, shin: -30, foot: 150, hand: [196, 4], head: 4 }, props: MAT },
    ['Kneel, put your hands down in front of you and walk them forward until your body is straight from head to knees.', 'Bend your elbows and lower your chest towards the floor.', 'Push back up without letting your hips drop behind.'],
    'Bending at the hips. Your knees, hips and shoulders should move as one piece.');
  add('incline-push-up', 'Incline push-up', 'chest', 'triceps shoulders', '', 1,
    { a: { ...pushTop, shin: 44, thigh: 44, torso: 44, hand: [194, 54], foot: -50 }, b: { ...pushTop, shin: 30, thigh: 30, torso: 30, hand: [194, 54], foot: -60 }, props: [['box', 184, 0, 70, 50]] },
    ['Put your hands on something solid that cannot slide, such as a low wall or a step.', 'Walk your feet back until your body is straight, then lower your chest to the edge.', 'Push back to straight arms. A higher surface makes it easier.'],
    'Using a surface that moves. Test it with your weight first.');
  add('dumbbell-bench-press', 'Dumbbell bench press', 'chest', 'triceps shoulders', 'dumbbell bench', 1,
    { a: onBench({ ua: 90, fa: 90 }), b: onBench({ ua: -38, fa: 92 }), props: BENCH, held: 'dumbbell' },
    ['Lie on the bench with your feet flat and hold the dumbbells above your chest.', 'Lower them slowly to the sides of your chest, with elbows slightly tucked in.', 'Press up until your arms are straight.'],
    'Elbows flared straight out. Keep them about halfway between your sides and shoulder height.');
  add('barbell-bench-press', 'Barbell bench press', 'chest', 'triceps shoulders', 'barbell bench', 2,
    { a: onBench({ ua: 90, fa: 90 }), b: onBench({ ua: -38, fa: 92 }), props: BENCH, held: 'barbell' },
    ['Lie with your eyes under the bar, grip it just wider than your shoulders and lift it off the rack.', 'Lower the bar under control to the middle of your chest.', 'Press it back up over your shoulders.'],
    'Lifting heavy alone. Ask someone to spot you, or use safety bars.');
  add('dumbbell-floor-press', 'Dumbbell floor press', 'chest', 'triceps', 'dumbbell', 1,
    { a: onFloor({ ua: 90, fa: 90 }), b: onFloor({ ua: -8, fa: 90 }), props: MAT, held: 'dumbbell' },
    ['Lie on your back with your knees bent and hold the dumbbells above your chest.', 'Lower until the backs of your arms touch the floor.', 'Pause for a moment, then press back up.'],
    'Bouncing your elbows off the floor. Touch down gently.');
  add('incline-dumbbell-press', 'Incline dumbbell press', 'chest shoulders', 'triceps', 'dumbbell bench', 2,
    { a: { pin: 'hip', at: [178, 54], torso: 130, thigh: 172, shin: 90, ua: -50, fa: 90 }, b: { pin: 'hip', at: [178, 54], torso: 130, thigh: 172, shin: 90, ua: 86, fa: 90 }, props: [['incline', 170, 36, 130]], held: 'dumbbell' },
    ['Set the bench back to a low slope and sit with the dumbbells at your upper chest.', 'Press them up until your arms are straight above your shoulders.', 'Lower slowly to the start.'],
    'Setting the bench too steep, which turns it into a shoulder press.');
  add('band-chest-press', 'Band chest press', 'chest', 'triceps shoulders', 'band', 1,
    { a: S({ ua: -125, fa: 0 }), b: S({ ua: -4, fa: 0 }), props: [['post', 26, 160, 124], ['band', 34, 124]] },
    ['Fix the band behind you at chest height and hold an end in each hand.', 'Step forward until the band is snug, with your hands beside your chest.', 'Press straight ahead, then return slowly.'],
    'Fixing the band to something loose. Pull on it hard before you start.');

  /* ================= SHOULDERS ================= */
  add('dumbbell-shoulder-press', 'Dumbbell shoulder press', 'shoulders', 'triceps traps', 'dumbbell', 1,
    { view: 'front', a: F({ ua: -28, fa: 88 }), b: F({ ua: 74, fa: 94 }), held: 'dumbbell' },
    ['Stand tall with the dumbbells beside your ears and your elbows bent.', 'Press up until your arms are nearly straight.', 'Lower slowly back to ear height.'],
    'Leaning back. Tighten your stomach and keep your ribs down.');
  add('lateral-raise', 'Lateral raise', 'shoulders', 'traps', 'dumbbell', 1,
    { view: 'front', a: F({}), b: F({ ua: -2, fa: -8 }), held: 'dumbbell' },
    ['Stand with a light dumbbell in each hand at your sides.', 'Lift your arms out to the sides, with a small bend in the elbows, to shoulder height.', 'Lower slowly.'],
    'Swinging the weight up. If you need to swing, go lighter.');
  add('pike-push-up', 'Pike push-up', 'shoulders', 'triceps chest', '', 2,
    { a: { pin: 'ankle', at: [110, 11], shin: 65, thigh: 65, torso: -40, hand: [208, 4], foot: -40 }, b: { pin: 'ankle', at: [110, 11], shin: 52, thigh: 52, torso: -58, hand: [208, 4], foot: -50 }, props: MAT },
    ['Start in a push-up position, then walk your feet in and lift your hips high.', 'Bend your elbows and slowly lower the top of your head towards the floor, without touching it hard.', 'Push back up, keeping your hips high.'],
    'Letting it turn into a normal push-up. Your hips stay above your shoulders.');
  add('front-raise', 'Front raise', 'shoulders', 'chest', 'dumbbell', 1,
    { a: S({ ua: -84, fa: -82 }), b: S({ ua: 0, fa: 2 }), held: 'dumbbell' },
    ['Stand with the dumbbells in front of your thighs.', 'Lift them straight ahead to shoulder height with almost straight arms.', 'Lower slowly without leaning back.'],
    'Lifting above shoulder height with a heavy weight.');
  add('overhead-press', 'Barbell overhead press', 'shoulders', 'triceps traps abs', 'barbell', 2,
    { a: S({ ua: -55, fa: 88 }), b: S({ ua: 88, fa: 90 }), held: 'barbell' },
    ['Hold the bar at the front of your shoulders with your elbows just ahead of it.', 'Press the bar straight up, moving your head back slightly to let it pass.', 'Finish with the bar over the middle of your feet, then lower it.'],
    'Arching your lower back. Squeeze your glutes, and lift inside a rack with safety bars when you go heavier.');
  add('face-pull', 'Cable face pull', 'shoulders back', 'traps biceps', 'cable', 2,
    { a: S({ at: [120, 5], hand: [175, 148], bend: 1 }), b: S({ at: [120, 5], torso: 93, hand: [140, 158], bend: 1 }), props: [['post', 284, 210, 172], ['cable', 284, 172]], held: 'handle' },
    ['Set the cable at head height with a rope and step back with straight arms.', 'Pull the rope towards your face, with your elbows high and wide.', 'Squeeze behind your shoulders, then return slowly.'],
    'Going too heavy and leaning back to move the weight.');

  /* ================= BICEPS ================= */
  add('dumbbell-curl', 'Dumbbell curl', 'biceps', 'forearms', 'dumbbell', 1,
    { a: S({}), b: S({ ua: -86, fa: 58 }), held: 'dumbbell' },
    ['Stand with your palms facing forward and your elbows at your sides.', 'Curl the dumbbells up without moving your elbows.', 'Lower all the way down slowly.'],
    'Swinging your back to help. Keep your body still.');
  add('hammer-curl', 'Hammer curl', 'biceps forearms', '', 'dumbbell', 1,
    { a: S({}), b: S({ ua: -86, fa: 52 }), held: 'hammer' },
    ['Hold the dumbbells with your palms facing each other.', 'Curl up, keeping your thumbs on top.', 'Lower slowly to straight arms.'],
    'Letting your elbows drift forward.');
  add('barbell-curl', 'Barbell curl', 'biceps', 'forearms', 'barbell', 2,
    { a: S({ ua: -88, fa: -80 }), b: S({ ua: -84, fa: 55 }), held: 'barbell' },
    ['Hold the bar with palms facing forward, hands at shoulder width.', 'Curl the bar up to your upper chest with your elbows pinned to your sides.', 'Lower it slowly until your arms are straight.'],
    'Leaning back at the top. Use less weight and stand tall.');
  add('band-curl', 'Band curl', 'biceps', 'forearms', 'band', 1,
    { a: S({}), b: S({ ua: -86, fa: 55 }), props: [['bandfoot']] },
    ['Check the band for tears, stand on the middle of it and hold an end in each hand.', 'Curl your hands up to your shoulders.', 'Lower slowly, keeping tension on the band.'],
    'Letting the band snap you back down. The lowering counts too.');
  const hang = { pin: 'hand', at: [170, 185], torso: 90, ua: 90, fa: 90, thigh: 86, shin: 32, foot: -50 };
  add('chin-up', 'Chin-up', 'biceps back', 'forearms abs', 'bar', 3,
    { a: hang, b: { ...hang, ua: -50, fa: 102, torso: 97 }, props: [['bar', 170, 185]] },
    ['Hang from the bar with palms facing you, hands at shoulder width.', 'Pull your elbows down until your chin is over the bar.', 'Lower all the way to straight arms.'],
    'Kicking your legs. If you cannot do one yet, step up and lower yourself slowly instead.');

  /* ================= TRICEPS ================= */
  add('chair-dip', 'Chair dip', 'triceps', 'shoulders chest', '', 1,
    { a: { pin: 'shoulder', at: [148, 100], torso: 90, hand: [128, 47], toe: [221, 6], foot: 50 }, b: { pin: 'shoulder', at: [150, 78], torso: 90, hand: [128, 47], toe: [221, 6], foot: 50 }, props: [['chair', 78, 44, 56, -1]] },
    ['Put a sturdy chair against a wall and hold the front edge with your legs out in front.', 'Slide your hips off and bend your elbows until they are near a right angle.', 'Push back up to straight arms. Bend your knees to make it easier.'],
    'Going too deep, which strains the front of your shoulders. Stop if they hurt.');
  add('close-grip-push-up', 'Close-grip push-up', 'triceps', 'chest shoulders abs', '', 2,
    { a: { ...pushTop, hand: [206, 4] }, b: { ...pushLow, hand: [206, 4] }, props: MAT },
    ['Start in a push-up position with your hands directly under your shoulders.', 'Lower with your elbows brushing your sides.', 'Push up until your arms are straight.'],
    'Elbows drifting out. Keep them close so your triceps do the work.');
  add('overhead-triceps-extension', 'Overhead triceps extension', 'triceps', 'shoulders', 'dumbbell', 1,
    { a: S({ ua: 78, fa: 232 }), b: S({ ua: 84, fa: 90 }), held: 'dumbbell' },
    ['Hold one dumbbell with both hands above your head.', 'Bend your elbows and lower it behind your head.', 'Straighten your arms, keeping your upper arms still.'],
    'Elbows spreading wide. Point them forward.');
  add('triceps-pushdown', 'Cable triceps pushdown', 'triceps', 'forearms', 'cable', 1,
    { a: S({ torso: 84, ua: -92, fa: 38 }), b: S({ torso: 84, ua: -92, fa: -78 }), props: [['post', 216, 222, 212], ['cable', 216, 212]], held: 'handle' },
    ['Set the cable high and hold the handle with your elbows at your sides.', 'Push down until your arms are straight.', 'Let the handle rise slowly to chest height.'],
    'Leaning over the handle and pushing with your body.');
  add('skull-crusher', 'Dumbbell skull crusher', 'triceps', '', 'dumbbell bench', 2,
    { a: onBench({ ua: 98, fa: 92 }), b: onBench({ ua: 102, fa: 196 }), props: BENCH, held: 'dumbbell' },
    ['Lie on a bench with the dumbbells above your shoulders.', 'Bend only your elbows and lower the weights beside your head.', 'Straighten your arms again.'],
    'Starting too heavy. The weight passes close to your head, so keep control.');
  add('triceps-kickback', 'Triceps kickback', 'triceps', 'shoulders back', 'dumbbell', 1,
    { a: S({ ...hinge, ua: 200, fa: 275 }), b: S({ ...hinge, ua: 200, fa: 202 }), held: 'dumbbell' },
    ['Bend forward at your hips with a flat back and tuck your elbows up by your sides.', 'Straighten your arms behind you.', 'Bend your elbows slowly back to the start.'],
    'Dropping your elbows. Your upper arms stay level with your body.');

  /* ================= FOREARMS ================= */
  add('farmers-carry', "Farmer's carry", 'forearms', 'traps abs obliques', 'dumbbell|kettlebell', 1,
    { time: 2, a: { pin: 'hip', at: [160, 88], torso: 90, thigh: 112, shin: 96, thigh2: 75, shin2: 62, foot: 5, foot2: -30, ua: -92, fa: -88 }, b: { pin: 'hip', at: [160, 88], torso: 90, thigh: 75, shin: 62, thigh2: 112, shin2: 96, foot: -30, foot2: 5, ua: -92, fa: -88 }, held: 'suitcase' },
    ['Pick up a heavy weight in each hand and stand tall.', 'Walk slowly with small, steady steps.', 'Carry for 20 to 40 seconds, then put the weights down safely.'],
    'Rounding your shoulders. Keep your chest up and shoulders back.');
  add('dead-hang', 'Dead hang', 'forearms', 'back shoulders', 'bar', 1,
    { hold: true, a: { ...hang, thigh: 91, shin: 40 }, b: hang, props: [['bar', 170, 185]] },
    ['Use a fixed bar that can hold your weight. Hold it with both hands, palms facing away.', 'Lift your feet and hang with straight arms.', 'Hold for as long as your grip is comfortable, then step down.'],
    'Dropping off the bar. Use a step so your feet can find the floor.');
  add('reverse-curl', 'Reverse curl', 'forearms', 'biceps', 'barbell', 2,
    { a: S({ ua: -88, fa: -80 }), b: S({ ua: -86, fa: 40 }), held: 'barbell' },
    ['Hold the bar with your palms facing down.', 'Curl it up, keeping your wrists straight.', 'Lower slowly.'],
    'Letting your wrists fold back. Choose a lighter bar.');

  /* ================= ABS ================= */
  add('crunch', 'Crunch', 'abs', 'obliques', '', 1,
    { a: onFloor({ ua: 28, fa: 22 }), b: onFloor({ torso: 150, ua: 4, fa: 2, head: -8 }), props: MAT },
    ['Lie on your back with your knees bent and reach towards your knees.', 'Curl your head and shoulders off the floor.', 'Pause, then lower slowly.'],
    'Pulling your chin to your chest. Imagine holding an orange under it.');
  add('plank', 'Plank', 'abs', 'obliques shoulders glutes', '', 1,
    { hold: true, a: { pin: 'shoulder', at: [211, 35], torso: 24, ua: -90, fa: 0, toe: [79, 10], foot: -75, head: 4 }, b: { pin: 'shoulder', at: [211, 35], torso: 10, ua: -90, fa: 0, toe: [78, 11], foot: -75, head: 4 }, props: MAT },
    ['Rest on your forearms with your elbows under your shoulders.', 'Lift your hips until you are straight from head to heels.', 'Hold and keep breathing. Start with 15 to 20 seconds.'],
    'Hips sinking as you tire. Stop there and rest.');
  add('lying-leg-raise', 'Lying leg raise', 'abs', 'quads', '', 2,
    { a: onFloor({ at: [165, 13], thigh: 185, shin: 185, foot: 80 }), b: onFloor({ at: [165, 13], thigh: 266, shin: 266, foot: 170 }), props: [['mat', 70, 0, 200]] },
    ['Lie flat with your arms at your sides and your legs straight.', 'Lift your legs until they point up.', 'Lower slowly, stopping before your heels touch.'],
    'Your lower back lifting off the floor. Bend your knees if it does.');
  add('dead-bug', 'Dead bug', 'abs', 'obliques', '', 1,
    { a: onFloor({ at: [165, 13], thigh: 266, shin: 180, thigh2: 266, shin2: 180, foot: 85, foot2: 85, ua: 90, fa: 90, ua2: 86, fa2: 86 }), b: onFloor({ at: [165, 13], thigh: 190, shin: 188, thigh2: 266, shin2: 180, foot: 85, foot2: 85, ua: 90, fa: 90, ua2: 168, fa2: 168 }), props: MAT },
    ['Lie on your back with your arms up and your knees bent above your hips.', 'Lower one arm behind you and straighten the opposite leg.', 'Return, then swap sides.'],
    'Your lower back arching. Press it gently into the floor throughout.');
  add('mountain-climber', 'Mountain climber', 'abs', 'shoulders quads', '', 2,
    { time: 1.8, a: { pin: 'hip', at: [160, 44], torso: 18, hand: [212, 4], toe: [80, 11], toe2: [152, 13], foot: -75, foot2: -60, head: 8 }, b: { pin: 'hip', at: [160, 44], torso: 18, hand: [212, 4], toe: [152, 13], toe2: [80, 11], foot: -60, foot2: -75, head: 8 }, props: MAT },
    ['Start at the top of a push-up.', 'Bring one knee towards your chest.', 'Switch legs in a steady rhythm.'],
    'Bouncing your hips up and down. Slow down and keep them level.');
  const hang2 = { ...hang, at: [170, 196] };
  add('hanging-knee-raise', 'Hanging knee raise', 'abs', 'forearms obliques', 'bar', 3,
    { a: { ...hang2, thigh: 90, shin: 48 }, b: { ...hang2, thigh: 192, shin: 92, foot: -10, torso: 96 }, props: [['bar', 170, 196]] },
    ['Hang from the bar with straight arms.', 'Lift your knees to hip height or higher.', 'Lower slowly without swinging.'],
    'Using a swing to lift your legs. Pause at the bottom each time.');

  /* ================= OBLIQUES ================= */
  const sp = { pin: 'hip', ua: 75, fa: 75, ua2: -90, fa2: 180 };
  add('side-plank', 'Side plank', 'obliques', 'abs shoulders glutes', '', 2,
    { view: 'front', hold: true, a: { ...sp, at: [169, 22], torso: 150, thigh: 174, shin: 174, thigh2: 174, shin2: 174 }, b: { ...sp, at: [170, 38], torso: 165, thigh: 163, shin: 163, thigh2: 163, shin2: 163 }, props: MAT },
    ['Lie on your side with your elbow under your shoulder and your legs straight.', 'Lift your hips until your body is in a straight line.', 'Hold for 10 to 30 seconds, then swap sides.'],
    'Rolling forward. Keep your top shoulder stacked over the bottom one.');
  const by = { at: [160, 13], torso: 152, ua: 80, fa: 215, head: -6 };
  add('bicycle-crunch', 'Bicycle crunch', 'obliques abs', '', '', 2,
    { time: 3, a: onFloor({ ...by, thigh: 284, shin: 168, thigh2: 198, shin2: 190, foot: 80, foot2: 80 }), b: onFloor({ ...by, thigh: 198, shin: 190, thigh2: 284, shin2: 168, foot: 80, foot2: 80 }), props: MAT },
    ['Lie on your back with your hands beside your head and shoulders lifted.', 'Bring one knee in and turn the opposite elbow towards it.', 'Switch sides slowly, straightening the other leg.'],
    'Rushing and pulling on your neck. Turn from your ribs.');
  add('side-bend', 'Dumbbell side bend', 'obliques', 'lowerback', 'dumbbell|kettlebell', 1,
    { view: 'front', a: F({ torso: 70, ua: -90, fa: -90, ua2: 165, fa2: 20 }), b: F({ torso: 93, ua: -86, fa: -88, ua2: 175, fa2: 40 }), held: 'dumbbell1' },
    ['Stand tall with one weight at your side and your other hand by your head.', 'Bend slowly to the side of the weight.', 'Pull yourself upright using your waist. Swap sides.'],
    'Leaning forward or back. Move only sideways.');

  /* ================= TRAPS ================= */
  add('dumbbell-shrug', 'Dumbbell shrug', 'traps', 'forearms', 'dumbbell', 1,
    { view: 'back', a: F({ shrug: -2 }), b: F({ shrug: 8 }), held: 'dumbbell' },
    ['Stand with a dumbbell in each hand.', 'Lift your shoulders straight up towards your ears.', 'Hold for a second, then lower slowly.'],
    'Rolling your shoulders in circles. Go straight up and down.');
  add('barbell-shrug', 'Barbell shrug', 'traps', 'forearms', 'barbell', 2,
    { view: 'front', a: F({ shrug: -2, ua: -86, fa: -88 }), b: F({ shrug: 8, ua: -86, fa: -88 }), held: 'barbell' },
    ['Hold a barbell in front of your thighs with straight arms.', 'Lift your shoulders as high as you can.', 'Pause, then lower with control.'],
    'Bending your elbows to help. Your arms are only hooks.');
  add('prone-y-raise', 'Floor Y raise', 'traps', 'shoulders back', '', 1,
    { a: { pin: 'hip', at: [130, 13], torso: 1, thigh: 0, shin: 0, foot: 185, ua: 0, fa: 0 }, b: { pin: 'hip', at: [130, 13], torso: 7, thigh: 0, shin: 0, foot: 185, ua: 26, fa: 26 }, props: [['mat', 30, 0, 230]] },
    ['Lie face down with your arms reaching overhead in a Y shape, thumbs up.', 'Lift your arms and chest slightly, squeezing between your shoulder blades.', 'Hold for a second and lower.'],
    'Looking up. Keep your eyes on the floor so your neck stays long.');

  /* ================= BACK ================= */
  add('pull-up', 'Pull-up', 'back', 'biceps forearms traps', 'bar', 3,
    { view: 'back', a: { pin: 'hip', at: [160, 92], thigh: 90, shin: 90, ua: 80, fa: 80, grip: [40, 196] }, b: { pin: 'hip', at: [160, 125], thigh: 90, shin: 90, ua: 80, fa: 80, grip: [40, 196] }, props: [['barfront', 80, 196, 160]] },
    ['Hold the bar with palms facing away, hands wider than your shoulders.', 'Pull your elbows down towards your ribs until your chin clears the bar.', 'Lower slowly to straight arms.'],
    'Doing half repetitions. If you cannot do one yet, step up on a box and lower yourself slowly.');
  add('lat-pulldown', 'Lat pulldown', 'back', 'biceps forearms', 'cable', 1,
    { a: { pin: 'hip', at: [140, 52], torso: 93, thigh: 174, shin: 90, hand: [157, 158] }, b: { pin: 'hip', at: [140, 52], torso: 98, thigh: 174, shin: 90, hand: [154, 112] }, props: [['box', 116, 0, 44, 40], ['box', 164, 60, 26, 8], ['post', 236, 236, 230], ['cable', 158, 236]], held: 'handle' },
    ['Sit with your thighs under the pad and hold the bar wider than your shoulders.', 'Pull the bar to your upper chest, leading with your elbows.', 'Let it rise slowly until your arms are straight.'],
    'Pulling the bar behind your neck. Bring it to the front.');
  add('one-arm-row', 'One-arm dumbbell row', 'back', 'biceps traps', 'dumbbell bench', 1,
    { a: { pin: 'ankle', at: [120, 5], shin: 88, thigh: 95, torso: 6, ua: -90, fa: -90, hand2: [180, 47], thigh2: 120, shin2: 0, foot2: 180, head: 6 }, b: { pin: 'ankle', at: [120, 5], shin: 88, thigh: 95, torso: 6, ua: -168, fa: -88, hand2: [180, 47], thigh2: 120, shin2: 0, foot2: 180, head: 6 }, props: [['bench', 84, 45, 140]], held: 'dumbbell' },
    ['Put one knee and one hand on the bench, with your back flat.', 'Pull the dumbbell up towards your hip.', 'Lower until your arm is straight. Swap sides.'],
    'Twisting your body to lift. Keep your shoulders level.');
  add('dumbbell-pullover', 'Dumbbell pullover', 'back chest', 'triceps', 'dumbbell bench', 2,
    { a: onBench({ ua: 92, fa: 92 }), b: onBench({ ua: 160, fa: 168 }), props: BENCH, held: 'dumbbell' },
    ['Lie on the bench and hold one dumbbell above your chest with both hands.', 'Lower it in an arc behind your head until you feel a stretch.', 'Pull it back over your chest.'],
    'Letting your ribs flare up. Go only as far as is comfortable.');
  const inv = { pin: 'ankle', at: [235, 8], foot: 85, hand: [103, 92] };
  add('inverted-row', 'Inverted row', 'back', 'biceps traps', 'bar', 2,
    { a: { ...inv, shin: 168, thigh: 168, torso: 168 }, b: { ...inv, shin: 152, thigh: 152, torso: 152 }, props: [['lowbar', 103, 92]] },
    ['Set a fixed bar at about waist height, check that it cannot roll or tip, and lie underneath it with your heels on the floor.', 'Hold the bar, keep your body straight and pull your chest up to it.', 'Lower slowly. A higher bar makes it easier.'],
    'Hips dropping. Stay as stiff as a plank.');
  add('barbell-row', 'Barbell bent-over row', 'back', 'biceps lowerback traps', 'barbell', 2,
    { a: S({ ...hinge, ua: -88, fa: -90 }), b: S({ ...hinge, ua: -162, fa: -78 }), held: 'barbell' },
    ['Hold the bar, bend your knees slightly and lean forward from your hips with a flat back.', 'Pull the bar to your lower ribs.', 'Lower it until your arms are straight.'],
    'Rounding your back. If you cannot keep it flat, use less weight.');
  add('seated-cable-row', 'Seated cable row', 'back', 'biceps traps', 'cable', 1,
    { a: { pin: 'hip', at: [120, 46], torso: 80, toe: [198, 24], foot: 70, hand: [180, 80] }, b: { pin: 'hip', at: [120, 46], torso: 94, toe: [198, 24], foot: 70, hand: [138, 68] }, props: [['box', 84, 0, 60, 34], ['box', 210, 0, 6, 50], ['post', 280, 120, 78], ['cable', 280, 78]], held: 'handle' },
    ['Sit with your feet on the plate and knees slightly bent.', 'Pull the handle to your stomach and squeeze your shoulder blades together.', 'Straighten your arms slowly.'],
    'Rocking back and forth. Only your arms and shoulders should move much.');
  add('band-row', 'Band row', 'back', 'biceps traps', 'band', 1,
    { a: S({ at: [120, 5], ua: -22, fa: -14 }), b: S({ at: [120, 5], ua: -135, fa: 2 }), props: [['post', 284, 160, 118], ['band', 284, 118]] },
    ['Fix the band in front of you at chest height to something that cannot move and step back until it is snug.', 'Pull your elbows back past your sides.', 'Return slowly with your chest up.'],
    'Shrugging your shoulders. Keep them away from your ears.');

  /* ================= LOWER BACK ================= */
  add('superman', 'Superman', 'lowerback', 'glutes back', '', 1,
    { a: { pin: 'hip', at: [130, 13], torso: 1, thigh: 0, shin: 0, foot: 185, ua: 0, fa: 0 }, b: { pin: 'hip', at: [130, 13], torso: 13, thigh: -12, shin: -15, foot: 172, ua: 18, fa: 18 }, props: [['mat', 30, 0, 230]] },
    ['Lie face down with your arms stretched out in front.', 'Lift your arms, chest and legs a little off the floor.', 'Hold for two seconds, then lower.'],
    'Lifting as high as you can. A small, smooth lift is enough.');
  add('bird-dog', 'Bird dog', 'lowerback', 'glutes abs', '', 1,
    { a: fours({ ua2: -108, fa2: -70 }), b: fours({ thigh: 2, shin: -2, ua2: 6, fa2: 6 }), props: MAT },
    ['Kneel on all fours, with hands under shoulders and knees under hips.', 'Stretch one arm forward and the opposite leg back.', 'Hold for two seconds, return, then swap sides.'],
    'Tilting your hips. Imagine balancing a cup of tea on your back.');
  add('good-morning', 'Barbell good morning', 'lowerback hamstrings', 'glutes', 'barbell', 3,
    { a: S({ ua: -112, fa: 108 }), b: S({ shin: 86, thigh: 112, torso: 22, ua: -180, fa: 42 }), held: 'barbell-back' },
    ['Rest a light bar across your upper back, not on your neck.', 'Push your hips back and lean forward with a flat back.', 'Squeeze your glutes to stand up tall.'],
    'Using heavy weight. Learn it with an empty bar.');
  add('deadlift', 'Barbell deadlift', 'lowerback glutes hamstrings', 'quads traps forearms', 'barbell', 3,
    { a: S({ shin: 66, thigh: 155, torso: 22, ua: -94, fa: -92 }), b: S({ ua: -86, fa: -88 }), held: 'barbell' },
    ['Stand with the bar over the middle of your feet, bend down and grip it.', 'Flatten your back, then push the floor away and stand up with the bar close to your legs.', 'Push your hips back to lower it.'],
    'Rounding your back or jerking the bar. Build tension first, then lift.');

  /* ================= GLUTES ================= */
  add('glute-bridge', 'Glute bridge', 'glutes', 'hamstrings', '', 1,
    { a: { pin: 'shoulder', at: [105, 13], torso: 180, toe: [202, 5], ua: -5, fa: -2 }, b: { pin: 'shoulder', at: [105, 13], torso: 212, toe: [202, 5], ua: -5, fa: -2, head: -28 }, props: MAT },
    ['Lie on your back with knees bent and feet flat.', 'Push through your heels and lift your hips until your body is straight from knees to shoulders.', 'Squeeze your glutes, then lower.'],
    'Arching your lower back at the top. Stop when you are straight.');
  add('hip-thrust', 'Barbell hip thrust', 'glutes', 'hamstrings quads', 'barbell bench', 2,
    { a: { pin: 'shoulder', at: [112, 58], torso: 140, toe: [212, 5], ua: -22, fa: -28 }, b: { pin: 'shoulder', at: [112, 58], torso: 180, toe: [212, 5], ua: 14, fa: 8, head: -24 }, props: [['bench', 50, 44, 66]], held: 'barbell-hip' },
    ['Put the bench against a wall so it cannot slide, and sit against it with the bar over your hips. Use a pad or towel under it.', 'Push through your heels and lift until your hips are level with your knees.', 'Pause, then lower.'],
    'Pushing from your toes. Your shins should be upright at the top.');
  add('kettlebell-swing', 'Kettlebell swing', 'glutes hamstrings', 'lowerback shoulders', 'kettlebell', 2,
    { time: 2, a: S({ shin: 82, thigh: 126, torso: 26, ua: -122, fa: -126, kb: -140 }), b: S({ ua: -4, fa: 0, kb: 0 }), held: 'kettlebell' },
    ['Hold the kettlebell with both hands and swing it back between your legs.', 'Snap your hips forward so the bell floats to chest height.', 'Let it fall and push your hips back again.'],
    'Rounding your back or lifting with your arms. Keep your back flat and let your hips do the work.');
  add('donkey-kick', 'Donkey kick', 'glutes', 'hamstrings', '', 1,
    { a: fours({}), b: fours({ thigh: -4, shin: -88 }), props: MAT },
    ['Kneel on all fours.', 'Keep one knee bent and push that foot up towards the ceiling.', 'Lower without touching the floor and repeat, then swap sides.'],
    'Arching your back to get higher. Stop when your thigh is level.');
  const sl = { pin: 'hip', at: [170, 22], torso: 179, thigh2: 180, shin2: 180, ua: -28, fa: -80, ua2: 178, fa2: 178 };
  add('side-lying-leg-raise', 'Side-lying leg raise', 'glutes', 'obliques', '', 1,
    { view: 'back', a: { ...sl, thigh: 180, shin: 180 }, b: { ...sl, thigh: 212, shin: 212 }, props: [['mat', 40, 0, 240]] },
    ['Lie on your side with your legs straight and your head on your arm.', 'Lift your top leg, with toes pointing forward.', 'Lower slowly. Swap sides after your set.'],
    'Rolling back as you lift. Keep your hips stacked.');

  /* ================= QUADS ================= */
  const low = { shin: 60, thigh: 170, torso: 56 };
  add('squat', 'Bodyweight squat', 'quads glutes', 'hamstrings', '', 1,
    { a: S({ ua: -60, fa: -50 }), b: S({ ...low, ua: 2, fa: 4 }) },
    ['Stand with your feet about shoulder-width apart.', 'Sit back and down, reaching your arms forward for balance.', 'Push through your whole foot to stand up.'],
    'Knees falling inwards. Push them out in line with your toes.');
  add('goblet-squat', 'Goblet squat', 'quads glutes', 'abs', 'dumbbell|kettlebell', 1,
    { a: S({ ua: -66, fa: 74 }), b: S({ ...low, torso: 64, ua: -72, fa: 70 }), held: 'goblet' },
    ['Hold one weight upright against your chest.', 'Squat down between your knees, keeping your chest up.', 'Stand up tall.'],
    'Letting the weight pull you forward. Keep it close.');
  add('back-squat', 'Barbell back squat', 'quads glutes', 'hamstrings lowerback', 'barbell', 2,
    { a: S({ ua: -112, fa: 108 }), b: S({ ...low, ua: -146, fa: 74 }), held: 'barbell-back' },
    ['Rest the bar across your upper back, not on your neck, and step out of the rack.', 'Squat until your thighs are about level with the floor.', 'Drive up through your whole foot.'],
    'Heels lifting. Use a rack with safety bars when you go heavier.');
  const lungeUp = { pin: 'ankle', at: [180, 5], shin: 90, thigh: 90, torso: 90, thigh2: 90, shin2: 90, foot: 0, foot2: 0 };
  const lungeDn = { pin: 'ankle', at: [180, 5], shin: 88, thigh: 172, torso: 88, thigh2: 82, shin2: -4, foot: 0, foot2: -68 };
  add('reverse-lunge', 'Reverse lunge', 'quads glutes', 'hamstrings', '', 1,
    { a: { ...lungeUp, ua: -90, fa: -86 }, b: { ...lungeDn, ua: -70, fa: 40 } },
    ['Stand tall with your feet hip-width apart.', 'Step one foot back and lower until both knees are bent to about a right angle.', 'Push through your front foot to return. Swap sides.'],
    'Taking a narrow step, as if on a tightrope. Keep your feet hip-width apart.');
  add('dumbbell-lunge', 'Dumbbell lunge', 'quads glutes', 'hamstrings forearms', 'dumbbell', 2,
    { a: { ...lungeUp, ua: -90, fa: -88 }, b: { ...lungeDn, ua: -90, fa: -88 }, held: 'suitcase' },
    ['Hold a dumbbell in each hand at your sides.', 'Step back and lower until your back knee is just above the floor.', 'Push through your front foot to stand. Swap sides.'],
    'Banging your back knee on the floor. Lower with control.');
  const bss = { pin: 'ankle', at: [180, 5], toe2: [104, 50], foot2: 200, ua: -90, fa: -88 };
  add('bulgarian-split-squat', 'Bulgarian split squat', 'quads glutes', 'hamstrings', 'dumbbell bench', 3,
    { a: { ...bss, shin: 87, thigh: 108, torso: 84 }, b: { ...bss, shin: 78, thigh: 162, torso: 76 }, props: [['bench', 56, 44, 60]], held: 'suitcase' },
    ['Stand a step in front of a bench and rest the top of your back foot on it.', 'Lower straight down until your front thigh is about level.', 'Push through your front foot to stand. Swap sides.'],
    'Standing too close to the bench. Put the weights down, step further forward and start again, so your front heel stays down.');
  add('wall-sit', 'Wall sit', 'quads', 'glutes calves', '', 1,
    { hold: true, a: { pin: 'hip', at: [121, 76], torso: 90, toe: [165, 5], ua: -90, fa: -88 }, b: { pin: 'hip', at: [121, 48], torso: 90, toe: [165, 5], ua: -84, fa: -40 }, props: [['wall', 100]] },
    ['Lean your back against a wall and walk your feet out.', 'Slide down until your thighs are level with the floor.', 'Hold and breathe. Start with 20 seconds.'],
    'Pushing your hands on your thighs. Let your legs do the work.');
  add('step-up', 'Step-up', 'quads glutes', 'hamstrings calves', '', 1,
    { a: { pin: 'hip', at: [152, 88], torso: 78, toe: [190, 35], toe2: [140, 7], foot2: -10, ua: -100, fa: -60 }, b: { pin: 'hip', at: [189, 120], torso: 90, toe: [190, 35], toe2: [180, 36], foot2: 0, ua: -90, fa: -86 }, props: [['box', 168, 0, 66, 30]] },
    ['Place one whole foot on a solid step or low box.', 'Push through that foot to stand up on the step.', 'Lower back down slowly. Swap sides.'],
    'Pushing off the back foot. Let the top leg do the lifting.');
  const lp = { pin: 'hip', at: [112, 46], torso: 130, foot: 128, ua: -72, fa: -30 };
  add('leg-press', 'Leg press', 'quads glutes', 'hamstrings', 'machine', 1,
    { a: { ...lp, toe: [158, 84] }, b: { ...lp, toe: [178, 98] }, props: [['padline', 98, 33, 58, 81], ['padline', 98, 30, 134, 28], ['line', 100, 26, 100, 0], ['line', 66, 70, 66, 0], ['line', 150, 40, 270, 134], ['line', 250, 118, 250, 0], ['legplate', 236, 144]] },
    ['Sit with your back flat on the pad and your feet at shoulder width on the plate.', 'Lower the weight until your knees are at about a right angle.', 'Push away without locking your knees.'],
    'Your lower back curling off the pad. Do not go so deep.');
  const le = { pin: 'hip', at: [126, 63], torso: 98, thigh: 180, ua: -100, fa: -60 };
  add('leg-extension', 'Leg extension', 'quads', '', 'machine', 1,
    { a: { ...le, shin: 86, foot: 5 }, b: { ...le, shin: 182, foot: 82 }, props: [['chair', 104, 51, 60, 0], ['padline', 106, 60, 98, 118], ['shinroll', 170, 63, 90]] },
    ['Sit with your knees at the edge of the seat and the pad on your lower shins.', 'Straighten your legs.', 'Lower slowly until your knees are bent again.'],
    'Kicking the weight up. Take two seconds each way.');

  /* ================= HAMSTRINGS ================= */
  add('romanian-deadlift', 'Romanian deadlift', 'hamstrings glutes', 'lowerback forearms', 'dumbbell|barbell', 2,
    { a: S({ ua: -86, fa: -88 }), b: S({ shin: 87, thigh: 120, torso: 14, ua: -94, fa: -92 }), held: 'dumbbell' },
    ['Stand holding the weights in front of your thighs with soft knees.', 'Push your hips back and slide the weights down your legs, keeping your back flat.', 'Stop when you feel a stretch behind your thighs, then stand up.'],
    'Turning it into a squat. Your knees hardly bend more as you go down.');
  add('leg-curl', 'Lying leg curl', 'hamstrings', 'calves', 'machine', 1,
    { a: { pin: 'hip', at: [152, 57], torso: 1, thigh: 0, shin: 4, foot: 200, ua: -62, fa: -10 }, b: { pin: 'hip', at: [152, 57], torso: 1, thigh: 0, shin: -104, foot: 160, ua: -62, fa: -10 }, props: [['bench', 114, 45, 116], ['shinroll', 108, 57, -90]] },
    ['Lie face down with your knees just off the edge and the pad behind your ankles.', 'Curl your heels towards your glutes.', 'Lower slowly.'],
    'Lifting your hips off the bench. Use less weight.');
  add('long-lever-bridge', 'Long-lever bridge', 'hamstrings', 'glutes', '', 2,
    { a: { pin: 'shoulder', at: [100, 13], torso: 180, toe: [226, 8], foot: 60, ua: -5, fa: -2 }, b: { pin: 'shoulder', at: [100, 13], torso: 204, toe: [226, 8], foot: 60, ua: -5, fa: -2, head: -20 }, props: [['mat', 50, 0, 200]] },
    ['Lie on your back and place your heels further away than in a normal bridge.', 'Dig your heels in and lift your hips.', 'Hold for two seconds, then lower.'],
    'Cramping behind the thighs. Bring your feet closer until you are stronger.');

  /* ================= CALVES ================= */
  add('calf-raise', 'Standing calf raise', 'calves', '', '', 1,
    { a: S({}), b: S({ at: [150, 17], foot: -42 }) },
    ['Stand tall near a wall for balance.', 'Rise onto the balls of your feet as high as you can.', 'Pause, then lower slowly.'],
    'Bouncing. Pause at the top of every repetition.');
  add('single-leg-calf-raise', 'Single-leg calf raise', 'calves', '', '', 2,
    { a: S({ at: [150, 25], foot: 24, thigh2: 98, shin2: 22, foot2: -60 }), b: S({ at: [151, 43], foot: -42, thigh2: 98, shin2: 22, foot2: -60 }), props: [['box', 156, 0, 60, 25]] },
    ['Stand on the edge of a step on the ball of one foot and hold something for balance.', 'Let your heel drop below the step.', 'Rise as high as you can, then lower slowly. Swap sides.'],
    'Doing it without support. Keep a hand on a wall or rail.');
  add('dumbbell-calf-raise', 'Dumbbell calf raise', 'calves', 'forearms', 'dumbbell', 1,
    { a: S({ fa: -88 }), b: S({ at: [150, 17], foot: -42, fa: -88 }), held: 'suitcase' },
    ['Hold a dumbbell in each hand at your sides.', 'Rise onto the balls of your feet.', 'Pause, then lower slowly.'],
    'Rolling onto the outside of your feet. Press through your big toe.');

  /* ================= INNER THIGHS ================= */
  const wideUp = { pin: 'ankle', at: [199, 5], shin: 110, thigh: 111, torso: 90 };
  const wideDn = { pin: 'ankle', at: [199, 5], shin: 75, thigh: 163, torso: 90 };
  add('sumo-squat', 'Sumo squat', 'adductors quads', 'glutes', '', 1,
    { view: 'front', a: { ...wideUp, ua: -70, fa: 148 }, b: { ...wideDn, ua: -70, fa: 148 } },
    ['Stand with your feet wide and your toes turned out.', 'Lower straight down, pushing your knees out over your toes.', 'Squeeze your inner thighs to stand up.'],
    'Knees caving in. Only go as wide as you can control.');
  add('dumbbell-sumo-squat', 'Dumbbell sumo squat', 'adductors glutes', 'quads', 'dumbbell|kettlebell', 1,
    { view: 'front', a: { ...wideUp, ua: -106, fa: -108 }, b: { ...wideDn, ua: -106, fa: -108 }, held: 'dumbbell1' },
    ['Stand wide with your toes out and hold one weight with both hands between your legs.', 'Lower straight down with your chest up.', 'Push through your heels to stand.'],
    'Leaning forward to reach the floor. Stay upright.');
  const sideL = { pin: 'hip', torso: 90, thigh: 90, shin: 90, feet: [206, 5, 108, 5], ua: -70, fa: 148 };
  add('side-lunge', 'Side lunge', 'adductors glutes', 'quads', '', 2,
    { view: 'front', a: { ...sideL, at: [160, 80] }, b: { ...sideL, at: [180, 58], torso: 84 } },
    ['Stand with your feet wide apart and pointing forward.', 'Bend one knee and sit back over that foot, keeping the other leg straight.', 'Push back to the middle and swap sides.'],
    'Lifting the heel of your bent leg. Sit back more.');

  /* ================= NO EQUIPMENT PULLING ================= */
  add('towel-curl', 'Towel curl', 'biceps', 'forearms', '', 1,
    { a: { pin: 'hip', at: [150, 91], torso: 90, thigh: 130, shin: 100, thigh2: 90, shin2: 90, foot: 0, ua: -88, fa: -40 }, b: { pin: 'hip', at: [150, 91], torso: 90, thigh: 162, shin: 97, thigh2: 90, shin2: 90, foot: 0, ua: -86, fa: 40 }, props: [['towelfoot']] },
    ['Stand with your back against a wall and loop a towel under one foot, holding both ends.', 'Curl the towel up while your leg pushes down against it.', 'Lower slowly, still pushing. Swap legs after your set.'],
    'Letting the leg go loose. Your leg is the weight, so keep it pushing.');
  const dr = { pin: 'ankle', at: [178, 5], hand: [186, 120], foot: 0 };
  add('doorway-row', 'Doorway row', 'back', 'biceps forearms', '', 1,
    { a: { ...dr, shin: 110, thigh: 110, torso: 110 }, b: { ...dr, shin: 97, thigh: 97, torso: 97 }, props: [['wall', 184]] },
    ['Stand close to a solid door frame and hold it with both hands at chest height.', 'Lean back with a straight body until your arms are straight.', 'Pull your chest towards the frame, squeezing your shoulder blades together.'],
    'Holding the door instead of the frame. Wear shoes that grip so your feet cannot slide.');
  add('wrist-rock', 'Wrist rock', 'forearms', 'shoulders', '', 1,
    { a: fours({ at: [104, 51], thigh: 98, thigh2: 98 }), b: fours({ at: [124, 49], thigh: 72, thigh2: 72, torso: 3 }), props: MAT },
    ['Kneel on all fours with your palms flat and fingers pointing forward.', 'Rock forward slowly until your shoulders are past your hands.', 'Rock back and repeat gently.'],
    'Pushing into pain. Move only as far as your wrists allow.');

  window.EXERCISES = all;
})();
