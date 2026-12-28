// Original G1-style question bank. Every question was written for this project from
// general Ontario driving rules; none is copied from MTO, DriveTest or any test bank.
// Format: [id, section, topic, signId|null, prompt, [choices], answerIndex, explanation]
(function (root) {
  'use strict';
  const RAW = [
  // ---------------- SIGNS (60) ----------------
  ['s01','signs','Regulatory signs','stop','What must you do at this sign?','Come to a full stop, then go when it is safe','Slow down and go if no traffic is coming','Stop only if another vehicle is waiting','Sound your horn and continue',0,'An octagon always means stop. Stop completely at the stop line, crosswalk or edge of the intersection, check for traffic and pedestrians, and go only when it is safe.'],
  ['s02','signs','Regulatory signs','yield','What does this sign tell you to do?','Let traffic on or near the road you are entering go first','Stop and wait for a green light','Speed up to merge','You have the right of way',0,'A yield sign means you must slow down or stop if needed and give the right of way to traffic and pedestrians on or near the road you want to enter.'],
  ['s03','signs','Regulatory signs','do_not_enter','You are about to turn into a road with this sign. What should you do?','Do not enter; traffic on that road is coming toward you','Enter slowly and keep right','Enter only during the day','Enter if the road looks empty',0,'The red circle with a white bar means do not enter. It is often posted where a wrong-way driver would meet oncoming traffic, such as a freeway exit ramp.'],
  ['s04','signs','Regulatory signs','wrong_way','You see this sign facing you on a ramp. What does it mean?','You are driving against traffic and must turn around safely','The road ahead is closed for repairs','Two-way traffic begins ahead','You must stop and wait for a signal',0,'A "wrong way" sign means you have entered a road in the wrong direction. Pull over safely, and turn around when it is safe.'],
  ['s05','signs','Regulatory signs','max_speed','What does this sign show?','The highest speed allowed on this road in good conditions','The lowest speed allowed','The speed you should drive in bad weather','The average speed of traffic',0,'A white rectangular speed sign shows the maximum speed allowed in ideal conditions. You must drive slower when weather, traffic or visibility make the maximum unsafe.'],
  ['s06','signs','Regulatory signs','no_left_turn','What does this sign mean?','Left turns are not allowed here','Left turns are allowed only on green','Left lane ends ahead','You must turn left',0,'A red circle and slash over a left-turn arrow means left turns are prohibited at that intersection.'],
  ['s07','signs','Regulatory signs','no_right_turn','What does this sign mean?','Right turns are not allowed here','Right turns are allowed after stopping','You must turn right','The right lane is closed',0,'A red circle and slash over a right-turn arrow means you may not turn right at that intersection.'],
  ['s08','signs','Regulatory signs','no_u_turn','What does this sign tell drivers?','Do not turn around to go back the way you came','Do not turn left','No trucks allowed','U-turns are allowed only at night',0,'A red circle and slash over a U-shaped arrow means U-turns are not allowed at that location.'],
  ['s09','signs','Regulatory signs','no_stopping','What may you do where this sign is posted?','You may not stop at all, even for a moment','You may stop to drop off a passenger','You may stop to load goods','You may stop for up to five minutes',0,'"No stopping" is the strictest of the three rules: you may not stop your vehicle at all, except to obey traffic.'],
  ['s10','signs','Regulatory signs','no_parking','What may you do where this sign is posted?','Stop only to load or unload passengers or goods','Stop for as long as you like if you stay in the car','Not stop at all','Park for up to 15 minutes',0,'"No parking" still lets you stop briefly to load or unload people or goods. "No standing" allows only passengers, and "no stopping" allows nothing.'],
  ['s11','signs','Regulatory signs','no_passing','What does this sign mean?','Do not pass other vehicles on this stretch of road','Passing is allowed with care','Two-way traffic ahead','Keep right except to pass',0,'A red circle and slash over two cars side by side means passing is not allowed. Stay in your lane until a sign or marking shows passing is permitted again.'],
  ['s12','signs','Regulatory signs','no_bicycles','What does this sign mean?','Bicycles are not allowed on this road or path','A bicycle lane begins','Watch for cyclists crossing','Bicycle parking ahead',0,'A red circle and slash over a bicycle means cyclists are prohibited, often on freeways or certain paths.'],
  ['s13','signs','Regulatory signs','no_pedestrians','What does this sign mean?','People on foot are not allowed here','A pedestrian crossing is ahead','Pedestrians have the right of way','A school zone begins',0,'A red circle and slash over a walking person means pedestrians are prohibited, for example on a freeway ramp.'],
  ['s14','signs','Regulatory signs','one_way','What does this sign tell you?','Traffic on this road moves only in the direction of the arrow','You must turn right at the next corner','The road is closed to through traffic','Two-way traffic ahead',0,'A one-way sign means all traffic travels in the direction shown. Turn into the road only in that direction.'],
  ['s15','signs','Regulatory signs','keep_right','Where would you most likely see this sign?','At a traffic island or divider, telling you to pass on the right side','At a school crossing','Before a railway crossing','At a parking lot exit only',0,'A keep right sign is placed at islands, medians and obstructions to tell drivers to keep to the right of them.'],
  ['s16','signs','Regulatory signs','turn_right_only','What does this sign mean?','Traffic in this lane must turn right','Right turns are prohibited','The right lane ends','Merge right ahead',0,'A lane sign with a right-turn arrow and no straight arrow means vehicles in that lane must turn right.'],
  ['s17','signs','Regulatory signs','two_way_left_turn','What is the centre lane marked by this sign used for?','Left turns by traffic travelling in both directions','Passing slower traffic','Buses only','Through traffic in both directions',0,'A two-way left-turn lane lets drivers from both directions wait in the centre lane to turn left. Do not use it for passing or for driving long distances.'],
  ['s18','signs','Regulatory signs','left_turn_signal','What does the green circle on this sign mean?','Left turns may be made only when the left-turn signal shows green','Left turns are never allowed','Turn left only after stopping','The left lane is for buses',0,'This sign tells you that left turns are controlled by a separate traffic signal. Turn left only when that signal is green.'],
  ['s19','signs','Regulatory signs','parking_permitted','What does this sign mean?','Parking is allowed, following any times or limits shown','Parking is not allowed','Parking is for permit holders only','Stopping is not allowed',0,'A green circle around a "P" means parking is permitted. Read any tabs below it for time limits or hours.'],
  ['s20','signs','Regulatory signs','school_zone_speed','When does the 40 km/h limit on this sign apply?','When the lights on the sign are flashing','At all times','Only on weekends','Only when children are visible',0,'A school zone speed sign with flashing lights lowers the limit during the posted school times when the lights flash. Slow down and watch for children.'],
  ['s21','signs','Regulatory signs','accessible_parking','Who may park in a space marked with this sign?','A vehicle displaying a valid Accessible Parking Permit for the driver or a passenger','Any driver for up to 10 minutes','Anyone after business hours','Only taxis',0,'Accessible parking spaces are only for vehicles showing a valid permit that belongs to someone in the vehicle. The permit belongs to the person, not the car.'],
  ['s22','signs','Regulatory signs','hov_lane','Who may use a lane marked with this sign?','Buses and vehicles carrying at least the posted number of people','Any vehicle outside rush hour','Trucks only','Motorcycles never',0,'A high occupancy vehicle (HOV) lane is reserved for buses and vehicles with the minimum number of occupants shown, such as two or more.'],
  ['s23','signs','Regulatory signs','stop_line_here','What does this sign tell you?','Where to stop when the traffic signal is red','That the road is closed','That you must stop at all times','Where a school bus stops',0,'This sign marks the stop line at a signal. When the light is red, stop at the line and wait behind it.'],

  ['s24','signs','Warning signs','stop_ahead','How is this sign different from a stop sign?','It warns that a stop sign is coming up, so slow down and prepare to stop','It means stop right here','It means the stop sign is out of order','It applies only to trucks',0,'A yellow diamond with a stop sign symbol warns that a stop sign is ahead, often where it is hidden by a curve or hill. Slow down so you can stop safely.'],
  ['s25','signs','Warning signs','yield_ahead','What does this sign warn you about?','A yield sign is ahead','A school crossing is ahead','You must stop ahead','The road narrows',0,'A yellow diamond with a yield symbol warns that you will soon reach a yield sign. Ease off and be ready to give way.'],
  ['s26','signs','Warning signs','signal_ahead','What should you do when you see this sign?','Be ready to stop for traffic lights ahead','Speed up to make the light','Stop immediately','Turn around',0,'This sign warns that traffic signals are ahead, often where they are hard to see. Check the light and be ready to stop.'],
  ['s27','signs','Warning signs','curve_right','What does this sign tell you?','The road curves to the right ahead','You must turn right','A right turn is not allowed','The right lane ends',0,'A curved arrow on a yellow diamond warns of a curve ahead. Slow down before the curve and stay in your lane.'],
  ['s28','signs','Warning signs','sharp_turn_left','What does this sign warn you about?','A sharp turn to the left ahead','A left turn is required at a stop sign','No left turns','A side road on the left',0,'A right-angle arrow warns of a sharp turn. Slow down well before the turn.'],
  ['s29','signs','Warning signs','winding_road','What does this sign mean?','Several curves are coming, first one to the left or right','A single sharp turn','The road is slippery','A roundabout is ahead',0,'A winding arrow warns of a series of curves. Reduce speed and keep a steady line through them.'],
  ['s30','signs','Warning signs','slippery','What should you do when you see this sign and the road is wet?','Slow down and avoid sudden braking or steering','Speed up to keep traction','Use cruise control','Brake hard to test the road',0,'This sign warns that the road may be slippery when wet. Slow down, leave more space and make gentle movements.'],
  ['s31','signs','Warning signs','merge','What does this sign warn you about?','Traffic from another road will be joining yours','The road splits into two','A lane ends on the left','You must exit',0,'A merge sign warns that traffic will be entering from the side. Watch for vehicles joining and adjust your speed or lane if you can.'],
  ['s32','signs','Warning signs','divided_begins','What does this sign tell you?','The road ahead becomes divided, with a median separating traffic','The divided road ends','Two-way traffic begins','Keep left',0,'This sign shows traffic separating around a median. Keep to the right of the median.'],
  ['s33','signs','Warning signs','divided_ends','What does this sign tell you?','The median ends and you will meet traffic coming the other way','A divided highway begins','The road is closed','A one-way street begins',0,'This sign warns that the divided section ends and opposing traffic will no longer be separated by a median.'],
  ['s34','signs','Warning signs','two_way','What does this sign warn you about?','Traffic ahead moves in both directions','A divided highway begins','You are on a one-way street','Passing is not allowed',0,'Two arrows pointing in opposite directions warn that the road ahead carries two-way traffic, so oncoming vehicles will be in the lane beside you.'],
  ['s35','signs','Warning signs','lane_ends','What does this sign mean?','The right lane ends ahead, so move left when it is safe','The left lane ends','The road narrows on both sides','Right turns only',0,'This sign warns that the right lane ends. Drivers in that lane should merge left when there is a safe gap.'],
  ['s36','signs','Warning signs','narrow_bridge','What does this sign warn you about?','The bridge ahead is narrower than the road','A bridge is closed','A low bridge ahead','A bridge with a weight limit',0,'This sign warns that the bridge ahead is narrow. Slow down and watch for oncoming traffic.'],
  ['s37','signs','Warning signs','road_narrows','What does this sign mean?','The road becomes narrower ahead','A narrow bridge ahead','The right lane ends','A divided highway begins',0,'This sign warns that the road narrows on both sides. Reduce speed and keep to your lane.'],
  ['s38','signs','Warning signs','hill','What should you do when you see this sign?','Slow down before going down the steep hill','Speed up to climb the hill','Shift to neutral to save fuel','Stop at the top',0,'A steep hill sign warns of a downgrade. Slow down before the hill and use a lower gear if needed to control your speed.'],
  ['s39','signs','Warning signs','bump','What does this sign warn you about?','A bump in the road ahead','A dip in the road','A steep hill','Road work ahead',0,'This sign warns of a bump. Slow down so you keep control as you drive over it.'],
  ['s40','signs','Warning signs','deer','What should you do when you see this sign?','Watch for deer or other wildlife that may cross the road','Stop and wait for animals to pass','Sound your horn continuously','Speed up to clear the area',0,'A deer crossing sign marks areas where wildlife often cross. Scan both sides of the road, especially at dawn and dusk.'],
  ['s41','signs','Warning signs','pedestrian_ahead','What does this sign warn you about?','A pedestrian crossing is ahead','Pedestrians are not allowed','A school zone begins','A playground is nearby',0,'This sign warns that people may be crossing ahead. Slow down and be ready to yield.'],
  ['s42','signs','Warning signs','bicycle_ahead','What does this sign warn you about?','Cyclists may be crossing or riding near the road ahead','Bicycles are prohibited','A bicycle lane ends','A bike shop is nearby',0,'This sign warns that cyclists may cross or share the road ahead. Watch for them and leave space when passing.'],
  ['s43','signs','Warning signs','roundabout_ahead','What does this sign tell you?','A roundabout is ahead; slow down and prepare to yield','A traffic circle is closed','You must turn around','A sharp curve ahead',0,'This sign warns of a roundabout ahead. Slow down, yield to traffic already in the circle and enter when there is a safe gap.'],
  ['s44','signs','Warning signs','hidden_intersection','What does this sign warn you about?','An intersection ahead that is hard to see','A crossroad where you must stop','A railway crossing','A road that ends',0,'This sign warns of a concealed intersection. Slow down and watch for vehicles entering from the side road.'],
  ['s45','signs','Warning signs','railway_ahead','What does this sign warn you about?','A railway crossing is ahead','A railway station is ahead','Trains are not running','A streetcar stop ahead',0,'A yellow diamond with an X and "R" warns that a railway crossing is ahead. Slow down, look and listen, and be ready to stop.'],
  ['s46','signs','Warning signs','falling_rock','What does this sign warn you about?','Rocks may fall onto the road ahead','A gravel road begins','Construction trucks ahead','A quarry entrance',0,'This sign warns that rocks may fall onto the road. Watch for rocks on the pavement and do not stop in the area.'],
  ['s47','signs','Warning signs','truck_entrance','What does this sign warn you about?','Trucks may be entering or leaving the road ahead','Trucks are prohibited','A truck inspection station','A truck parking area',0,'This sign warns that trucks may enter the road from a nearby entrance. Watch for slow, large vehicles.'],
  ['s48','signs','Warning signs','school_bus_stop_ahead','What does this sign warn you about?','A school bus stop is ahead where the bus may be hard to see','A school crossing guard ahead','School buses are not allowed','A bus terminal ahead',0,'This sign warns of a school bus stop ahead, often over a hill or around a curve. Be ready to stop if the bus has its red lights flashing.'],
  ['s49','signs','Warning signs','checkerboard','What does this sign mean?','The road ends or turns sharply ahead','A finish line for races','A pedestrian crossing','A parking area ahead',0,'A checkerboard sign marks the end of a road or a sharp turn. Slow down and be ready to stop or turn.'],
  ['s50','signs','Warning signs','low_clearance','What does this sign tell you?','The clearance under a structure ahead is 3.9 metres','The road is 3.9 metres wide','The bridge can hold 3.9 tonnes','The speed limit is 39 km/h',0,'This sign shows the maximum height of a vehicle that can safely pass under a bridge or structure ahead.'],

  ['s51','signs','School signs','school_crossing','What does this sign mean?','A school crossing is ahead or nearby; watch for children and obey the crossing guard','A school bus stop','A playground zone with no traffic','A school zone speed limit',0,'The five-sided fluorescent yellow-green sign with children shows a school crossing. Slow down, watch for children and follow the crossing guard.'],
  ['s52','signs','School signs','school_zone','What does this sign tell you?','You are approaching a school zone','You must stop for a school bus','A school crossing guard is ahead','Children are not allowed to cross',0,'A school zone sign warns that a school is ahead. Watch for children and obey any reduced speed limit signs.'],
  ['s53','signs','Railway crossings','railway_crossing','What does this X-shaped sign mean?','A railway crossing; slow down, look both ways and be ready to stop','A crossroad ahead','A hospital ahead','No entry',0,'The crossbuck marks a railway crossing. Trains always have the right of way, so look and listen and stop when a train is coming.'],

  ['s54','signs','Temporary signs','construction_ahead','What does an orange diamond sign tell you?','A temporary condition such as road work ahead','A permanent hazard','A school zone','Information about services',0,'Orange diamonds mark temporary conditions such as construction, detours or survey crews. Slow down and follow directions.'],
  ['s55','signs','Temporary signs','detour','What does this sign tell you?','Follow the detour route around a closed road','The road turns right ahead','A rest area to the right','Turn right only',0,'A detour sign shows that you must follow a temporary route around a closed section of road.'],
  ['s56','signs','Temporary signs','flagger_ahead','What should you do when you see this sign?','Be ready to stop and follow the traffic control person\'s directions','Speed up through the work zone','Ignore it if no workers are visible','Change lanes immediately',0,'This sign warns that a traffic control person is directing traffic ahead. Follow their signals, even if they differ from signs.'],
  ['s57','signs','Temporary signs','lane_closed','How can you tell this lane-ends sign is for road work rather than a permanent change?','It is orange, which marks temporary conditions','It is yellow','It is larger','It has a red border',0,'Orange signs are used for temporary conditions such as construction. A yellow sign with the same symbol would warn of a permanent lane ending.'],
  ['s58','signs','Temporary signs','survey_crew','What does this sign warn you about?','A survey crew may be working on or near the road','A school zone ahead','A pedestrian crossing','A farm entrance',0,'This sign warns that surveyors may be working near the road. Slow down and watch for people and equipment.'],

  ['s59','signs','Information signs','hospital','What does this sign show?','The direction to a hospital','A first aid course','A pharmacy only','A hotel',0,'A blue square with a white "H" guides drivers to a hospital.'],
  ['s60','signs','Information signs','slow_moving','What does this orange triangle on the back of a vehicle mean?','The vehicle travels at 40 km/h or less','The vehicle is carrying dangerous goods','The vehicle is yielding','The vehicle is a school bus',0,'The slow-moving vehicle sign is displayed on farm tractors and other vehicles that travel at 40 km/h or less. Slow down and pass only when safe.'],

  // ---------------- RULES (60) ----------------
  ['r01','rules','Licensing and G1 rules',null,'How old must you be to apply for a G1 licence in Ontario?','16','15','17','18',0,'You must be at least 16 years old to apply for a G1 licence in Ontario.'],
  ['r02','rules','Licensing and G1 rules',null,'What blood alcohol level must a G1 driver have while driving?','Zero','Under .05','Under .08','Under .02',0,'G1 and G2 drivers must have a blood alcohol level of zero when driving.'],
  ['r03','rules','Licensing and G1 rules',null,'How much driving experience must the accompanying driver of a G1 driver have?','At least 4 years with a full licence','At least 2 years','At least 1 year','At least 10 years',0,'The accompanying driver must hold a full G licence (or higher) and have at least four years of driving experience.'],
  ['r04','rules','Licensing and G1 rules',null,'What blood alcohol level must the accompanying driver have?','Under .05','Zero','Under .08','Under .10',0,'The accompanying driver must have a blood alcohol level under .05. If the accompanying driver is 21 or younger, it must be zero.'],
  ['r05','rules','Licensing and G1 rules',null,'During which hours may a G1 driver not drive?','Midnight to 5 a.m.','10 p.m. to 6 a.m.','Midnight to 6 a.m.','11 p.m. to 5 a.m.',0,'A G1 driver may not drive between midnight and 5 a.m.'],
  ['r06','rules','Licensing and G1 rules',null,'Where must the accompanying driver sit?','In the front passenger seat','In the back seat behind the driver','Anywhere in the vehicle','In the back seat on the right',0,'The accompanying driver must sit in the front passenger seat so they can watch and help the G1 driver.'],
  ['r07','rules','Licensing and G1 rules',null,'How long must you usually hold a G1 before taking the G2 road test?','12 months, or 8 months with an approved driver education course','6 months','24 months','3 months',0,'You must hold a G1 for at least 12 months, reduced to 8 months if you complete an approved driver education course.'],
  ['r08','rules','Licensing and G1 rules',null,'Which roads may a G1 driver not use unless accompanied by a licensed driving instructor?','400-series highways with a posted limit over 80 km/h, and some expressways such as the Gardiner','Any road with a limit over 50 km/h','All rural roads','Any road at night',0,'G1 drivers may not drive on 400-series highways posted over 80 km/h, or on certain expressways, unless accompanied by a licensed driving instructor.'],
  ['r09','rules','Licensing and G1 rules',null,'How many passengers may a G1 driver carry?','No more than the number of working seatbelts','As many as fit in the car','No more than two','No more than four',0,'Every passenger must have a working seatbelt, so the number of passengers cannot be more than the number of working seatbelts.'],
  ['r10','rules','Licensing and G1 rules',null,'How long is a G1 knowledge test result valid?','One year','Six months','Two years','Five years',0,'A knowledge test result is valid for one year. If you do not complete the licensing step within that time, you must take the test again.'],

  ['r11','rules','Right of way',null,'Two vehicles arrive at an intersection with no signs or signals at the same time. Who goes first?','The vehicle on the right','The vehicle on the left','The larger vehicle','The vehicle turning left',0,'At an uncontrolled intersection, the driver on the left yields to the driver on the right when both arrive at the same time.'],
  ['r12','rules','Right of way',null,'Two vehicles reach an all-way stop at different times. Who goes first?','The vehicle that stopped first','The vehicle on the left','The vehicle going straight, always','The vehicle that honks first',0,'At an all-way stop, the first vehicle to stop goes first. If two stop together, the one on the right goes first.'],
  ['r13','rules','Right of way',null,'You want to turn left at a green light. What must you do?','Yield to oncoming traffic and pedestrians, and turn when it is safe','Turn immediately because you have a green light','Wait for a red light','Turn before oncoming traffic moves',0,'A green light lets you turn left only when it is safe. Yield to oncoming vehicles, pedestrians and cyclists.'],
  ['r14','rules','Right of way',null,'You are turning into a driveway and a person is walking across it on the sidewalk. Who has the right of way?','The pedestrian','You, because you signalled','Whoever arrives first','The pedestrian only at marked crossings',0,'When you cross a sidewalk to enter or leave a driveway or laneway, pedestrians on the sidewalk have the right of way.'],
  ['r15','rules','Right of way',null,'You are leaving a parking lot and crossing a sidewalk. What must you do?','Stop and yield to pedestrians and traffic on the road','Drive out slowly without stopping','Yield only to cars','Sound your horn and proceed',0,'When leaving a driveway, alley or parking lot, stop before the sidewalk and yield to people walking and to traffic on the road.'],
  ['r16','rules','Right of way',null,'A pedestrian is crossing at a pedestrian crossover. When may you drive on?','When the pedestrian has completely crossed and reached the far side','When the pedestrian passes the middle of the road','When the pedestrian is past your lane','After waiting three seconds',0,'At a pedestrian crossover, you must wait until the person has fully crossed and is on the far side, not just past your half.'],
  ['r17','rules','Right of way',null,'An emergency vehicle with flashing lights and siren is coming toward you. What should you do?','Pull to the right and stop until it passes','Speed up to get out of the way','Stop in your lane','Pull to the left',0,'Pull as far right as you safely can and stop. Stay stopped until the emergency vehicle has passed.'],
  ['r18','rules','Right of way',null,'You approach a stopped emergency vehicle or tow truck with lights flashing on a road with a limit under 80 km/h. What must you do?','Slow down and, if safe, move over to leave a lane between you and it','Maintain speed and stay in your lane','Stop beside it','Sound your horn and pass quickly',0,'When passing a stopped emergency vehicle, tow truck or roadside assistance vehicle with lights flashing, slow down and move over if it is safe, leaving a gap.'],
  ['r19','rules','Right of way',null,'A city bus signals to pull out from a bus bay and you are in the lane beside it. What should you do?','Yield and let the bus pull out','Speed up to pass before the bus moves','Sound your horn','Move into the bus bay',0,'When a bus signals to leave a bus bay, drivers in the lane beside it must let the bus back into traffic.'],
  ['r20','rules','Right of way',null,'A police officer directs you to go while the traffic light is red. What should you do?','Follow the officer\'s directions','Obey the red light','Wait until the light turns green','Stop and ask the officer',0,'Directions from a police officer or traffic control person override traffic signs and signals.'],

  ['r21','rules','School buses and streetcars',null,'A school bus on a two-way road has its upper red lights flashing. What must traffic behind it do?','Stop at least 20 metres behind the bus','Slow down and pass carefully','Stop 5 metres behind the bus','Pass on the left if no children are seen',0,'When a school bus has its upper red lights flashing, traffic behind must stop at least 20 metres from the bus and wait until the lights stop flashing.'],
  ['r22','rules','School buses and streetcars',null,'You are meeting a school bus with flashing red lights on a road divided by a median. What must you do?','You may continue with caution; only traffic behind the bus must stop','Stop until the lights stop flashing','Stop at least 20 metres away','Sound your horn and pass slowly',0,'On a road divided by a median, only traffic approaching the bus from behind must stop. Oncoming traffic may proceed with caution.'],
  ['r23','rules','School buses and streetcars',null,'A school bus ahead of you turns on its amber flashing lights. What does this mean?','The bus is about to stop; slow down and prepare to stop','The bus is turning left','The bus is broken down','You may pass the bus',0,'Amber flashing lights warn that the school bus is slowing to stop. Slow down and be ready to stop when the red lights come on.'],
  ['r24','rules','School buses and streetcars',null,'You approach a stopped streetcar with its doors open and no safety island. What must you do?','Stop at least 2 metres behind the rear doors and wait until the doors close','Pass on the left slowly','Stop only if passengers are visible','Pass on the right',0,'When a streetcar is stopped to pick up or drop off passengers and there is no safety island, stop at least two metres behind the rear doors until the doors close.'],
  ['r25','rules','School buses and streetcars',null,'When may you pass a stopped streetcar on the right?','When there is a safety island for passengers','Never','When the streetcar doors are open','When traffic is heavy',0,'You may pass a stopped streetcar on the right only where there is a safety island, and you must drive slowly and watch for pedestrians.'],

  ['r26','rules','Intersections and lights',null,'A traffic light is red. When may you turn right?','After a full stop, if it is safe and no sign prohibits it','Never','Without stopping if no traffic is coming','Only between 7 a.m. and 7 p.m.',0,'Unless a sign prohibits it, you may turn right on a red light after coming to a full stop and yielding to traffic and pedestrians.'],
  ['r27','rules','Intersections and lights',null,'What does a flashing green light mean in Ontario?','You may turn left, go straight or turn right when it is safe; oncoming traffic faces a red light','The light is about to turn red','You must stop first','Pedestrians only may cross',0,'A flashing green light is an advanced green. You may go straight, turn left or turn right when safe, and oncoming traffic is stopped by a red light.'],
  ['r28','rules','Intersections and lights',null,'What should you do at a flashing red light?','Stop, then go when it is safe','Slow down and continue','Treat it as a green light','Stop only if other cars are present',0,'A flashing red light means the same as a stop sign: come to a full stop and go only when it is safe.'],
  ['r29','rules','Intersections and lights',null,'What should you do at a flashing yellow light?','Slow down and proceed with caution','Stop and wait for green','Speed up to clear the intersection','Treat it as a stop sign',0,'A flashing yellow light warns you to slow down and drive through with caution, watching for traffic and pedestrians.'],
  ['r30','rules','Intersections and lights',null,'The light is green but traffic is backed up so you cannot clear the intersection. What should you do?','Wait before entering until there is room on the other side','Enter and wait in the intersection','Honk at the cars ahead','Drive around on the shoulder',0,'Do not enter an intersection unless you can get all the way through. Blocking the intersection stops cross traffic when the lights change.'],
  ['r31','rules','Intersections and lights',null,'You are in a roundabout. Who has the right of way?','Traffic already in the roundabout','Traffic entering the roundabout','The largest vehicle','Traffic on the right',0,'Drivers entering a roundabout must yield to traffic already circulating. Signal right before you exit.'],
  ['r32','rules','Intersections and lights',null,'When may you make a U-turn?','When it is safe, you can see 150 metres both ways, and no sign prohibits it','Anywhere on a curve','On a hill crest','At any intersection',0,'U-turns are allowed only where you can see at least 150 metres in both directions, it is safe, and no sign forbids them.'],

  ['r33','rules','Speed and following',null,'What is the speed limit in a city, town or village when no sign is posted?','50 km/h','40 km/h','60 km/h','80 km/h',0,'Where no speed limit is posted, the limit is 50 km/h in cities, towns and villages.'],
  ['r34','rules','Speed and following',null,'What is the speed limit outside cities, towns and villages when no sign is posted?','80 km/h','60 km/h','70 km/h','100 km/h',0,'Where no speed limit is posted outside built-up areas, the limit is 80 km/h.'],
  ['r35','rules','Speed and following',null,'What is the minimum following distance behind the vehicle ahead in good conditions?','2 seconds','1 second','4 seconds','Half a second',0,'Keep at least two seconds behind the vehicle in front in good conditions, and more in rain, snow or fog.'],
  ['r36','rules','Speed and following',null,'How much space should you leave when passing a cyclist, where practical?','At least 1 metre','At least 30 centimetres','At least 3 metres','No set distance',0,'Leave at least one metre of space when passing a cyclist, where practical. If you cannot, wait until it is safe.'],
  ['r37','rules','Speed and following',null,'At what speed is driving considered stunt driving anywhere in Ontario?','150 km/h or more','120 km/h or more','130 km/h or more','140 km/h or more',0,'Driving at 150 km/h or more is stunt driving on any road in Ontario.'],
  ['r38','rules','Speed and following',null,'When should you avoid using cruise control?','On wet, icy or slippery roads','On dry freeways','On long trips','In light traffic',0,'Do not use cruise control on wet, icy or slippery roads, because it can make it harder to keep control.'],

  ['r39','rules','Parking',null,'How close to a fire hydrant may you park?','No closer than 3 metres','No closer than 1 metre','No closer than 6 metres','No closer than 9 metres',0,'Do not park within 3 metres of a fire hydrant, so firefighters can reach it quickly.'],
  ['r40','rules','Parking',null,'How close to an intersection without traffic lights may you park?','No closer than 9 metres','No closer than 3 metres','No closer than 15 metres','No closer than 6 metres',0,'Do not park within 9 metres of an intersection that has no traffic lights.'],
  ['r41','rules','Parking',null,'How close to an intersection with traffic lights may you park?','No closer than 15 metres','No closer than 9 metres','No closer than 3 metres','No closer than 30 metres',0,'Do not park within 15 metres of an intersection with traffic lights. The lights need the extra distance so drivers can see them.'],
  ['r42','rules','Parking',null,'You park facing downhill beside a curb. Which way should you turn your front wheels?','Toward the curb','Away from the curb','Straight ahead','Either way',0,'Facing downhill, turn your wheels toward the curb so that if the car rolls, it rolls into the curb and not into traffic.'],
  ['r43','rules','Parking',null,'You park facing uphill beside a curb. Which way should you turn your front wheels?','Away from the curb, toward the road','Toward the curb','Straight ahead','To the right',0,'Facing uphill with a curb, turn your wheels toward the road so the back of the front tire rests against the curb if the car rolls back.'],
  ['r44','rules','Parking',null,'How close to the nearest rail of a railway crossing may you park?','No closer than 15 metres','No closer than 5 metres','No closer than 9 metres','No closer than 30 metres',0,'Do not park within 15 metres of the nearest rail of a level railway crossing.'],

  ['r45','rules','Sharing the road',null,'A large truck is turning right at an intersection. Why should you stay back?','The truck may swing wide to the left before turning right','The truck always stops suddenly','Trucks cannot see traffic lights','Trucks must reverse before turning',0,'Large vehicles often swing wide to make a right turn. Stay behind and never squeeze between a turning truck and the curb.'],
  ['r46','rules','Sharing the road',null,'Why should you avoid driving beside a large truck for a long time?','You may be in the driver\'s blind spot','Trucks drive faster than cars','Trucks cannot brake','It uses more fuel',0,'Large trucks have big blind spots on both sides, behind and in front. If you cannot see the truck driver\'s mirrors, the driver cannot see you.'],
  ['r47','rules','Sharing the road',null,'You see a "yield" sign on the back of a city bus. What does it mean?','You should let the bus back into traffic when it signals','The bus must yield to you','The bus is out of service','The bus is turning',0,'Many city buses carry a yield sign asking drivers to let them pull back into traffic after stopping.'],
  ['r48','rules','Sharing the road',null,'What is the safest way to open your door when parked on the street?','Check for cyclists and use the hand farthest from the door','Open it quickly','Open it fully before looking','Use the hand closest to the door',0,'Check mirrors and look back for cyclists before opening your door. Reaching across with your far hand turns your body so you look over your shoulder.'],

  ['r49','rules','Night and weather',null,'Within what distance of an oncoming vehicle must you switch to low beams?','150 metres','60 metres','300 metres','30 metres',0,'Switch to low beams when you are within 150 metres of an oncoming vehicle so you do not blind the other driver.'],
  ['r50','rules','Night and weather',null,'Within what distance must you use low beams when following another vehicle?','60 metres','150 metres','30 metres','100 metres',0,'Use low beams when you are within 60 metres of the vehicle you are following.'],
  ['r51','rules','Night and weather',null,'When must you use headlights?','From half an hour before sunset until half an hour after sunrise, and whenever you cannot see clearly for 150 metres','Only after dark','Only in rain','Only on highways',0,'Headlights are required from 30 minutes before sunset to 30 minutes after sunrise, and any time you cannot see clearly for 150 metres.'],
  ['r52','rules','Night and weather',null,'Your vehicle starts to skid. What should you do?','Ease off the gas and steer in the direction you want to go','Brake hard','Steer the opposite way','Accelerate',0,'If you skid, take your foot off the gas, avoid hard braking and steer gently in the direction you want the vehicle to go.'],
  ['r53','rules','Night and weather',null,'You are driving in heavy fog. Which lights should you use?','Low beam headlights','High beam headlights','Hazard lights only','Parking lights only',0,'Use low beams in fog. High beams reflect off the fog and make it harder to see.'],

  ['r54','rules','Demerit points and penalties',null,'At how many demerit points does a G1 or G2 driver receive a first warning letter?','2','6','9','15',0,'A novice driver gets a warning letter at 2 demerit points, a second warning at 6, and a 60-day suspension at 9 or more.'],
  ['r55','rules','Demerit points and penalties',null,'At how many demerit points is a novice driver\'s licence suspended for 60 days?','9','6','15','2',0,'A G1 or G2 driver who reaches 9 or more demerit points has their licence suspended for 60 days.'],
  ['r56','rules','Demerit points and penalties',null,'For how long do demerit points stay on your driving record?','2 years from the date of the offence','1 year','5 years','Until your licence is renewed',0,'Demerit points stay on your record for two years from the date of the offence.'],

  ['r57','rules','Seatbelts and safety',null,'Who is responsible for making sure passengers under 16 wear a seatbelt?','The driver','The passengers themselves','The vehicle owner only','The front-seat passenger',0,'The driver is responsible for ensuring that every passenger under 16 is properly buckled.'],
  ['r58','rules','Seatbelts and safety',null,'Is it legal to hold and use a hand-held phone while driving in Ontario?','No, unless you are calling emergency services','Yes, at red lights','Yes, if you hold it low','Yes, on quiet roads',0,'Holding or using a hand-held phone or device while driving is illegal, except to call emergency services. This includes when stopped at a light.'],

  ['r59','rules','Freeways',null,'When merging onto a freeway, what should you do?','Match the speed of freeway traffic on the acceleration lane and merge into a safe gap','Stop at the end of the ramp and wait','Enter slowly and let others go around','Drive on the shoulder until a gap appears',0,'Use the acceleration lane to reach the speed of freeway traffic, check your blind spot and merge smoothly into a safe gap.'],
  ['r60','rules','Freeways',null,'How far ahead should you look when driving on a freeway?','About 15 to 20 seconds ahead','About 2 seconds ahead','About 5 seconds ahead','Only at the car in front',0,'On a freeway, look about 15 to 20 seconds ahead so you can spot problems early and react smoothly.']
  ];

  const QUESTIONS = RAW.map(function (r) {
    return { id: r[0], section: r[1], topic: r[2], sign: r[3], prompt: r[4], choices: [r[5], r[6], r[7], r[8]], answer: r[9], explanation: r[10] };
  });

  // Seeded PRNG (mulberry32) so tests and "daily" sets are reproducible.
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  // Return a copy of the question with choices shuffled and answer index updated.
  function shuffleChoices(q, rand) {
    const order = shuffle(q.choices.map((_, i) => i), rand);
    return Object.assign({}, q, { choices: order.map(i => q.choices[i]), answer: order.indexOf(q.answer) });
  }
  function bySection(section) { return QUESTIONS.filter(q => q.section === section); }
  function topics(section) {
    const out = [];
    for (const q of QUESTIONS) if ((!section || q.section === section) && !out.includes(q.topic)) out.push(q.topic);
    return out;
  }
  // Spread picks across topics so a set is not dominated by one topic.
  function pickSpread(pool, n, rand) {
    const groups = {};
    for (const q of shuffle(pool, rand)) (groups[q.topic] = groups[q.topic] || []).push(q);
    const keys = shuffle(Object.keys(groups), rand);
    const out = [];
    while (out.length < n) {
      let added = false;
      for (const k of keys) {
        if (groups[k].length && out.length < n) { out.push(groups[k].pop()); added = true; }
      }
      if (!added) break;
    }
    return shuffle(out, rand);
  }
  const PASS_MARK = 0.8;
  // Build a practice/mock set. mode: 'full' (20 signs + 20 rules), 'signs', 'rules'.
  function buildSet(opts) {
    opts = opts || {};
    const rand = rng(opts.seed == null ? Math.floor(Math.random() * 1e9) : opts.seed);
    const mode = opts.mode || 'full';
    let picked;
    if (mode === 'signs') picked = pickSpread(bySection('signs'), opts.count || 20, rand);
    else if (mode === 'rules') picked = pickSpread(bySection('rules'), opts.count || 20, rand);
    else {
      const half = Math.round((opts.count || 40) / 2);
      picked = pickSpread(bySection('signs'), half, rand).concat(pickSpread(bySection('rules'), (opts.count || 40) - half, rand));
    }
    return picked.map(q => shuffleChoices(q, rand));
  }
  // answers: array of chosen indexes (or null) aligned with set.
  function scoreSet(set, answers, passMark) {
    const pm = passMark == null ? PASS_MARK : passMark;
    const sec = { signs: { correct: 0, total: 0 }, rules: { correct: 0, total: 0 } };
    const topicStats = {};
    const misses = [];
    set.forEach(function (q, i) {
      const ok = answers[i] === q.answer;
      sec[q.section].total++;
      if (ok) sec[q.section].correct++;
      const ts = (topicStats[q.topic] = topicStats[q.topic] || { topic: q.topic, section: q.section, correct: 0, total: 0 });
      ts.total++; if (ok) ts.correct++;
      if (!ok) misses.push({ index: i, id: q.id, chosen: answers[i] == null ? null : answers[i] });
    });
    const total = set.length;
    const correct = sec.signs.correct + sec.rules.correct;
    const pct = (c, t) => (t ? Math.round((c / t) * 1000) / 10 : null);
    const sectionOut = {};
    for (const k of ['signs', 'rules']) {
      const s = sec[k];
      sectionOut[k] = { correct: s.correct, total: s.total, percent: pct(s.correct, s.total), needed: Math.ceil(s.total * pm), atPassMark: s.total ? s.correct >= Math.ceil(s.total * pm) : null };
    }
    const weakTopics = Object.values(topicStats).filter(t => t.correct < t.total)
      .map(t => Object.assign(t, { missed: t.total - t.correct }))
      .sort((a, b) => b.missed - a.missed || a.correct / a.total - b.correct / b.total);
    return {
      correct, total, percent: pct(correct, total), passMark: pm * 100,
      needed: Math.ceil(total * pm), passed: correct >= Math.ceil(total * pm),
      sections: sectionOut, weakTopics, misses
    };
  }

  const api = { QUESTIONS, PASS_MARK, rng, shuffle, shuffleChoices, bySection, topics, buildSet, scoreSet, pickSpread };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.G1Bank = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
