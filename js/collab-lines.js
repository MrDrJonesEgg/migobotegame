/* Penlight Knights: what each collab partner says when she drops in. `*` can be said to anybody. The others are only said to that character, and a costume also hears the lines for whoever is wearing it.
   One line of text for each character, with the things she can say separated by |. */
const COLLAB_SAYS = {};
for (const [id, text] of Object.entries({
  spoon: `*: I brought the ocean with me!|I hope everybody here can swim.|Watch this! I’m going to do a belly flop.|The tide is coming in, and so am I.|Sorry about your shoes.|I counted the foes. There are at least four.|You looked busy, so I flooded the place.|Is this the deep end?|I learned this from a duck.
fork: Ame, plug your ears before you jump in!|I told you I’d be here at some point in time.|I solved the case, Ame. The answer was water.
pin: Mori, you can’t reap them if I drown them first.|Hold my trident, Mori. Wait, I still need it.|You’re very serious, so I brought a rubber duck.
knives: Don’t worry, Kiara, I kept the chicken dry.|Can a phoenix swim? We’re about to find out.|I’ll take my payment in nuggets, thanks.
straw: Ina, your takos are going to love this.|I brought more ocean for your ocean.|The takos said I could borrow the tide.
kronii: Kronii, high tide is at right now o’clock.|I timed this perfectly. You’re welcome.|You said to come later, but I got bored.
fauna: I watered your plants, Fauna. All of them, at once.|It’s good for the garden! I think.|You always say that plants need water.
mumei: Mumei, remember to hold your breath!|Owls float, right?|I built a pool for your civilization.
bae: Bae, I heard that rats are great swimmers.|You’re not the only one who can cause a mess.|I bet you ten coins that I can splash you from here.
irys: Hope has descended, but the water is rising.|IRyS, hold that note while I hold my breath.|You’ve got two sides, and now both are wet.
sana: Sana, you’re the only one tall enough for this pool.|You move the tides, so this is partly your fault.|Could you scoot over? You’re blocking the waves.
dino: Hey, small me! Nice teeth.|I’m the original, so I get the bigger splash.|Dinosaurs couldn’t swim, so stay close to me.
witch: I made a soup for your cauldron. It’s the sea.
nurse: Nurse, I think I swallowed some water.
mad: Is it safe to use that thing in a pool?
vamp: Vampires can’t cross water, so I’m sorry about this.
medusa: Do your snakes know how to swim?
cat: I know that cats hate this. I’m so sorry!
hood: Grandma’s house might be a little damp now.
spider: I’m about to wash a spider down the drain!
nun: Is it holy water if you’re standing in it?`,
  fork: `*: I’ve solved it. Everybody did it.|I’ve seen how this ends, so let’s skip ahead.|Nobody leave the room!|The clues all point to that guy, and also to that guy.|I went back in time to be on time.|This case took me eleven seconds.|I have a stamp, and I’m not afraid to use it.|My magnifying glass is mostly for looking cool.|I’ve been investigating you too, but you’re fine.
spoon: Gura, I found out who ate the shrimp. It was you.|Stay behind me, shark. Actually, stay in front of me.|I already know what you’re going to say, and it’s “a.”
pin: Mori, I’ll find them guilty, and then you take it from there.|You can’t arrest a reaper. I checked.|I brought you some paperwork, Mori.
knives: Kiara, I have some questions about the chicken.|Your secret recipe is safe with me, for now.|I followed a trail of crumbs, and it led to you.
straw: Ina, one of your takos is a suspect.|I read your book. I’d rather not talk about it.|Every clue in this case is covered in ink.
kronii: I borrowed some of your time, Kronii. I’ll put it back.|Don’t check the timeline. It’s fine.|You guard the time, and I’ll keep breaking it.
fauna: Fauna, the garden did it. It’s always the garden.|I looked under every leaf in here.|Your trees saw everything, but they won’t talk.
mumei: Mumei, you’re my only witness, and you forgot everything.|I found your friend. She was in your pocket.|Do you remember where you were last night? No? Okay.
bae: Bae, your alibi was rolled on a die.|I’ve got a file on you, and it’s very thick.|The cheese is missing, and you’re covered in crumbs.
irys: IRyS, only half of you is a suspect.|I heard you from three timelines away.|I’d question both of your sides, but they disagree.
sana: Sana, you were easy to find.|I need a bigger magnifying glass for you.|You’re the only one here with a big enough alibi.
dino: You’re supposed to be extinct. I’ll look into it.
witch: You’re me, but with a pumpkin. I have questions.|I don’t believe in magic, so please stop doing it.|One of us should go home, and I was here first.
nurse: Nurse, we both know our way around a syringe.
mad: I read your research. It was mostly doodles.
vamp: Somebody here is a vampire, and I’ll find out who.
medusa: I’ll question you from behind this wall, thanks.
cat: Who knocked over my evidence? Was it you?
hood: That isn’t your grandma. I’m a professional.
spider: Every detective needs a good web of lies.
nun: Forgive me, Sister. I’ve stamped a lot of people.`,
  pin: `*: This verse is for everybody in the front row.|I’d finish the song, but this is quicker.|Please step back from the stage. I mean it.|I’ve got a mic, and I plan on dropping it.|You’re all on my list for today.|I only came here to do a quick set.|I wrote this one on the way over.|That mic is a rental, so be careful with it.|Death is here, and she brought speakers.
spoon: Gura, cover your ears. All of them.|This one goes out to the smallest shark I know.|I’ve been trying to reap you for years, shark.
fork: Ame, you can solve this one later.|You find them guilty, and I’ll take care of the rest.|I don’t need a watch to know that their time’s up.
knives: Kiara, please stop waving at me. I’m performing.|I’m not here for you. I was just in the area.|I’ll eat at your restaurant if you let me finish this verse.
straw: Ina, are the takos on drums today?|I saved you a seat in the front row.|Your puns are deadly, and I would know.
kronii: Kronii, your time’s never up, and that’s a real problem for me.|I need four beats, so try not to stop the clock.|You bring the time, and I’ll bring the end of it.
fauna: Fauna, please don’t grow that back right away.|You start life and I finish it, so we make a good team.|Your garden is lovely. I’ve taken some of it, sorry.
mumei: Mumei, you wrote some of my lyrics, but you forgot which.|You’re the scariest one here, and I’m the reaper.|Hoot along if you know the words.
bae: Bae, please stop gambling with my schedule.|You’ve got the moves, and I’ve got the words.|You’ve used up nine lives, and you aren’t even a cat.
irys: IRyS, take the chorus. I can’t hit those notes.|I’ll do the verses if you do the angel part.|I’m still waiting to hear which side gets your soul.
sana: Sana, I’d need a much bigger scythe for you.|You make my giant microphone look normal.|Do stars count? I’m behind on my quota.
dino: You were due sixty-six million years ago.
witch: I’ve met a lot of witches, professionally.
nurse: You’re a nurse? You know what our day job is, right?|You’re supposed to keep them alive, you know.|One of us is very bad at her job.
mad: Please label your experiments. I nearly reaped a lamp.
vamp: You owe me about four hundred years of paperwork.
medusa: Statues don’t have souls, so you’re costing me money.
cat: Nine lives means nine forms, and I’m not filling them out.
hood: You’ve got the hood, and I’ve got the scythe. We match.
spider: You’ve got eight legs, and you still can’t find the beat.
nun: We work for the same industry, more or less.`,
  knives: `*: Kikkeriki! Your order is ready!|One family bucket, coming right up!|We deliver anywhere, even in the middle of a fight.|Everybody gets chicken, whether they ordered it or not.|Please leave us a good review!|That bucket was supposed to feed forty people.|It’s hot and fresh, and it’s falling from the sky!|The five-second rule doesn’t work here, so eat fast.|I’m not a chicken. I just sell a lot of it.
spoon: Gura, I kept the shrimp off your order.|I’ll make you employee of the month if you win this.|You’re too short for the fryer, but you’re perfect for this.
fork: Ame, stop asking what’s in the sauce.|I’ll trade you some chicken for next week’s lottery numbers.|Your lunch break ended an hour ago, detective.
pin: Mori! I came all this way to see you!|I made yours extra spicy, Mori. You’ll love it.|You can pretend that you don’t know me, but I brought lunch.
straw: Ina, I’d never fry a tako. That was a joke.|You draw the new menu, and I’ll feed you forever.|I saved the crispy pieces for you, Ina.
kronii: Kronii, it’s free if it takes longer than thirty minutes.|You can’t be late for work if you stop the clock. I checked.|I need you on the breakfast shift, Kronii.
fauna: Fauna, I brought you a salad. It’s under the chicken.|We’ve got a plant-based option now, just for you.|I promise that no trees were harmed by this bucket.
mumei: Mumei, please don’t look at the drumsticks like that.|Did you order berries? We don’t sell berries.|We’re both birds, so this is a little awkward.
bae: Bae, stay out of my kitchen. The inspector is coming!|You can have the cheese fries if you behave.|You’re banned from the kitchen, but not from the party.
irys: IRyS, I got you the half-and-half bucket.|Sing something nice for the lunch rush!|Do angels eat chicken? What about the other half?
sana: Sana, I only had forty chickens. I’m sorry.|I made you the biggest size, and it’s still tiny.|The bucket is a hat for you, isn’t it?
dino: Chickens come from dinosaurs, so we’re basically family.
witch: That cauldron would make a great deep fryer.
nurse: You look amazing in that uniform! Do you take walk-ins?
mad: Did you make the chicken bigger? Can you do that?
vamp: You’re the night shift, and I’m the day shift.|I didn’t put any garlic in it, just for you.|We look great, don’t we? You should get more sun, though.
medusa: Please don’t turn the chicken to stone. It’s fresh.
cat: No paws on the counter, please.
hood: That basket would hold about nine drumsticks.
spider: We’re hiring! You could carry eight trays.
nun: Bless this food, Sister, and please do it quickly.`,
  straw: `*: Wah.|I’m only going to say this once, and quietly.|I think I used too much ink.|Ina’s here, and she brought the alphabet.|I hope this isn’t too loud for anybody.|That was supposed to be lowercase.|The takos helped me carry the letters.|I drew something for you. Please step back a little.|Some of my words carry a lot of weight.
spoon: Gura, I thought this might tide you over.|I drew you as a shark. It took me eight minutes.|You can climb on the letters when we’re done.
fork: Ame, here’s a clue. It’s the big purple one.|I’d tell you what the book says, but you’d write it down.|I left you some capital evidence.
pin: Mori, I hope you find this humerus.|I brought you a very heavy lyric.|I’ve got your backing vocals right here.
knives: Kiara, please count the takos before and after lunch.|I’m sorry to wing it like this.|I drew the new menu for you, but it’s all takos.
kronii: Kronii, I hope this is a good time.|This will only take a second. You’re not using it, are you?|I painted your clock, and now it’s always tako o’clock.
fauna: Fauna, I’m rooting for you.|I drew your garden, and then the takos ate the drawing.|Please leaf the big letters to me.
mumei: Mumei, I brought you a letter. I brought you three, in fact.|We could draw together after this, if you remember.|I know you’ll think this is a hoot.
bae: Bae, this seemed like a good time to go big.|I’m usually calm, so please don’t tell anybody about this.|You can’t spell “chaos” with these letters. I checked.
irys: IRyS, you sing the high part, and I’ll say “wah.”|I hope this strikes the right note.|I painted your light side first, because it dries faster.
sana: Sana, I made some letters in your size.|I finally wrote something big enough for you to read.|I planet all by myself.
dino: You’re dino-mite, and I’m sorry about that.
witch: Let me know which witch you want me to help.
nurse: I’ve got a paper cut from the letter W. Can you help?
mad: Your lab is very messy. I’m taking the takos home.|You’re me with less sleep, aren’t you?|Please don’t test anything on my letters.
vamp: I hope my jokes don’t suck.
medusa: Your snakes are cute. The takos are hissterical about it.
cat: Please don’t knock the letters over. Oh, never mind.
hood: What big letters I have!
spider: I spun a little tale for you.
nun: I’m a priestess too, but my book is a bit different.`,
  kronii: `*: You can all wait. I’m busy.|I need a moment. I’ll be taking yours.|Hold still. Not that you’ve got a choice.|I came to help, but first I need a mirror.|Look at that. She’s perfect.|I’d say I was in a hurry, but I never am.|I’ve got all the time in the world, literally.|You may thank me whenever you’re ready.|That took no time at all.
spoon: Gura, you’ll grow eventually. I’ve looked.|I stopped time, so you can finish chewing.|You count your seconds on your fins, don’t you?
fork: Ame, give back my minute hand.|I’ve seen what you did to last Tuesday.|One of us guards the time, and one of us trips over it.
pin: Mori, your schedule’s a mess, and I’ve got time to say so.|You end people’s time. I just pause it.|Nobody dies until I say so. Sorry about your afternoon.
knives: Kiara, no, I’m not covering the lunch shift.|You die and come back, and you’re still never on time.|I’ll have one bucket, but only because time is stopped.
straw: Ina, that was a terrible pun. Say it again.|I’ll hold them still so that you can draw them.|Your takos are the only ones here with any manners.
fauna: Fauna, I watered your plants. It was one time.|I could speed up your garden, but you’d miss it.|You’re the only person that I don’t mind waiting for.
mumei: Mumei, I’ve told you this four times today.|You forgot the time, so I stopped it for you.|I’ve seen your drawings. Time won’t heal that.
bae: Bae, can’t you be on time just once?|I’ve watched this fight forty times, and you slip in every one.|You’ve got three seconds before I regret helping you.
irys: IRyS, hold that note. I’ll hold everything else.|You’re loud in every century.|I like your dark side. She’s got my attitude.
sana: Sana, a day is that long because of you, you know.|You’re late by four billion years.|Please stop spinning. I’m trying to keep time.
medusa: You’re almost as beautiful as I am.|Your hair is looking at me. I don’t blame it.|I’d look you in the eyes, but I know how that ends.
dino: I remember you. You were bigger back then.
witch: Your pumpkin is going to turn back at midnight. I’ll see to it.
nurse: I don’t wait in waiting rooms.
mad: That experiment ends in four seconds. You should duck.
vamp: It’s eleven minutes until sunrise. You’re welcome.
cat: I don’t have a favorite. But if I did, it’d have those ears.
hood: You’ll reach your grandmother’s house at half past.
spider: There’s a bug on you. Oh, it’s you.
nun: Service starts at ten. I moved it.`,
  fauna: `*: Close your eyes and take a deep breath.|Shh. It’s nap time for everybody.|You’ve all been working so hard. Go to sleep.|You can leave whenever you want. You just won’t want to.|I’m going to plant something here, if that’s all right.|Sleep tight, and please don’t move your feet.|Let’s all lie down on the nice soft floor.|I hope that nobody here is allergic to trees.|The forest is only a second away, actually.
spoon: Gura, I’ll get you a pillow when we’re done.|I grew you a snack. It’s a vegetable, sorry.|You need more sleep than you think, little shark.
fork: Ame, have you slept in any of your timelines?|You can put the magnifying glass down and rest.|I hid nothing in the garden, so please don’t dig there.
pin: Mori, they’re only sleeping. You can put that away.|I’ll sing the lullaby if you play it softly.|You’ve looked tired for about a thousand years.
knives: Kiara, please turn off the fryer. It’s nap time.|I’ll plant an apple tree by your restaurant.|You can rest too, you know. The chicken will wait.
straw: Ina, the takos are already asleep. Look at them.|You bring the ink, and I’ll grow the paper.|Would you like some tea after this?
kronii: Kronii, you can stop looking at the clock.|Take your time. You always do.|I grew this tree for you. It took a second. Thank you for the second.
mumei: Mumei, this tree is for you. Please don’t forget where it is.|You can sleep on the top branch, if you’d like.|I kept your drawing. It’s in the shed, facing the wall.
bae: Bae, could you be quiet for four seconds? I believe in you.|I made you a hammock. Please stop chewing on it.|Even chaos needs a bedtime.
irys: IRyS, sing them something slow, please.|Half of you looks sleepy, and the other half looks hungry.|I’ll save you a spot in the shade.
sana: Sana, thank you for the sunshine.|I’d tuck you in, but I’d need a very big blanket.|You bring the sun, and I’ll do the growing.
cat: Who’s a good kitty? You are!|I left a cardboard box out for you.|You’re me with ears! Come here and let me fix them.
dino: Those ferns were for looking at, sweetie.
witch: You may have two mushrooms. I counted them.
nurse: They need plenty of rest, nurse. I’m making sure of it.
mad: The tomatoes told me what you did.
vamp: I made it nice and shady for you.
medusa: The snakes look so sweet when they’re sleeping.
hood: Stay on the path, dear. I only just grew it.
spider: You can build your web between these two.
nun: I’ll be quiet, Sister. I promise.`,
  mumei: `*: I made a civilization! Oh, it’s over already.|This took humans ten thousand years, so I’m doing pretty well.|I had something important to say. Anyway, here’s a rocket.|I’m the guardian of civilization, so please stand clear of it.|I built a castle, but I forgot the door.|Hello, friends! I made you a city.|Don’t get attached to the buildings.|I drew the blueprints myself. Please don’t look at them.|What was I doing? Oh, right, progress!
spoon: Gura, I built you an aquarium. It’s around here somewhere.|You’re my friend! I wrote it down so that I’d know.|This city has no stairs, because I thought of you.
fork: Ame, you’ve seen the future. Was the rocket okay?|I had a clue for you, but I’ve forgotten it.|The museum has a statue of you. You haven’t earned it yet.
pin: Mori, civilization fell again. Could you give me a hand?|I read the lyrics you sent. Did I write those?|You’re not that scary. Would you like to see my drawing?
knives: Kiara, I put a KFP on every corner. That’s progress.|Thank you for the chicken. I felt strange eating it.|My people discovered fire, and then they discovered frying.
straw: Ina, I painted a cave wall for you. It’s mostly teeth.|The takos built the middle part of the city.|We should draw something together! What were we fighting?
kronii: Kronii, thank you for lending me ten thousand years.|Is it later yet?|I built you a clock tower, and it only needs a clock.
fauna: Fauna, I left some room for the trees this time.|Sorry about the skyscrapers. They’ll be gone in a second.|I remembered your birthday! Is it today? It isn’t? Okay.
bae: Bae, the rats moved in before the people did.|You can be mayor until the rocket leaves.|I built a dance floor. It’s the only part that has a permit.
irys: IRyS, we built you a concert hall. It has no roof, sorry.|My people worship you. Some of them worship both of you.|I forgot the words, so you’ll have to sing this one.
sana: Sana, look up! No, wait, look down! We’re launching!|I sent a rocket to visit you. It should be there soon.|The rocket has your name on it. I spelled it right.
hood: That’s a nice axe! I didn’t know I had one.|You’re me, but you remembered to dress up.|I built a road to Grandma’s house, and it lasted a second.
dino: You’re from before the first building! Welcome!
witch: We stopped believing in witches in that last one. Sorry.
nurse: I invented hospitals about two seconds ago.
mad: Were you the one who invented the last part?
vamp: Your castle is the one on the left. It was, anyway.
medusa: My people thought your statues were art.
cat: Please don’t knock over the civilization.
spider: I made a web once. It had a lot of pages.
nun: I built you a church, and it’s got the biggest bell.`,
  bae: `*: Let’s go! Nobody knows what’s about to happen, and I love it!|Come on, lucky number anything!|I’ve been told not to roll this one indoors.|It landed on somebody, so that’s bonus points.|I’ve got a really good feeling about this one!|This die is legal in most places!|Everybody back up! No, not that far!|I don’t have a plan. I’ve got a cube.|Chaos has arrived, and she’s rolling!
spoon: Oi, Gura! Double or nothing!|I bet all of my cheese on you, so don’t mess up!|You’re short and I’m loud, so let’s go!
fork: Ame, don’t tell me the number! No spoilers!|You can’t prove that it’s loaded!|I did it, detective! I always did it!
pin: Mori, give us a beat! I’ve got a cube to throw!|If it lands on six, you have to laugh.|You can’t reap me, because I’m on a winning streak!
knives: Kiara, loser buys the nuggets!|I washed my hands! Look! Let me into the kitchen!|You’ve got the wings, and I’ve got the nerve!
straw: Ina, you’re so calm. Let me fix that for you!|I drew the dots on by myself. Are you proud of me?|Tell the takos to place their bets!
kronii: Kronii, I’m not late! I’m unpredictable!|You already know what it lands on, don’t you? Don’t tell me!|I’ve got a gift for you. It’s stress!
fauna: Fauna, the noise is for a good cause!|I’m really sorry about the flowers. I’m not sorry about the rest.|I’ll be quiet after this one. I promise. Probably.
mumei: Mumei, you owe me five coins! You don’t? Are you sure?|You won last time. You don’t remember it? Oh, then I won!|You built it, so I get to roll something at it!
irys: IRyS, heads is light and tails is dark! Wait, wrong game!|Belt it out, mate! I’ll do the percussion!|Hope for a six! That’s your whole job!
sana: Sana, chuck us a planet if this doesn’t work!|G’day! Fancy meeting another Aussie in here!|You bring the space, and I’ll take up all of it!
spider: You’ve got eight legs? Imagine the dancing!|I’m a rat, and I’m also a spider now? Good on us!|You could roll eight dice at once! I’m so jealous!
dino: You lost the biggest dice roll in history, mate!
witch: Can you make the die talk? I want it to swear I won!
nurse: Is this going to hurt? Roll for it!
mad: Lab rat reporting for duty! Where’s the cheese?
vamp: You live in a castle, and you’ve never had a casino night?
medusa: Don’t petrify the die! It’s still rolling!
cat: You’re not going to chase me, are you? You are! Okay!
hood: I bet two cheeses on the wolf! Sorry, mate!
nun: Say a little prayer for a six, Sister!`,
  irys: `*: Hope has descended, and she’s been warming up!|I’ve been saving this note all day.|You may want to put your glasses away.|This next one goes out to your windows!|Hold on to something. Here comes the chorus!|I can go higher. Do you want me to go higher?|My angel half said no, but my demon half said yes.|Is this thing on? It’s on now!|I’ll pay for the screen.
spoon: Gura, I’ll sing the A for you!|Sharks can hear that note from three miles away, right?|You start us off! No, not like that!
fork: Ame, I solved it by yelling!|I broke your magnifying glass. I owe you one!|You can hear this one in every timeline!
pin: Mori, you rap and I’ll wail! It’s a hit!|I’ve got half of my soul left, so be nice!|We should really record this one!
knives: Kiara, I’ll sing for your restaurant if you feed me!|Two pairs of wings are better than one!|I’m sorry about the glasses. And the windows.
straw: Ina, cover the takos’ ears! Do they have ears?|Please do a quiet part, and then I’ll do the rest.|I’ll save your lovely ears with a warning. This is it!
kronii: Kronii, I’m going to hold this one until you check your watch.|You can stop time, but you can’t stop the chorus!|I came in right on the beat! Tell me I did!
fauna: Fauna, wake up! It’s my solo!|I’ll sing to the plants later. This one’s for the foes!|You whisper, and I’ll handle everything else.
mumei: Mumei, you know this song! You really do!|Hoot along with me, and we’ll break something!|Your city had glass windows? Oh. I’m sorry.
bae: Bae, you dance and I’ll sing! Go!|I rolled a six on the volume!|Let’s get kicked out of here together!
sana: Sana, I hope you can hear me from up there!|Nobody can hear you sing in space, so I’m singing here!|This one is loud enough for your whole galaxy!
nun: Please don’t tell the choir that I did this.|You’re so well behaved! How do you do it?|You ring it, and I’ll sing it!
dino: Your roar was in my key! Do it again!
witch: I can break those bottles from here!
nurse: I need something for my throat after this one!
mad: How many decibels was that? Did I win?
vamp: Come over to my light side. No? That’s fair!
medusa: The snakes are my best audience!
cat: Sorry, kitty! Flatten your ears!
hood: Scream with me! We’ll harmonize!
spider: The screen cracks look just like your web!`,
  sana: `*: Does anybody want to go bowling?|I borrowed Saturn. It’s fine, he said yes.|I’ll try to be gentle. I’m bad at being gentle.|You’re all so tiny! Watch your toes!|I couldn’t planet any better than this.|It’s a small world, so I brought a bigger one.|I never could find bowling shoes in my size.|Look out below! I say that a lot.|This galaxy has a very nice floor.
spoon: Gura, I’ll move the moon if you want bigger waves.|You’re the cutest little fish in the whole ocean!|Stand on my shoe, and you’ll be safe.
fork: Ame, the answer to your case is written in the stars.|You can look for clues on Mars. I left you some.|I’ve seen all of your timelines. They’re very pretty from up here.
pin: Mori, stars take a very long time, so please be patient.|I saved you a seat on Pluto. It’s cozy and dark.|I’d never rush you, but this planet is quite heavy.
knives: Kiara, I cooked your chicken on the sun. It’s a bit crispy.|A phoenix is just a small star with feathers!|I’ll have one bucket, please. A bucket the size of Jupiter.
straw: Ina, you make the puns, and I’ll make the craters.|I named a star after each one of your takos!|I’d love a painting of us. You might need more paper.
kronii: Kronii, time and space should really have lunch more often.|I slowed down the Earth for you. It was only a second.|You keep the time, and I’ll keep everything else.
fauna: Fauna, I brought your garden some sunshine!|I’ll be careful where I step. I promise.|The bread dogs miss you, and so do I!
mumei: Mumei, I kept every one of the rockets you sent me.|You can see your whole civilization from here! Oh, you could.|I drew you a constellation, so you can’t lose it.
bae: Bae, I brought you something round to throw!|You brought the chaos, and I brought the space to put it in!|Aussies stick together, so hop on!
irys: IRyS, I could hear you from the next galaxy!|Hope came from up here, you know. I waved at it.|You shine nearly as bright as my brightest star!
dino: I’m so sorry about that meteor. It slipped.
witch: You flew into my elbow. Are you all right?
nurse: Is there a bigger bandage? This is the size of my eyelash.
mad: He’s a good size now! Can he come and visit?
vamp: I’ll stand in front of the sun for you.
medusa: Your hair says hello! Hello, little ones!
cat: Here, kitty! I’ve got a very big ball!
hood: I can see Grandma’s house from here. You’re nearly there!
spider: Were you on my shoulder all day? You could have said hello!
nun: Say hi to the people upstairs for me! Never mind, I’ll do it.`,
  dino: `*: Rawr! Everybody run this way!|Don’t stand there! Actually, stand there!|I brought the whole herd!|They told me to walk, but I’ve got tiny arms and big dreams.|We’re very late, and we can’t stop!|Stampede! I’ve always wanted to say that.|One of us tripped, but keep going!|I can’t open doors with these arms, so I ran through the wall.|We heard there were snacks over here.
fork: Ame, you could have warned me about the meteor!|Did you bring me here with your watch? I don’t mind.|You’ll never dig up all of my secrets.
pin: You missed me last time, Mori!|You’ll have to catch the whole herd, Mori.|We’re loud, and we don’t know any lyrics.
knives: Kiara, we smelled chicken from a million years away.|Is your chicken my cousin? Don’t answer that.|We’d like forty buckets to go, please!
straw: Ina, can you draw me with longer arms?|Tell your takos to climb on! There’s plenty of room.|I made you a fossil. It’s my footprint.
kronii: Kronii, what time does the meteor get here?|You weren’t even born yet in my time.|Please don’t stop the clock while we’re all in the air!
fauna: Fauna, I promise that I only eat meat. And shrimp.|Your ferns taste just like they used to.|We went around the flowers. Most of them.
mumei: Mumei, birds used to be a lot bigger, you know.|You missed the best part of history!|My civilization was mostly yelling.
bae: Bae, get on! We’re not stopping!|Rats were very small back in my day.|I rolled a one, so now there are eleven of me.
irys: IRyS, can you sing something fast? We’re running!|My roar is flat, but yours is lovely.|We heard that hope was descending, so we looked up. Bad memories.
sana: Sana, please tell the meteors to stay up there.|You’re the first person who makes me feel small again.|Did you throw that rock? You can tell me.
spoon: Hey, it’s regular me! Try to keep up!|You traded the tail for longer arms? Good choice.|I’m older than you, so I get to go first.
witch: Your potion worked! There are eleven of me now!
nurse: Nurse, one of us has a sore toe, and we don’t know who.
mad: Did you bring us back? You should have brought fewer!
vamp: You’re four hundred years old? That’s adorable.
medusa: Please don’t turn us into a museum.
cat: You’re a tiny sabertooth! Come on, run with us!
hood: What big teeth I have! Do you like them?
spider: Spiders were as big as cars back then. I don’t miss it.
nun: Say a prayer for the one at the back. She’s slow.`,
  witch: `*: I followed the recipe. I just didn’t follow all of it.|This one was labeled “hair tonic.”|Oh, that’s the wrong bottle.|Does anybody know how to turn a frog back?|I’m a professional witch, starting this morning.|Look out below! I’m not very good at braking.|It’s supposed to be green. Probably.|I failed potions, but I did pass flying.|Nobody drink that, please.
spoon: Gura, I can turn you into a goldfish if you want.|Don’t swim in my cauldron again, please.|I needed a shark tooth. May I borrow one?
pin: Mori, your scythe would make a great broom.|They aren’t dead, Mori. They’re just frogs now.|I’ve got a potion that fixes your sleep schedule.
knives: Kiara, I’d stay away from the green gravy.|My cauldron is not a fryer, so put the basket down.|I’m sorry. Some of your customers are frogs now.
straw: Ina, can I borrow a page from your book?|I asked your takos for ink, and they all said “wah.”|Your book is much scarier than mine.
kronii: Kronii, it wears off in an hour. Or is it a year?|I need a pinch of time. Do you have any left?|You could rewind this if it goes badly, right?
fauna: Fauna, I picked some of your mushrooms. The glowing ones.|I need more pumpkins, and I need them quickly.|Your garden has the best ingredients. Please don’t be mad.
mumei: Mumei, every witch needs an owl. Are you busy?|I made you a memory potion, but I forgot where I put it.|You can ride on the broom if you hold on.
bae: Bae, I turned a rat into a coachman once. He quit.|I mixed them at random, so you’ll love this.|I need a rat for this recipe. Just kidding!
irys: IRyS, your singing cracked two of my bottles.|I need a tear from an angel and one from a demon. Got a minute?|Heads up, both of you!
sana: Sana, I flew into you earlier. I’m so sorry.|I’d need a lake of this to turn you into a frog.|Could you move Mercury a little? It’s ruining my spells.
fork: There’s a logical explanation for this, detective. It’s magic.|You time travel, and yet my broom is strange to you?|You look like me, but you’ve got fewer pumpkins.
dino: I can turn you back into a shark. Maybe. Probably not.
nurse: Take two of these and call me if you croak.
mad: You call it science, and I call it soup.
vamp: I ran out of bats, so I used frogs instead.
medusa: Can I have one snake hair? You’ve got plenty.
cat: I’ve been looking for a cat! The pay is mostly fish.
hood: I live in the woods too. Come by for tea!
spider: I need eight spider legs. No, no, keep yours!
nun: Hello, Sister! Please don’t throw water on me.`,
  nurse: `*: The nurse will see all of you now.|I’m driving, so please hold on to something.|I don’t have a license for this, but I do have a hat.|Did I hit somebody? Let me back up and check.|This won’t hurt me a bit.|Your insurance doesn’t cover this.|Please make way for the ambulance!|We have more patients now than when I started.|I haven’t lost a patient yet. I know exactly where they are.
spoon: Gura, brush all of your teeth. Yes, all of them.|You’re too small to ride in the front seat.|I hear that you’ve had nothing but shrimp all week.
fork: Ame, that syringe isn’t from my cupboard, is it?|Those hiccups still aren’t normal, detective.|I need you to stop diagnosing people as guilty.
knives: Kiara, stop faking a fever. I’m working.|Your waiting room is a restaurant. That’s smart, actually.|Yes, Kiara, I’m wearing the hat. Please focus.
straw: Ina, are the takos up to date on their shots?|You’ve been drawing for nine hours. Drink some water.|I sewed your tako back up, and he’s fine.
kronii: Kronii, your appointment was at noon.|I’ve got waiting rooms that feel longer than your time stops.|Your pulse ticks. That’s new.
fauna: Fauna, I prescribed them some fresh air.|Your herbal tea isn’t a medicine, but I’ll have a cup.|Take two leaves and call me in the morning.
mumei: Mumei, this is your third checkup today. You forgot.|I’m writing this on your hand so that you’ll remember.|Your feathers are in great shape. Your memory isn’t.
bae: Bae, you can’t roll a die for your blood type.|You’re the reason that I need two ambulances.|You sprained your ankle dancing again, didn’t you?
irys: IRyS, rest your voice. Both of your sides, please.|Your chart says “angel” and “demon.” I need to pick one.|Open wide and hold that note.
sana: Sana, the ambulance doesn’t fit you. We tried.|I’d take your temperature, but you’re a few thousand degrees.|Your back hurts because you’re carrying the solar system.
pin: You’re off duty, so I’m doing the opposite today.|You bring them in, and I’ll send them home.|You should smile more. We’d look great.
dino: You’re in great shape for a fossil.
witch: That potion isn’t approved by anybody.
mad: Is that a flask of coffee? Please say it’s coffee.
vamp: The blood bank called. They’d like it back.
medusa: You’ve got eleven patients on your head.
cat: I’m not a vet, but I’ve seen worse.
hood: I checked on your grandma. She’s doing fine.
spider: You’ll need four pairs of slippers.
nun: You pray for them, and I’ll steer.`,
  mad: `*: Experiment number twelve is going very well!|He was this small when I left him this morning.|I can make him bigger, but I can’t make him smaller.|It’s for science, so nobody can be mad at me.|Please write down what happens next.|Don’t press that button. I already pressed that button.|He only wants to be petted.|My calculations were off by about eleven meters.|The results are in, and they’re very heavy.
spoon: Gura, I could make you taller. There are side effects.|I tested the water you live in. It’s mostly salt.|Would you like to be the size of a whale?
fork: Ame, your time machine is held together with tape.|Let’s compare notes. Mine are on fire.|I found your missing syringe. He’s grown since then.
pin: Mori, hold off for a minute. I can still fix this one.|I invented a scythe that reaps by itself. We lost it.|Nobody’s dead yet, so it still counts as research.
knives: Kiara, I made a chicken with six legs. You’re welcome.|I tried your secret sauce in the lab, and it won.|Science says that phoenixes are reusable.
kronii: Kronii, I’d like to run this test again from yesterday.|Your sword runs on batteries, doesn’t it?|Please stop time for a moment so that I can find my notes.
fauna: Fauna, your tomatoes are the size of a house now.|I gave the tree some coffee. It’s awake now.|I promise that the plants volunteered.
mumei: Mumei, you agreed to this yesterday. You just forgot.|I built you a robot owl, and it’s already better at chess.|I need an owl’s opinion about my giant tako.
bae: Bae, you’re my favorite lab rat! It’s a compliment!|I replaced my calculator with one of your dice.|There’s a maze with cheese in it, if you’re interested.
irys: IRyS, I measured your voice, and it broke the ruler.|Which half of you should I test first?|I need ten seconds of your highest note. Wear these goggles.
sana: Sana, may I borrow a star? I’ll give it back dimmer.|You’re bigger than my experiment. Now I’m jealous.|I calculated your weight, and the paper caught fire.
straw: You’re me, but you’ve slept! What’s that like?|I borrowed one of your takos. He may look different.|You draw them, and I’ll make them enormous.
dino: You’re extinct on paper, but I never trust paper.
witch: We’re doing the same job, but I have a degree.
nurse: Nurse, I need a very large bandage.
vamp: How does the bat thing work? I have some wires here.
medusa: The snakes would be more efficient with wheels.
cat: Don’t push that flask off the table. Don’t you dare.
hood: I could make the wolf bigger. Say the word.
spider: Was it a radioactive one? Was it one of mine?
nun: I’d like to know what that light is made of.`,
  vamp: `*: I have so many hungry children to feed.|Good evening! It is evening, right?|They only bite a little.|I raised every one of these from an egg.|I’ll be quick, because the sun comes up soon.|Did anybody bring sunscreen?|I vant to sell you some chicken.|They’re free range, and they fly at night.|I hope that nobody here had garlic for lunch.
spoon: Gura, we’ve both got the teeth for this!|I can smell one drop of ketchup from a mile away.|I’m four hundred years old, and I’m still taller than you.
fork: Ame, stop checking if I’ve got a reflection.|There’s no mystery here. I’m obviously a vampire.|Put the garlic away, detective. That’s rude.
pin: Mori, I’m undead, so you’re stuck with me forever.|You came to my coffin party! Oh, you’re just working.|You look beautiful in the moonlight, Mori. Watch your left!
straw: Ina, I’ll need a portrait, because mirrors don’t work.|Ink is black, not red. I checked, and it tasted awful.|Can a tako be a vampire? I’m asking for a chicken.
kronii: Kronii, please make the night a bit longer.|I’ve lived for centuries, and I’m still late for everything.|When’s sunrise? It’s important!
fauna: Fauna, I only drink tomato juice. May I have a tomato?|I love your garden at night. Don’t show it to me at noon.|Please don’t plant any garlic. I’m begging you.
mumei: Mumei, you’re awake! Finally, another night person!|Owls and bats should really have lunch sometime.|You’ve got the spookiest smile, and I’m a vampire.
bae: Bae, some of my best friends are rats with wings.|I’m old money, and you’re loose change. Let’s party!|You had garlic bread, didn’t you? I can tell.
irys: IRyS, please keep the light side pointed over there.|I’m a big fan of your dark half.|Sing me a lullaby, because it’s nearly morning.
sana: Sana, could you put the sun away for a bit?|You make the best eclipses. Thank you.|You’re blocking the sunlight, and I love you for it.
knives: You’re out in the sun all day? How do you do it?|Hello, day shift! I’ve already opened the coffin.|You sell the chicken, and I turn it.
dino: You’re even older than I am! What’s your secret?
witch: Can that broom carry a coffin?
nurse: That red bag looks delicious. May I have it?
mad: Please don’t clone the chickens. There are plenty.
medusa: I’ve got bats, and you’ve got snakes. We should open a zoo.
cat: You and I are both great at napping all day.
hood: That’s such a pretty red. I mean the cape!
spider: You’ve decorated my castle perfectly.
nun: Sister, please point that light somewhere else!`,
  medusa: `*: Let me just fix my hair first.|Does anybody have a mirror? I’ve never used one.|Don’t look at me. I’m going to look at me.|The snakes wanted to come along.|I only need a second to check my face.|I’ve got a bad feeling about this mirror.|I’m so stunning that it’s a safety problem.|Somebody please catch me. No, don’t catch me.|I’ve never understood why people avoid eye contact.
spoon: Gura, the snakes think you’re a very round fish.|Eyes on the floor, shark. That’s it.|You’d make a lovely fountain.
fork: Ame, take off the magnifying glass. It’s for your safety.|There’s no mystery about the statues. It was me.|You could have warned me about the mirror.
pin: Mori, they aren’t dead. They’re decorations.|You’re the only person who never blinks first.|You keep the souls, and I’ll keep the statues.
knives: Kiara, the snakes would like eleven drumsticks.|I sent your chicken back. It was hard as a rock, and I’m sorry.|Please don’t put my snakes in a hairnet.
straw: Ina, paint me quickly, before I look.|Your takos and my snakes have started a book club.|You draw it, and I’ll do the sculpting.
fauna: Fauna, I left some new statues in your garden.|The snakes like your lap. They never like anybody.|I’ll water the flowers, but I won’t look at them.
mumei: Mumei, don’t feed the snakes. They’re lying to you.|You’ve met me before. That’s why your arm is stiff.|Your drawing of me is the only thing I’m scared of.
bae: Bae, the snakes would like you to stop squeaking.|I bet I can keep my eyes closed. I lost that bet.|You’d be a much quieter friend as a statue.
irys: IRyS, one of you may look, but not both.|Sing to the snakes. They sway, and it’s adorable.|My hair loves you, and it hates almost everybody.
sana: Sana, a statue of you would be a mountain.|You’re safe, because I can’t see that high up.|I turned one of your moons to stone. It already was? Good.
kronii: You brought a mirror to work? So did I!|Regular me has such calm hair.|One of us should win this, and we both look like winners.
dino: You’d be a very good fossil. I could help with that.
witch: Stop asking for my hair. They’ve got names.
nurse: One of the snakes has a cough.
mad: Please don’t plug anything into the snakes.
vamp: You can’t see yourself in a mirror? I’m jealous.
cat: Please stop batting at my hair.
hood: The snakes say that the wolf started it.
spider: We’d clear out any party in under a minute.
nun: I’ve been told to bow my head. All eleven of them.`,
  cat: `*: What does this do? Oh, it falls over.|I want that one. And that one. I want all of them.|They were too close to the edge.|I’m not sorry, and I’ll do it again.|There was a glass here, but there isn’t anymore.|You were all sitting on my spot.|I’m only going to touch it once.|Everything belongs on the floor.|It was like that when I got here.
spoon: Fish! I mean, hi, Gura!|I only want to smell the shark.|You’re the best-looking dinner that I’ve ever fought with.
fork: Ame, I put your evidence on the floor for you.|I didn’t do it, detective. Also, I’m going to do it again.|Is that a red dot? Where did it go?
pin: Mori, I’ve still got seven lives. Don’t round down.|Your lap looks comfortable. Finish fighting, please.|I knocked your notebook into a puddle. You’re welcome.
knives: Kiara, I smelled the chicken, and I came running.|I’ll guard the kitchen. From the inside.|You left the bucket open, so that’s on you.
straw: Ina, I walked across your painting. It’s better now.|Your takos wiggle, and I can’t help myself.|May I sit on your book while you’re reading it?
kronii: Kronii, your clock was ticking, so I hit it.|It’s dinnertime. It’s always dinnertime.|Your cape moves when you walk. That’s your own fault.
mumei: Mumei, you’ve got feathers. I’m trying very hard here.|I’m a cat and you’re a bird, but we can still be friends.|I brought you a present. It was alive earlier.
bae: Bae, I’m not chasing you. I’m only running behind you.|You squeaked, so I turned around.|I had a bet with myself, and you’re faster than I thought.
irys: IRyS, your crystals are so shiny and so easy to push.|Sing the one that makes my ears twitch.|Do you want to rub my belly? It’s a trap.
sana: Sana, that’s the biggest ball of yarn I’ve ever seen.|You’d have the warmest lap in the universe.|I tried to knock the moon off the sky. It was too far.
fauna: Hello, me! Please open this can.|I slept on your flowers. They’re flat now.|You grow the catnip, and I’ll do the rest.
dino: You’ve got a tail too! Hold it still for me.
witch: I’ll be your cat if I get the front of the broom.
nurse: I’m not going in the carrier.
mad: I’ve pushed nine of your flasks off. The tenth one exploded.
vamp: Your chickens are asleep. I’m only looking.
medusa: Your hair is made of string that moves!
hood: Tell the wolf that I’m not scared. I’m only fluffy.
spider: That’s a lot of legs. May I hit one?
nun: I sat in the holy light. It’s warm in there.`,
  hood: `*: He’s right behind me, isn’t he?|I found the wolf! He found me, too!|He’s usually very friendly!|I’m fine! Everything’s fine! Please move!|Excuse me! We’re coming through!|I had sandwiches in this basket, and he knows it!|Oh, wait. I’ve got an axe.|He started it, and I’m going to finish it.|Grandma never told me about this part.
spoon: Gura, what big teeth you have! Please use them!|Run, Gura! He likes seafood!|I’d stop to say hi, but there’s a wolf!
fork: Ame, he was dressed as my grandma the whole time!|You don’t need a magnifying glass to see this one!|I’d like to report a very large wolf!
pin: Mori, I’m not ready yet! I’ve got a delivery to make!|My axe is smaller than yours, but I’m a lot angrier!|You can have the wolf if you can catch him!
knives: Kiara, the basket is full of your chicken! That’s why he’s here!|Can I get an order to go? I’m already going!|He only wants the drumsticks, but they’re mine!
straw: Ina, please draw me something to hide behind!|Tell the takos not to pet him! Not yet!|He ate my map, so I don’t know where I’m going!
kronii: Kronii, stop time! Stop it right now! Please!|I’m running late, and I’m also just running!|I only need a three-second head start!
fauna: Fauna, I went off the path. You were right.|Your forest has a wolf in it! Did you know that?|Is there a tree that I can climb? A tall one?
bae: Bae, I bet you can’t outrun me! Please don’t win!|He chases anything that squeaks, so good luck!|This was a dare, wasn’t it? Was it your dare?
irys: IRyS, sing something! He loves music!|I scream almost as high as you do!|I could use some hope right about now!
sana: Sana, can you pick me up? I mean that literally!|He’s big, but he’s not as big as you!|Please ask the moon to calm him down!
mumei: You forgot to warn me about the wolf!|Hello, me! Remember this for later!|I found our axe! You left it in the woods!
dino: Can you outrun a wolf? I need to be faster than one of you!
witch: Your gingerbread house has no lock on the door!
nurse: He bit the basket! Does the basket need a shot?
mad: He was a normal size yesterday! What did you do?
vamp: Can you turn into a bat? That looks very useful right now!
medusa: Look at the wolf! No, not at me, at the wolf!
cat: Come on, kitty! We’re both leaving!
spider: Can I borrow some legs? I’ve only got two!
nun: Pray for me! Or for him! I haven’t decided yet!`,
  spider: `*: Just hanging around! Do you need some help?|Come here, everybody! Group hug!|You’re all stuck with me now!|I dropped in to say hello.|Eight legs means eight times the trouble!|I spent four minutes on that web, so please enjoy it.|Nobody move! Oh, you can’t. That’s great!|I’ve got everybody on the line!|Mind the web. Actually, don’t mind it.
spoon: Gura, I caught you a fish! No, wait, that’s you!|I’ve got eight legs, and you’ve got tiny ones. We average out!|Hold still, or you’ll be stuck in the group hug!
fork: Ame, I’ve cracked the case! It’s all connected! Look at the string!|You use red string, and I make my own!|I wasn’t eavesdropping. I was hanging from the ceiling.
pin: Mori, I wrapped them up for you like presents!|I can clap on four different beats at once!|Is there a reaper for spiders? Is she nice?
knives: Kiara, I can carry eight buckets! Give me a raise!|I made a drive-through window out of web!|Your chickens keep getting stuck. I’m so sorry!
straw: Ina, we both have eight legs! We’re practically cousins!|I knitted a scarf for every tako.|I drew a picture, but it came out as a web again.
kronii: Kronii, I wrapped up your clock. It was too loud.|I’ve got eight watches on, and I’m still late!|You look tense. Would you like to be in a cocoon?
fauna: Fauna, I’m good for the garden! I looked it up!|I put a web between your trees. You’re welcome!|I only eat the bad bugs. I ask them first.
mumei: Mumei, I tied a string around your finger so that you’d remember!|Come and see my web! You saw it already? Did you like it?|I’m a very friendly spider. Please don’t draw me.
irys: IRyS, I’ve got the strings, so you sing!|Both of your halves got stuck. That’s a first!|I dropped in on your high note!
sana: Sana, I tried to web the moon, and I ran out!|I climbed up to your shoulder. It took me all day!|You’d make a great ceiling!
bae: You did all that with only two legs?|I’m the scary one, and you’re the loud one. No, we’re both loud!|I’ll hold them still, and you roll something at them!
dino: You’re stomping near my web, and I respect it!
witch: No, you can’t have a leg! I’m using them all!
nurse: I made the bandages myself! They’re a bit sticky!
mad: Your death ray has a cobweb on it. That was me!
vamp: I redid the curtains in your castle!
medusa: Your snakes and my legs got tangled up. Give us a minute!
cat: It’s not a toy! It’s a web! Fine, it’s a toy!
hood: Is that basket for me? Is there a fly in it?
nun: There’s a cobweb in your bell tower. I live there now!`,
  nun: `*: Service is starting, so please take your seats!|The rope was not attached to anything. I know that now.|Good morning, everybody! I can’t stop!|I only meant to ring it once!|Please bow your heads! I mean it! Duck!|This is my first day with the bell.|Bless you, and you, and especially you over there!|Forgive me! I’m coming back around!|They told me to make a joyful noise.
spoon: Gura, duck! You’re short enough already! Never mind!|Bless your little shark heart!|The fish fry is on Friday. You aren’t on the menu!
fork: Ame, you can confess whenever you’re ready.|You’ve done something to the timeline again. I can feel it.|I didn’t do it, detective! The bell did it!
pin: Mori, I’m saving as many as I can! You’re very quick!|You bring them to the gate, and I’ll ring the bell!|I pray for your schedule every night.
knives: Kiara, we’d love to have you cater on Sunday!|You rise from the ashes, and I can’t even get off a bell!|Bless this bucket and everybody in it!
straw: Ina, that isn’t the same book as mine, is it?|Your takos have halos! Look at them!|You’re a priestess too! Do you know how to stop a bell?
kronii: Kronii, does this count as striking twelve?|I believe I’m ringing on the hour!|Please stop time! I’d like to get down!
fauna: Fauna, I didn’t mean to wake up the forest!|We’ve prayed for rain, so the garden should be happy.|You’ve got the calmest voice. Please talk me down from here!
mumei: Mumei, you’re already forgiven. You’ve just forgotten why.|I borrowed this from your bell tower!|Your drawing is in the chapel. We keep it covered.
bae: Bae, I’ve got a whole Sunday set aside for your confession.|No gambling in church! What are the odds, though?|I’ll pray for a six, but only once!
sana: Sana, you’re the only one closer to heaven than me!|Could you reach up and grab this bell? Please?|I think that I just saw your ankle.
irys: You’re the half that skipped choir practice!|I’ve heard what you do to windows, dear.|You’ve got the voice, and I’ve got the bell! Help me!
dino: You missed the ark, didn’t you?
witch: I’m not here for you, dear! Keep flying!
nurse: We may both need the ambulance after this!
mad: What have you done, child? How big is he?
vamp: Stand back! I’m holy, and I’m out of control!
medusa: I’ll be keeping my eyes closed, thank you!
cat: Please don’t bat at the bell! It’s going fast enough!
hood: That red hood is lovely! Look out!
spider: So you’re the one in my bell tower!`
})) { const o = COLLAB_SAYS[id] = { any: [], to: {} }; for (const l of text.split('\n')) { const i = l.indexOf(': '), k = l.slice(0, i), v = l.slice(i + 2).split('|'); if (k === '*') o.any = v; else o.to[k] = v } }
