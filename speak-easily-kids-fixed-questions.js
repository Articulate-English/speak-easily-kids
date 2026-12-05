/* ============================================================================
 * SPEAK EASILY KIDS — FIXED QUESTION SET v1.1-fix (complete: 20 topics x 12)
 * ============================================================================
 * v1.1 replaces the word banks and questions in seven topics that had a generic
 * fallback adjective set: My Favourite Things, Animals and Nature, Weather and
 * Seasons, Holidays and Travel, When I Grow Up, My Town or Village, and My
 * Hobbies.
 * The questions are open-ended, personal and imaginative, and each word bank
 * contains topic-specific vocabulary, including adjectives.
 * The follow-up ladders are now short, topic-relevant question sets for the
 * Questions list only; the deck no longer renders a ladder on the slide.
 * ========================================================================== */
window.SPEAKEASILYKIDS = {
  version: "1.1-fix",
  themes: ["Me and My Family","School and Friends","Fun and Free Time","The World Around Me"],
  topics: [
  {
    "slug": "my-family",
    "title": "My Family",
    "category": "me-and-my-family",
    "questions": [
      {
        "n": 1,
        "q": "What does your family look like?",
        "wordBank": "close-knit, quiet, noisy, caring, strict, traditional, tall, short, dark hair, green eyes",
        "hint": "Use two adjectives to describe each person, then say who you are closest to.",
        "model": "My family is close-knit. My mother is very caring and my father is strict but fair. We are a traditional family, so we eat dinner together every evening.",
        "ladder": [
          "Probe",
          "What else can you tell me about your family?",
          "Reason",
          "Why do you say your family is close-knit?",
          "Example",
          "Can you give me an example of a family tradition?",
          "Compare",
          "Is your family more like your mother's or your father's side?",
          "Reflect",
          "How did you feel when your family was together last week?",
          "Self-check",
          "Which word from the Word Bank did you use?"
        ]
      },
      {
        "n": 2,
        "q": "Which person in your family do you spend the most time with?",
        "wordBank": "grandparent, cousin, aunt, uncle, brother, sister, pet, whoever lives nearest",
        "hint": "Name the person, then give one detail about what you do together.",
        "model": "I spend the most time with my grandmother. We live next door, so we walk the dog together after school and watch films on Fridays.",
        "ladder": [
          "Probe",
          "What does she look like?",
          "Reason",
          "Why did you choose her?",
          "Example",
          "What do you usually do together?",
          "Compare",
          "Is she similar to you or very different?",
          "Reflect",
          "How do you feel when you are with her?",
          "Self-check",
          "What was the strongest adjective you used?"
        ]
      },
      {
        "n": 3,
        "q": "What is your favourite room in your home?",
        "wordBank": "kitchen, bedroom, living room, garden, cosy, bright, tidy, messy, sunny, warm",
        "hint": "Describe the room with two adjectives and say one thing you do there.",
        "model": "My favourite room is the kitchen. It is bright and cosy. I love helping my mother prepare lunch there after school.",
        "ladder": [
          "Probe",
          "What else is in the room?",
          "Reason",
          "Why is it your favourite?",
          "Example",
          "What do you usually cook or eat there?",
          "Compare",
          "Is the kitchen busier than the living room?",
          "Reflect",
          "How does the room make you feel?",
          "Self-check",
          "Which adjective describes the room?"
        ]
      },
      {
        "n": 4,
        "q": "What do you and your family do at the weekend?",
        "wordBank": "visit, play, watch, bake, walk, garden, puzzle, swim, rugby, cycling, Sunday lunch",
        "hint": "Say what you do, then give one reason why you enjoy it.",
        "model": "At the weekend we visit my grandparents. I like it because we play cards and I get a small treat afterwards.",
        "ladder": [
          "Probe",
          "What do you usually eat?",
          "Reason",
          "Why do you like it?",
          "Example",
          "Can you describe a recent weekend?",
          "Compare",
          "Is the weekend different from the school day?",
          "Reflect",
          "Which weekend activity do you enjoy most?",
          "Self-check",
          "What was the first activity you mentioned?"
        ]
      },
      {
        "n": 5,
        "q": "What do you think your family is like when they are tired?",
        "wordBank": "calm, grumpy, kind, sleepy, funny, patient, noisy, quiet, helpful",
        "hint": "Describe the mood, then give one example of what they do.",
        "model": "When they are tired they are usually calm and quiet. My father reads a book and my mother drinks tea in the evening.",
        "ladder": [
          "Probe",
          "How do you know they are tired?",
          "Reason",
          "What happens?",
          "Example",
          "Tell me about one evening when they were tired.",
          "Compare",
          "Is the family mood different at the weekend?",
          "Reflect",
          "What do you do when your family is quiet?",
          "Self-check",
          "What two adjectives did you choose?"
        ]
      },
      {
        "n": 6,
        "q": "How do you help at home?",
        "wordBank": "set the table, tidy my room, take out the rubbish, water the plants, walk the dog, wash the dishes",
        "hint": "Name the task, then say who it helps and how often.",
        "model": "I water the plants and tidy my room. It helps my mother because she is busy in the kitchen in the morning.",
        "ladder": [
          "Probe",
          "How often do you do it?",
          "Reason",
          "Why is it useful?",
          "Example",
          "What happens if you do not do it?",
          "Compare",
          "Who else helps in your home?",
          "Reflect",
          "Do you like helping?",
          "Self-check",
          "Which task is easiest for you?"
        ]
      },
      {
        "n": 7,
        "q": "What is something your family has bought together?",
        "wordBank": "table, bike, game, camera, dog, holiday, present, rubbish bin, cushions",
        "hint": "Name the thing, then describe it in two words.",
        "model": "We bought a dog together last year. It is small and fluffy and it sleeps under the table in the living room.",
        "ladder": [
          "Probe",
          "How long have you had it?",
          "Reason",
          "Why did you choose it?",
          "Example",
          "What does it do?",
          "Compare",
          "Is it similar to a pet you know?",
          "Reflect",
          "What is the best thing about it?",
          "Self-check",
          "What two adjectives described the pet?"
        ]
      },
      {
        "n": 8,
        "q": "What do you and your family argue about?",
        "wordBank": "food, TV, noise, tidy, time, games, sweets, bedtime",
        "hint": "Say what you argue about, then give one fair example.",
        "model": "We argue about food sometimes. I want sweets, but my mother says it is almost dinner time.",
        "ladder": [
          "Probe",
          "How do you solve it?",
          "Reason",
          "Why is it a problem?",
          "Example",
          "Can you tell me about a recent argument?",
          "Compare",
          "Do your parents argue about the same things?",
          "Reflect",
          "What happened after the argument?",
          "Self-check",
          "Who started it?"
        ]
      },
      {
        "n": 9,
        "q": "Which member of your family are you most like?",
        "wordBank": "tall, funny, serious, patient, messy, organised, loud, shy",
        "hint": "Say who, then give one reason connected to that person.",
        "model": "I am most like my sister. We are both messy and we laugh at the same jokes, so we share a room.",
        "ladder": [
          "Probe",
          "What is she like?",
          "Reason",
          "Why would you say that?",
          "Example",
          "What do you do together?",
          "Compare",
          "Who in your family is least like you?",
          "Reflect",
          "What do you learn from her?",
          "Self-check",
          "What was the first similarity you noticed?"
        ]
      },
      {
        "n": 10,
        "q": "What is a family rule in your home?",
        "wordBank": "bedtime, homework, sweets, TV, shoes, noise, doors, windows",
        "hint": "Say the rule, then say who made it and why.",
        "model": "The rule is that we must be in bed by eight o'clock. My parents made it because we get tired and we need to sleep.",
        "ladder": [
          "Probe",
          "Is the rule fair?",
          "Reason",
          "Why did they make it?",
          "Example",
          "What happens if you break it?",
          "Compare",
          "Is the rule different for your brother or sister?",
          "Reflect",
          "Do you think rules help families?",
          "Self-check",
          "What is your favourite rule?"
        ]
      },
      {
        "n": 11,
        "q": "Tell me about a happy family moment you remember.",
        "wordBank": "laughed, photo, barbecue, holiday, games, song, surprise, cake, present",
        "hint": "Give one memory with two adjectives, then say why it was happy.",
        "model": "I remember a barbecue in the garden. We laughed a lot and danced to music, and there was a surprise cake for my father.",
        "ladder": [
          "Probe",
          "What happened next?",
          "Reason",
          "Why was it special?",
          "Example",
          "When did it happen?",
          "Compare",
          "Is this kind of family time common?",
          "Reflect",
          "Who was there?",
          "Self-check",
          "Which word describes the mood?"
        ]
      },
      {
        "n": 12,
        "q": "If your family moved to another country, what would change?",
        "wordBank": "school, food, language, friends, weather, house, traditions, pets",
        "hint": "Name one thing that changes and one thing that stays the same.",
        "model": "School and food would change. Friends would be hard because we would have to say goodbye, but our traditions would stay the same.",
        "ladder": [
          "Probe",
          "What else would change?",
          "Reason",
          "Why?",
          "Example",
          "What would you miss most?",
          "Compare",
          "Would you prefer your old home or a new one?",
          "Reflect",
          "How would you feel in the first week?",
          "Self-check",
          "Which change is biggest for you?"
        ]
      }
    ]
  },
  {
    "slug": "my-home-and-bedroom",
    "title": "My Home and Bedroom",
    "category": "me-and-my-family",
    "questions": [
      {
        "n": 1,
        "q": "What does your bedroom look like?",
        "wordBank": "tidy, messy, colourful, soft, bright, small, big, curtains, lamp, posters",
        "hint": "Use two adjectives, then say one thing in the room.",
        "model": "My bedroom is small but bright. It has colourful curtains and a soft rug, and there is a big poster on the wall.",
        "ladder": [
          "Probe",
          "What else is in the room?",
          "Reason",
          "Why is it yours?",
          "Example",
          "Can you describe your ideal bedroom?",
          "Compare",
          "Is it different from your brother's or sister's?",
          "Reflect",
          "How does the room make you feel?",
          "Self-check",
          "Which adjective describes the light?"
        ]
      },
      {
        "n": 2,
        "q": "What is your favourite thing in your room?",
        "wordBank": "book, toy, phone, lamp, poster, bowl, pillow, bed",
        "hint": "Name the thing, then say why it is special.",
        "model": "My favourite thing is my bookshelf. It is full of comics and I can read anywhere in bed.",
        "ladder": [
          "Probe",
          "How many books do you have?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What is the last book you read?",
          "Compare",
          "Is it bigger than your friend's room?",
          "Reflect",
          "How often do you use it?",
          "Self-check",
          "What is the first item you mentioned?"
        ]
      },
      {
        "n": 3,
        "q": "What do you do when you cannot sleep at night?",
        "wordBank": "read, listen, drink, breathe, think, draw, phone, story",
        "hint": "Say what you do, then give one reason it helps.",
        "model": "I drink warm milk and listen to soft music. It helps me breathe slowly and I stop thinking about school.",
        "ladder": [
          "Probe",
          "Do you do this alone?",
          "Reason",
          "Why does it help?",
          "Example",
          "What do you listen to?",
          "Compare",
          "Is it different from what your parents do?",
          "Reflect",
          "Does it work?",
          "Self-check",
          "Which step do you do first?"
        ]
      },
      {
        "n": 4,
        "q": "What would you change about your home?",
        "wordBank": "bigger, brighter, quieter, tidier, warmer, kitchen, garden, bathroom, garden",
        "hint": "Name one thing to change and one thing to keep.",
        "model": "I would make my bedroom brighter. I would keep my bookshelf because it is full of comics I love.",
        "ladder": [
          "Probe",
          "What else would you change?",
          "Reason",
          "Why that one?",
          "Example",
          "What would the room look like?",
          "Compare",
          "Is your home older or newer than your friend's?",
          "Reflect",
          "What would you keep the same?",
          "Self-check",
          "Which change is easiest?"
        ]
      },
      {
        "n": 5,
        "q": "What is the best place in your city to visit with your family?",
        "wordBank": "park, museum, beach, square, cinema, restaurant, garden, market",
        "hint": "Name the place, then give one reason and one activity.",
        "model": "The best place is the city park. We go there on Sundays, we play football and have a picnic on the grass.",
        "ladder": [
          "Probe",
          "When do you go?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you eat there?",
          "Compare",
          "Is it better than the cinema?",
          "Reflect",
          "Who do you go with?",
          "Self-check",
          "What is the main reason?"
        ]
      },
      {
        "n": 6,
        "q": "What sounds do you like and dislike at home?",
        "wordBank": "music, TV, dog, traffic, washing machine, people, rain, radio",
        "hint": "Say the sound, then give one reason and your feeling.",
        "model": "I like rain on the window because it is quiet and calming. I dislike the washing machine at night because it is noisy.",
        "ladder": [
          "Probe",
          "When do you hear it?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you do when it is loud?",
          "Compare",
          "Do you prefer quiet or loud homes?",
          "Reflect",
          "How does the sound make you feel?",
          "Self-check",
          "What is the first sound you named?"
        ]
      },
      {
        "n": 7,
        "q": "What do you do with your family in bad weather?",
        "wordBank": "board games, cinema, soup, blankets, telly, baking, puzzles, walks",
        "hint": "Say the activity, then give one reason it is good.",
        "model": "We make soup and watch films with blankets over us. It is good because we talk and we do not go out.",
        "ladder": [
          "Probe",
          "What do you watch?",
          "Reason",
          "Why is it good?",
          "Example",
          "What did you do last rainy day?",
          "Compare",
          "Is it different from summer weather?",
          "Reflect",
          "Who joins you?",
          "Self-check",
          "Which activity is cheapest?"
        ]
      },
      {
        "n": 8,
        "q": "What is a noise that reminds you of your home?",
        "wordBank": "laugh, dog, phone, door, radio, cooking, bells, music",
        "hint": "Say the noise, then give one memory connected to it.",
        "model": "The doorbell reminds me of my home. When I hear it, I remember my father opens the door after school to ask how my day was.",
        "ladder": [
          "Probe",
          "What does it sound like?",
          "Reason",
          "Why does it remind you?",
          "Example",
          "Who was there?",
          "Compare",
          "Does it happen every day?",
          "Reflect",
          "How do you feel when you hear it?",
          "Self-check",
          "What was the first memory?"
        ]
      },
      {
        "n": 9,
        "q": "If you could add one thing to your home, what would it be?",
        "wordBank": "gym, cinema, kitchen, pool, garden, library, workshop, cupboard",
        "hint": "Say the thing, then say who would use it and why.",
        "model": "I would add a small cinema. My brother and I could watch films on Fridays and we would not have to go to town.",
        "ladder": [
          "Probe",
          "What would you watch?",
          "Reason",
          "Why would it be good?",
          "Example",
          "Where would it be?",
          "Compare",
          "Is it useful or just fun?",
          "Reflect",
          "Who else would use it?",
          "Self-check",
          "What is the first idea?"
        ]
      },
      {
        "n": 10,
        "q": "What do you do to make your home cosy?",
        "wordBank": "lights, music, blankets, candles, cushions, tea, photos, plants",
        "hint": "Say the thing, then say when you do it and how it feels.",
        "model": "I turn on the lamps at night and put on soft music. It makes the house calm and warm before dinner.",
        "ladder": [
          "Probe",
          "What else do you do?",
          "Reason",
          "Why does it help?",
          "Example",
          "What do you listen to?",
          "Compare",
          "Is your home cozier than your friend's?",
          "Reflect",
          "Who else likes it?",
          "Self-check",
          "Which item do you use most?"
        ]
      },
      {
        "n": 11,
        "q": "What is one rule your home has that you think is good?",
        "wordBank": "shoes, TV, food, homework, doors, noise, clothes, windows",
        "hint": "Say the rule, then give a reason and an example.",
        "model": "We do not leave shoes in the hallway. It is good because the floor stays clean and we can walk barefoot at home.",
        "ladder": [
          "Probe",
          "Who made the rule?",
          "Reason",
          "Why?",
          "Example",
          "What happens if you break it?",
          "Compare",
          "Do your friends have the same rule?",
          "Reflect",
          "Is the rule fair?",
          "Self-check",
          "What is the first word you used?"
        ]
      },
      {
        "n": 12,
        "q": "What do you think your home will be like in twenty years?",
        "wordBank": "bigger, electric, quieter, smarter, greener, digital, less, more",
        "hint": "Say one change and one thing that stays the same.",
        "model": "The home will be smarter with lights that turn off themselves, but we will still eat dinner together as a family.",
        "ladder": [
          "Probe",
          "What else will change?",
          "Reason",
          "Why?",
          "Example",
          "What will you be doing then?",
          "Compare",
          "Is your home different from your grandparents' home?",
          "Reflect",
          "What would you keep?",
          "Self-check",
          "Which change is most exciting?"
        ]
      }
    ]
  },
  {
    "slug": "pets-and-animals",
    "title": "Pets and Animals",
    "category": "me-and-my-family",
    "questions": [
      {
        "n": 1,
        "q": "What pet do you have or would you like?",
        "wordBank": "dog, cat, rabbit, fish, hamster, parrot, small, fluffy, quiet, loyal",
        "hint": "Name the pet, then say two adjectives that describe it.",
        "model": "I have a cat. It is small and quiet, and it likes to sleep on my sofa in the afternoon.",
        "ladder": [
          "Probe",
          "What does it eat?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What does it do when it is happy?",
          "Compare",
          "Is it different from other pets?",
          "Reflect",
          "How do you feel with it?",
          "Self-check",
          "Which adjective is in the Word Bank?"
        ]
      },
      {
        "n": 2,
        "q": "What is the most interesting animal in your country?",
        "wordBank": "elephant, tiger, bear, bird, fish, lion, brown, striped, tall, loud",
        "hint": "Name the animal, then give one fact and one reason.",
        "model": "The most interesting animal is the eagle. It is big and strong, and it can fly very high above the mountains.",
        "ladder": [
          "Probe",
          "Where does it live?",
          "Reason",
          "Why is it interesting?",
          "Example",
          "What does it eat?",
          "Compare",
          "Is it common where you live?",
          "Reflect",
          "Would you like to see it?",
          "Self-check",
          "What is the first fact you gave?"
        ]
      },
      {
        "n": 3,
        "q": "Which animal would you not want as a pet? Why?",
        "wordBank": "dangerous, big, loud, strong, wild, shark, spider, snake",
        "hint": "Name the animal, then give one reason connected to it.",
        "model": "I would not want a snake as a pet. It is dangerous and quite scary, and I prefer a quiet animal like a rabbit.",
        "ladder": [
          "Probe",
          "What do snakes eat?",
          "Reason",
          "Why is it dangerous?",
          "Example",
          "What does it look like?",
          "Compare",
          "Is it different from a pet you like?",
          "Reflect",
          "What would you do if you saw one?",
          "Self-check",
          "Which adjective describes it?"
        ]
      },
      {
        "n": 4,
        "q": "What do animals need to be happy?",
        "wordBank": "food, water, shelter, love, space, care, warmth, grass",
        "hint": "Say one need, then give one example of how you give it.",
        "model": "Animals need food, water and love. When I feed my cat and play with her, she is happy and sleeps near me.",
        "ladder": [
          "Probe",
          "Do animals need friends?",
          "Reason",
          "Why?",
          "Example",
          "What does your pet do when it is hungry?",
          "Compare",
          "Is a pet's life easier than a wild animal's?",
          "Reflect",
          "What is the most important need?",
          "Self-check",
          "Which need is easiest to give?"
        ]
      },
      {
        "n": 5,
        "q": "What is your favourite season for animals?",
        "wordBank": "spring, summer, autumn, winter, young, hungry, colourful, active",
        "hint": "Name the season, then say what animals do then.",
        "model": "Summer is the best season for animals. They are active and hungry because there is plenty of food and warm weather.",
        "ladder": [
          "Probe",
          "What do birds do in summer?",
          "Reason",
          "Why is it the best?",
          "Example",
          "What happens in winter?",
          "Compare",
          "Is summer different from winter?",
          "Reflect",
          "What do you like about summer?",
          "Self-check",
          "Which season is your favourite?"
        ]
      },
      {
        "n": 6,
        "q": "What animal behaviour is surprising?",
        "wordBank": "hides, sleeps, changes, talks, builds, flies, jumps, sings",
        "hint": "Name the behaviour, then give one reason it is surprising.",
        "model": "It is surprising that bees build honey. They work together and make a sweet food from flowers, which is very smart.",
        "ladder": [
          "Probe",
          "How do bees make honey?",
          "Reason",
          "Why is it surprising?",
          "Example",
          "What else do bees do?",
          "Compare",
          "Is it different from other insects?",
          "Reflect",
          "Have you ever seen bees?",
          "Self-check",
          "Which behaviour is most surprising?"
        ]
      },
      {
        "n": 7,
        "q": "What is your favourite wild animal and why?",
        "wordBank": "gentle, strong, fast, colourful, quiet, brave, big, fierce",
        "hint": "Name the animal, then give one reason and one fact.",
        "model": "My favourite wild animal is the tiger. It is strong and colourful, with stripes that help it hide in the forest.",
        "ladder": [
          "Probe",
          "Where does it live?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What does it eat?",
          "Compare",
          "Is it dangerous?",
          "Reflect",
          "What would you ask a tiger?",
          "Self-check",
          "Which adjective describes it?"
        ]
      },
      {
        "n": 8,
        "q": "What do you think animals feel?",
        "wordBank": "happy, scared, hungry, tired, lonely, safe, cold, excited",
        "hint": "Name the feeling, then give one example of when an animal feels it.",
        "model": "Animals feel scared and happy. A dog is happy when it sees its owner, and it is scared when there is a loud noise.",
        "ladder": [
          "Probe",
          "Do animals feel sorry?",
          "Reason",
          "Why not?",
          "Example",
          "What does your pet do when it is scared?",
          "Compare",
          "Do people and animals feel the same?",
          "Reflect",
          "How do you know an animal is happy?",
          "Self-check",
          "Which feeling is most useful?"
        ]
      },
      {
        "n": 9,
        "q": "What is a problem humans cause for animals?",
        "wordBank": "pollution, noise, houses, hunting, litter, traffic, water",
        "hint": "Say the problem, then give one effect on animals.",
        "model": "People cause pollution, which makes rivers dirty and fish die. It is sad because animals need clean water to live.",
        "ladder": [
          "Probe",
          "What can we do?",
          "Reason",
          "Why is pollution bad?",
          "Example",
          "What happens in your town?",
          "Compare",
          "Is it different in other places?",
          "Reflect",
          "What would you change?",
          "Self-check",
          "Which problem is worst?"
        ]
      },
      {
        "n": 10,
        "q": "What animal is the best listener?",
        "wordBank": "dog, cat, bird, horse, mouse, sheep, owl, cow",
        "hint": "Name the animal, then say what it does and why.",
        "model": "The best listener is the dog. It sits close and waits for you to speak, and it never talks back.",
        "ladder": [
          "Probe",
          "Who does it listen to?",
          "Reason",
          "Why is that good?",
          "Example",
          "What does it do when you are sad?",
          "Compare",
          "Is it different from a cat?",
          "Reflect",
          "What would you say to a listening dog?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 11,
        "q": "If you could be an animal for one day, which would you choose?",
        "wordBank": "fast, quiet, big, small, free, strong, brave, colourful",
        "hint": "Name the animal, then say one thing you would do.",
        "model": "I would choose a bird because it can fly and see the world from above. I would fly over the mountains and the sea.",
        "ladder": [
          "Probe",
          "Where would you fly?",
          "Reason",
          "Why would you choose it?",
          "Example",
          "What would you see?",
          "Compare",
          "Would you come back to be human?",
          "Reflect",
          "What would you miss?",
          "Self-check",
          "Which adjective describes the bird?"
        ]
      },
      {
        "n": 12,
        "q": "What is something all animals share?",
        "wordBank": "food, water, home, family, sleep, fear, warmth",
        "hint": "Say the shared thing, then give one example.",
        "model": "All animals share the need for food and water. Every animal must find food to live, and water to drink.",
        "ladder": [
          "Probe",
          "Do animals share families?",
          "Reason",
          "How?",
          "Example",
          "What do baby animals do?",
          "Compare",
          "Do people share these things?",
          "Reflect",
          "What is your favourite animal need?",
          "Self-check",
          "Which word is in the Word Bank?"
        ]
      }
    ]
  },
  {
    "slug": "food-i-like",
    "title": "Food I Like",
    "category": "me-and-my-family",
    "questions": [
      {
        "n": 1,
        "q": "What is your favourite food?",
        "wordBank": "spicy, sweet, salty, bitter, crispy, creamy, hot, cold, homemade, fresh",
        "hint": "Name the food, then say two adjectives that describe it.",
        "model": "My favourite food is pizza. It is crispy on the outside and cheesy inside, and it is hot when it comes out.",
        "ladder": [
          "Probe",
          "What do you put on it?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What is your second favourite food?",
          "Compare",
          "Is it healthy?",
          "Reflect",
          "How often do you eat it?",
          "Self-check",
          "Which adjective describes the taste?"
        ]
      },
      {
        "n": 2,
        "q": "What food do you dislike? Why?",
        "wordBank": "bitter, sour, oily, chewy, strange, raw, lumpy, spicy",
        "hint": "Name the food, then give one reason and one example.",
        "model": "I dislike olives. They are bitter and strange, and I do not like the taste or the smell of them.",
        "ladder": [
          "Probe",
          "Have you ever tried them?",
          "Reason",
          "Why do you dislike it?",
          "Example",
          "What do they look like?",
          "Compare",
          "Is it different from another food you like?",
          "Reflect",
          "Would you try them again?",
          "Self-check",
          "Which adjective describes the taste?"
        ]
      },
      {
        "n": 3,
        "q": "What is a traditional dish in your country?",
        "wordBank": "soup, stew, rice, bread, sauce, roast, herbs, dough",
        "hint": "Name the dish, then say what it is made of and how it is cooked.",
        "model": "A traditional dish is lamb soup. It is made with lamb, potatoes and herbs, and it is cooked slowly in a pot.",
        "ladder": [
          "Probe",
          "When do families eat it?",
          "Reason",
          "Why is it traditional?",
          "Example",
          "What other dishes do you know?",
          "Compare",
          "Is it different from pizza?",
          "Reflect",
          "Do you like it?",
          "Self-check",
          "Which ingredient is most important?"
        ]
      },
      {
        "n": 4,
        "q": "What do you eat at special meals?",
        "wordBank": "roast, cake, bread, fish, cheese, garlic, chocolate",
        "hint": "Name the food, then say who you eat it with.",
        "model": "At special meals we eat roast chicken with rice and a chocolate cake. I eat it with my family on Sundays.",
        "ladder": [
          "Probe",
          "What else is on the table?",
          "Reason",
          "Why is it special?",
          "Example",
          "When is the last special meal?",
          "Compare",
          "Is it different from a normal meal?",
          "Reflect",
          "What is your favourite part?",
          "Self-check",
          "Which food is the first one you mentioned?"
        ]
      },
      {
        "n": 5,
        "q": "What do you do when you cannot find food you like?",
        "wordBank": "search, buy, cook, wait, deliver, taste, share, try",
        "hint": "Say what you do, then give one reason.",
        "model": "I search online and order it if I can. If I cannot find it, I cook something similar, like a pasta with cheese.",
        "ladder": [
          "Probe",
          "Where do you look?",
          "Reason",
          "Why do you order?",
          "Example",
          "What did you do last time?",
          "Compare",
          "Is it different at home or at school?",
          "Reflect",
          "What would you do if you were hungry?",
          "Self-check",
          "Which step do you do first?"
        ]
      },
      {
        "n": 6,
        "q": "What food makes you feel happy?",
        "wordBank": "chocolate, soup, ice cream, bread, honey, fruit, cake",
        "hint": "Name the food, then say when you eat it and how it feels.",
        "model": "Chocolate makes me happy. I eat it after school on Fridays, and it feels nice and sweet in my mouth.",
        "ladder": [
          "Probe",
          "What is in the chocolate?",
          "Reason",
          "Why does it help?",
          "Example",
          "What do you eat with it?",
          "Compare",
          "Is it healthy?",
          "Reflect",
          "When do you eat it?",
          "Self-check",
          "Which food is the first one?"
        ]
      },
      {
        "n": 7,
        "q": "What is the strangest food you have tried?",
        "wordBank": "strong, sweet, sour, soft, chewy, salty, exotic, unusual",
        "hint": "Name the food, then say what it tasted like.",
        "model": "The strangest food I have tried is pickled fish. It is sour and salty, and the texture is a bit soft and chewy.",
        "ladder": [
          "Probe",
          "Who offered it to you?",
          "Reason",
          "Why did you try it?",
          "Example",
          "Would you try it again?",
          "Compare",
          "Was it like a food you know?",
          "Reflect",
          "What did you expect?",
          "Self-check",
          "Which adjective describes it?"
        ]
      },
      {
        "n": 8,
        "q": "What is a healthy breakfast?",
        "wordBank": "oats, milk, fruit, eggs, honey, nuts, yogurt, cereal",
        "hint": "Name the food, then say why it is healthy.",
        "model": "A healthy breakfast is oats with milk and fruit. It gives me energy and does not make me feel heavy in the morning.",
        "ladder": [
          "Probe",
          "What do you drink with it?",
          "Reason",
          "Why is it healthy?",
          "Example",
          "What do your friends eat?",
          "Compare",
          "Is your breakfast different?",
          "Reflect",
          "What is the most important part?",
          "Self-check",
          "Which food is the least healthy?"
        ]
      },
      {
        "n": 9,
        "q": "What food would you want to learn to cook?",
        "wordBank": "pasta, soup, bread, cake, curry, cookies, salad, rice",
        "hint": "Name the dish, then say why and who would help.",
        "model": "I want to learn to cook pasta. My mother says it is simple, and I like the smell of garlic and tomatoes in the kitchen.",
        "ladder": [
          "Probe",
          "What else goes in it?",
          "Reason",
          "Why do you want to cook it?",
          "Example",
          "Have you ever cooked it?",
          "Compare",
          "Is it different from your friend's favourite?",
          "Reflect",
          "Who would help you?",
          "Self-check",
          "Which ingredient is the first one?"
        ]
      },
      {
        "n": 10,
        "q": "What food would you give to a friend?",
        "wordBank": "sandwich, juice, sweets, fruit, cheese, cookie, water",
        "hint": "Name the food, then say why you chose it.",
        "model": "I would give my friend a cheese sandwich and juice. It is simple, and it gives them energy without being too sweet.",
        "ladder": [
          "Probe",
          "What is in the sandwich?",
          "Reason",
          "Why did you choose it?",
          "Example",
          "Would they like it?",
          "Compare",
          "Is it different from the food you eat?",
          "Reflect",
          "Who would you give it to?",
          "Self-check",
          "Which item is the most filling?"
        ]
      },
      {
        "n": 11,
        "q": "What is something you want to try in the future?",
        "wordBank": "exotic, spicy, sweet, sour, roasted, grilled, fresh, creamy",
        "hint": "Name the food, then say what it tastes like.",
        "model": "I want to try a spicy curry. It is hot and sweet, and I am curious about the smell and the taste together.",
        "ladder": [
          "Probe",
          "Have you tried spice before?",
          "Reason",
          "Why do you want to try it?",
          "Example",
          "What country does it come from?",
          "Compare",
          "Is it different from your usual food?",
          "Reflect",
          "What would you do with the leftover?",
          "Self-check",
          "Which adjective describes the taste?"
        ]
      },
      {
        "n": 12,
        "q": "What is the best part about eating together?",
        "wordBank": "talk, laugh, share, food, table, family, friends",
        "hint": "Say the part, then give one example of a meal.",
        "model": "The best part about eating together is talking and laughing. At my house we share stories while we eat dinner, and we laugh a lot.",
        "ladder": [
          "Probe",
          "Who do you eat with?",
          "Reason",
          "Why is it good?",
          "Example",
          "What did you talk about?",
          "Compare",
          "Is it different on weekdays?",
          "Reflect",
          "What is the best meal you shared?",
          "Self-check",
          "Which word describes the mood?"
        ]
      }
    ]
  },
  {
    "slug": "helping-at-home",
    "title": "Helping at Home",
    "category": "me-and-my-family",
    "questions": [
      {
        "n": 1,
        "q": "What is one thing you do to help at home?",
        "wordBank": "tidy, set, take, wash, walk, water, sweep, make, hang, feed",
        "hint": "Say the task, then say who it helps and how often.",
        "model": "I water the plants and tidy my room. It helps my mother because she is busy in the kitchen in the morning.",
        "ladder": [
          "Probe",
          "How often do you do it?",
          "Reason",
          "Why is it useful?",
          "Example",
          "What happens if you do not do it?",
          "Compare",
          "Who else helps in your home?",
          "Reflect",
          "Do you like helping?",
          "Self-check",
          "Which task is easiest for you?"
        ]
      },
      {
        "n": 2,
        "q": "What do you do when a family member is busy?",
        "wordBank": "bake, fetch, tidy, sweep, ask, wash, carry, rest",
        "hint": "Say what you do, then give one reason it helps.",
        "model": "When my mother is busy, I fetch tea and tidy the table. It helps because she can finish her work without being interrupted.",
        "ladder": [
          "Probe",
          "When do you do it?",
          "Reason",
          "Why is it helpful?",
          "Example",
          "What do you say to her?",
          "Compare",
          "Is it different from what your brother does?",
          "Reflect",
          "How does she feel?",
          "Self-check",
          "Which task do you do first?"
        ]
      },
      {
        "n": 3,
        "q": "What is the hardest thing about helping at home?",
        "wordBank": "boring, heavy, difficult, early, messy, quiet, long, slow",
        "hint": "Say the difficulty, then give one example.",
        "model": "The hardest thing is taking out the rubbish. The bin is heavy and I have to carry it to the street, and it smells a little.",
        "ladder": [
          "Probe",
          "What do you do with the rubbish?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What time do you take it out?",
          "Compare",
          "Is it easier for your brother?",
          "Reflect",
          "Would you rather do it?",
          "Self-check",
          "Which word describes the bin?"
        ]
      },
      {
        "n": 4,
        "q": "What is something your family would thank you for?",
        "wordBank": "coffee, flowers, tea, sweets, ironing, mopping, washing",
        "hint": "Say what you did, then say how they reacted.",
        "model": "My mother would thank me for making tea in the evening. She was tired and I was already in the chair when she came home.",
        "ladder": [
          "Probe",
          "What did you make?",
          "Reason",
          "Why did it help?",
          "Example",
          "What did she say?",
          "Compare",
          "Is it different from your father's tasks?",
          "Reflect",
          "How did you feel?",
          "Self-check",
          "Which item did you prepare?"
        ]
      },
      {
        "n": 5,
        "q": "What do you think is a fair share of chores?",
        "wordBank": "equal, fair, small, big, easy, difficult, weekly, daily",
        "hint": "Say what you think, then give one reason.",
        "model": "I think it is fair to tidy my room once a week and water the plants every day. It is easy, and it keeps our home clean.",
        "ladder": [
          "Probe",
          "What do your siblings do?",
          "Reason",
          "Why is it fair?",
          "Example",
          "What would you change?",
          "Compare",
          "Is your share different from your friends'?",
          "Reflect",
          "What would you add?",
          "Self-check",
          "Which word describes the share?"
        ]
      },
      {
        "n": 6,
        "q": "What do you do to make your home happier?",
        "wordBank": "music, baking, painting, cleaning, washing, singing, flowers",
        "hint": "Say the thing, then say who notices and why.",
        "model": "I put on music while I do the dishes, and I sing a little song. My father smiles and joins in, so the house feels happier.",
        "ladder": [
          "Probe",
          "What do you sing?",
          "Reason",
          "Why does it help?",
          "Example",
          "What happens when you do not sing?",
          "Compare",
          "Is it different at school?",
          "Reflect",
          "Who else joins in?",
          "Self-check",
          "Which item do you use to make it happy?"
        ]
      },
      {
        "n": 7,
        "q": "What do you do when a sibling makes a mess?",
        "wordBank": "calm, tidy, ask, sweep, wait, clean, help",
        "hint": "Say what you do, then give one result.",
        "model": "I ask them to tidy their desk, and then I help them sort the toys. It is slower, but the room is clean afterwards.",
        "ladder": [
          "Probe",
          "What did they do?",
          "Reason",
          "Why did you help?",
          "Example",
          "What do you say?",
          "Compare",
          "Do you help them when they are busy?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes your action?"
        ]
      },
      {
        "n": 8,
        "q": "What is something your parents do that you appreciate?",
        "wordBank": "wash, cook, tidy, drive, check, hug, wait",
        "hint": "Name what they do, then give one reason you appreciate it.",
        "model": "My mother washes the dishes and cooks dinner. I appreciate it because she works all day and still takes care of us in the evening.",
        "ladder": [
          "Probe",
          "What does she do at weekends?",
          "Reason",
          "Why do you appreciate it?",
          "Example",
          "What does she say in the morning?",
          "Compare",
          "Is it different from your father's tasks?",
          "Reflect",
          "What would you say to her?",
          "Self-check",
          "Which task do you value most?"
        ]
      },
      {
        "n": 9,
        "q": "What is the best way to ask for help?",
        "wordBank": "quiet, politely, clearly, gently, quickly, directly, kindly",
        "hint": "Say how you ask, then give one example.",
        "model": "I ask politely and clearly. I say, 'Could you help me with the sheets?' and then I do my part while they are busy.",
        "ladder": [
          "Probe",
          "What do you say?",
          "Reason",
          "Why is it polite?",
          "Example",
          "What happens if you ask angrily?",
          "Compare",
          "Is it different from how you ask your friends?",
          "Reflect",
          "How do they reply?",
          "Self-check",
          "Which word describes your tone?"
        ]
      },
      {
        "n": 10,
        "q": "What would you do to make your home more peaceful?",
        "wordBank": "quiet, tidy, music, lights, order, calm, soft",
        "hint": "Say the thing, then say how it helps everyone.",
        "model": "I would keep a quiet corner with soft lights and plants. It helps the whole family feel calm when the day is noisy.",
        "ladder": [
          "Probe",
          "Where would it be?",
          "Reason",
          "Why is it quiet?",
          "Example",
          "What would you keep in it?",
          "Compare",
          "Is your home peaceful now?",
          "Reflect",
          "What would you add?",
          "Self-check",
          "Which word describes the space?"
        ]
      },
      {
        "n": 11,
        "q": "What do you think children learn from doing chores?",
        "wordBank": "respect, responsible, help, wait, patience, skill",
        "hint": "Say the lesson, then give one example.",
        "model": "Children learn to be responsible when they do chores. When I tidy my room, I see that I can look after my home myself.",
        "ladder": [
          "Probe",
          "What else do they learn?",
          "Reason",
          "Why is it important?",
          "Example",
          "What happens when you do not do it?",
          "Compare",
          "Is it different from school lessons?",
          "Reflect",
          "How does it help you later?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      },
      {
        "n": 12,
        "q": "What would you change about how your family does chores?",
        "wordBank": "clearer, fairer, quicker, easier, better, quieter",
        "hint": "Say what you would change, then give one reason.",
        "model": "I would make the chores clearer, so everyone knows exactly what they must do. It is easier than thinking about what to do all day.",
        "ladder": [
          "Probe",
          "What is unclear now?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What would you write on a list?",
          "Compare",
          "Is your family's system fair?",
          "Reflect",
          "Who would agree?",
          "Self-check",
          "Which word describes your change?"
        ]
      }
    ]
  },
  {
    "slug": "my-school-day",
    "title": "My School Day",
    "category": "school-and-friends",
    "questions": [
      {
        "n": 1,
        "q": "What is the first thing you do at school?",
        "wordBank": "greet, carry, walk, wait, line, desk, bell, bag",
        "hint": "Say the action, then say who you do it with.",
        "model": "The first thing I do is walk to the gate with my class and wait for the bell. Then I take my bag and go to my desk.",
        "ladder": [
          "Probe",
          "Who walks with you?",
          "Reason",
          "Why do you line up?",
          "Example",
          "What do you carry?",
          "Compare",
          "Is it different from the afternoon?",
          "Reflect",
          "How do you feel at the start of the day?",
          "Self-check",
          "Which word describes the first action?"
        ]
      },
      {
        "n": 2,
        "q": "What is your favourite subject at school?",
        "wordBank": "maths, science, art, sport, music, reading, history, stories",
        "hint": "Name the subject, then say why and one thing you do.",
        "model": "My favourite subject is art, because I can draw and it is quiet for me. I paint pictures and the classroom stays calm.",
        "ladder": [
          "Probe",
          "What do you draw?",
          "Reason",
          "Why is it your favourite?",
          "Example",
          "What do your friends like?",
          "Compare",
          "Is it different from maths?",
          "Reflect",
          "How do you feel in art?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      },
      {
        "n": 3,
        "q": "What do you find difficult at school?",
        "wordBank": "maths, reading, writing, speaking, quiet, homework, questions",
        "hint": "Name the thing, then give one reason and one way you handle it.",
        "model": "I find speaking in front of the class difficult. I get nervous, so I practise at home first and write my sentences down.",
        "ladder": [
          "Probe",
          "What do you do before the lesson?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What do your friends do?",
          "Compare",
          "Is it different from writing?",
          "Reflect",
          "What helps you?",
          "Self-check",
          "Which word describes your feeling?"
        ]
      },
      {
        "n": 4,
        "q": "What is a lesson that teaches you a lot?",
        "wordBank": "question, practise, lesson, idea, example, team, note",
        "hint": "Name the lesson, then say what it teaches you.",
        "model": "The lesson that teaches me the most is science, because we learn how things work. It gives me questions that I can check.",
        "ladder": [
          "Probe",
          "What do you do in that lesson?",
          "Reason",
          "Why is it useful?",
          "Example",
          "What did you learn?",
          "Compare",
          "Is it different from other subjects?",
          "Reflect",
          "How will it help you?",
          "Self-check",
          "Which word is a name of the lesson?"
        ]
      },
      {
        "n": 5,
        "q": "What do you do at break time?",
        "wordBank": "run, talk, share, laugh, read, play, watch, snack",
        "hint": "Say the activity, then give one detail.",
        "model": "At break I run to the playground, and I talk with my friends about football. Sometimes I read a comic on the bench.",
        "ladder": [
          "Probe",
          "Who do you go with?",
          "Reason",
          "Why do you like break?",
          "Example",
          "What do you eat?",
          "Compare",
          "Is it different from indoor break?",
          "Reflect",
          "How do you feel after break?",
          "Self-check",
          "Which word describes the first action?"
        ]
      },
      {
        "n": 6,
        "q": "What do you do when you do not understand a lesson?",
        "wordBank": "ask, repeat, check, note, listen, try, help",
        "hint": "Say what you do, then give one reason.",
        "model": "I ask the teacher to repeat it slowly, and I note the key words. Then I practise at home with my notebook.",
        "ladder": [
          "Probe",
          "What do you do first?",
          "Reason",
          "Why is it useful?",
          "Example",
          "What happens if you do not ask?",
          "Compare",
          "Is it different in other classes?",
          "Reflect",
          "Who else helps you?",
          "Self-check",
          "Which step do you do first?"
        ]
      },
      {
        "n": 7,
        "q": "What is the best class rule?",
        "wordBank": "quiet, listen, write, share, wait, respect, keep",
        "hint": "Name the rule, then say why it helps.",
        "model": "The best rule is to listen before speaking. It helps us because everyone can finish their thought, and we do not interrupt each other.",
        "ladder": [
          "Probe",
          "Who made the rule?",
          "Reason",
          "Why is it good?",
          "Example",
          "What happens if you break it?",
          "Compare",
          "Is it different in other classes?",
          "Reflect",
          "How does it feel?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 8,
        "q": "What do you and your friends share at school?",
        "wordBank": "pencil, book, eraser, snack, water, idea",
        "hint": "Say the thing, then give one reason you share.",
        "model": "We share pencils and erasers when someone forgets theirs. It is good because we do not have to stop learning to look for things.",
        "ladder": [
          "Probe",
          "What do you share?",
          "Reason",
          "Why is it good?",
          "Example",
          "What did you share last week?",
          "Compare",
          "Is it different from home?",
          "Reflect",
          "How do they say thanks?",
          "Self-check",
          "Which item was the first one?"
        ]
      },
      {
        "n": 9,
        "q": "What do you want to be better at at school?",
        "wordBank": "quiet, write, speak, read, speed, draw",
        "hint": "Name the thing, then say why and one step.",
        "model": "I want to be better at reading aloud. I practise every evening with my comic, which makes my voice louder and clearer.",
        "ladder": [
          "Probe",
          "What do you read?",
          "Reason",
          "Why do you want to improve?",
          "Example",
          "What happens if you do not practise?",
          "Compare",
          "Is it different from writing?",
          "Reflect",
          "Who listens to you?",
          "Self-check",
          "Which word describes the improvement?"
        ]
      },
      {
        "n": 10,
        "q": "What do you do in the last lesson of the day?",
        "wordBank": "pack, check, tidy, walk, wait, chat",
        "hint": "Say the action, then give one detail.",
        "model": "In the last lesson I pack my bag and check my homework. Then I walk to the gate with my friends, and we chat for a while.",
        "ladder": [
          "Probe",
          "What do you pack first?",
          "Reason",
          "Why do you check?",
          "Example",
          "What do you do after school?",
          "Compare",
          "Is it different from the first lesson?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the last action?"
        ]
      },
      {
        "n": 11,
        "q": "What would you change about your school day?",
        "wordBank": "longer, shorter, later, quieter, hotter, brighter, calmer",
        "hint": "Say the change, then give one reason and one result.",
        "model": "I would make the morning quieter because the first lesson is noisy and it is hard to learn. It would help us concentrate.",
        "ladder": [
          "Probe",
          "What happens now?",
          "Reason",
          "Why is it noisy?",
          "Example",
          "What would you keep?",
          "Compare",
          "Is it different from your friend's school?",
          "Reflect",
          "How would you feel?",
          "Self-check",
          "Which word describes the change?"
        ]
      },
      {
        "n": 12,
        "q": "What is something you are proud of at school?",
        "wordBank": "mark, project, reading, song, clean, team",
        "hint": "Name the thing, then give one reason and one detail.",
        "model": "I am proud of my project about the weather. I worked in a team and we made a poster; the teacher gave us a good mark.",
        "ladder": [
          "Probe",
          "What did you do?",
          "Reason",
          "Why are you proud?",
          "Example",
          "What did your friends say?",
          "Compare",
          "Is it different from your friend's project?",
          "Reflect",
          "Who helped you?",
          "Self-check",
          "Which word describes the achievement?"
        ]
      }
    ]
  },
  {
    "slug": "my-teachers",
    "title": "My Teachers",
    "category": "school-and-friends",
    "questions": [
      {
        "n": 1,
        "q": "What do your teachers look like?",
        "wordBank": "friendly, tall, young, glasses, smile, book, name, hall",
        "hint": "Name one teacher, then describe them with two adjectives.",
        "model": "My teacher is friendly and tall. She has grey glasses and a red smile, and she always carries a book in her bag.",
        "ladder": [
          "Probe",
          "What does she teach?",
          "Reason",
          "Why do you like her?",
          "Example",
          "What is her name?",
          "Compare",
          "Is she different from other teachers?",
          "Reflect",
          "How do you greet her?",
          "Self-check",
          "Which word describes the first quality?"
        ]
      },
      {
        "n": 2,
        "q": "What do your teachers do when you make a mistake?",
        "wordBank": "calm, explain, wait, help, check, smile",
        "hint": "Name the action, then say how it makes you feel.",
        "model": "My teacher stays calm and explains it again. It makes me feel safe because I know I can ask without being scared.",
        "ladder": [
          "Probe",
          "What was the mistake?",
          "Reason",
          "Why is it useful?",
          "Example",
          "What did she say?",
          "Compare",
          "Is it different from other teachers?",
          "Reflect",
          "How do you feel afterwards?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 3,
        "q": "What is a teacher you admire?",
        "wordBank": "patient, kind, clever, fair, strong, gentle",
        "hint": "Name the teacher, then give one reason and one fact.",
        "model": "I admire my art teacher. She is patient, and she lets us try again when our painting is not perfect.",
        "ladder": [
          "Probe",
          "What do you do with her?",
          "Reason",
          "Why do you admire her?",
          "Example",
          "What has she taught you?",
          "Compare",
          "Is she different from your other teachers?",
          "Reflect",
          "What would you ask her?",
          "Self-check",
          "Which word describes her?"
        ]
      },
      {
        "n": 4,
        "q": "What do your teachers do to help you learn?",
        "wordBank": "check, read, play, note, practise, wait",
        "hint": "Name the help, then give one example.",
        "model": "My teachers check our homework and we practise the key words together. It helps because we get feedback before the test.",
        "ladder": [
          "Probe",
          "What do you check?",
          "Reason",
          "Why is it helpful?",
          "Example",
          "What do you practise?",
          "Compare",
          "Is it different from home?",
          "Reflect",
          "How do you feel after it?",
          "Self-check",
          "Which word describes the help?"
        ]
      },
      {
        "n": 5,
        "q": "What do your teachers do at break time?",
        "wordBank": "sit, drink, talk, watch, walk, smile",
        "hint": "Say what they do, then give one detail.",
        "model": "At break my teachers sit with the other staff and talk about their families, and they smile when they see us. They are kind.",
        "ladder": [
          "Probe",
          "Where do they sit?",
          "Reason",
          "Why do you notice?",
          "Example",
          "What do they say?",
          "Compare",
          "Is it different from teaching?",
          "Reflect",
          "What do they do after break?",
          "Self-check",
          "Which word describes their mood?"
        ]
      },
      {
        "n": 6,
        "q": "What do you want your teacher to know?",
        "wordBank": "quiet, tired, happy, busy, kind, lucky, brave",
        "hint": "Say what you want, then give one reason.",
        "model": "I want my teacher to know that I am a little quiet in class, but I try. She knows I am brave enough to ask when I am stuck.",
        "ladder": [
          "Probe",
          "What happens when you ask?",
          "Reason",
          "Why do you tell her?",
          "Example",
          "What did she say?",
          "Compare",
          "Is it different from you at home?",
          "Reflect",
          "How do you feel after?",
          "Self-check",
          "Which word describes your mood?"
        ]
      },
      {
        "n": 7,
        "q": "What do your teachers do to make the class comfortable?",
        "wordBank": "room, light, chair, name, team, noise",
        "hint": "Name the thing, then say why it helps.",
        "model": "My teachers make the room comfortable by sharing the board with us, and they let us choose our team names. It makes us feel included.",
        "ladder": [
          "Probe",
          "What do they do?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you choose?",
          "Compare",
          "Is it different from other rooms?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the room?"
        ]
      },
      {
        "n": 8,
        "q": "What is a teacher's nicest moment?",
        "wordBank": "thank, smile, note, gift, promise, help",
        "hint": "Say the moment, then give one detail.",
        "model": "A teacher's nicest moment is when a child says thank you. My teacher smiled and thanked me after I helped her carry the books.",
        "ladder": [
          "Probe",
          "What did you do?",
          "Reason",
          "Why was it nice?",
          "Example",
          "What did she say?",
          "Compare",
          "Do you thank your teachers?",
          "Reflect",
          "What else did you do?",
          "Self-check",
          "Which word describes the reaction?"
        ]
      },
      {
        "n": 9,
        "q": "What is a teacher who is hard to understand?",
        "wordBank": "clear, slowly, loud, patient, joke",
        "hint": "Name the teacher, then say what you would ask.",
        "model": "One teacher is hard to understand because she speaks quickly. I ask her to say it slowly, and she smiles and does.",
        "ladder": [
          "Probe",
          "What do you ask?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What did she say?",
          "Compare",
          "Is it different from other teachers?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the problem?"
        ]
      },
      {
        "n": 10,
        "q": "What do you think makes a great teacher?",
        "wordBank": "kind, fair, clear, strong, loud",
        "hint": "Name the quality, then give one example and one reason.",
        "model": "I think a great teacher is kind and fair. My art teacher is fair, so she lets us try again, and it makes us work harder.",
        "ladder": [
          "Probe",
          "What else makes a great teacher?",
          "Reason",
          "Why is it important?",
          "Example",
          "What does she do?",
          "Compare",
          "Is it different from your other teachers?",
          "Reflect",
          "What would you say to her?",
          "Self-check",
          "Which word describes the quality?"
        ]
      },
      {
        "n": 11,
        "q": "What do you do when you do not like your teacher?",
        "wordBank": "calm, talk, quiet, ask, note",
        "hint": "Say what you do, then give one result.",
        "model": "When I do not like my teacher, I stay calm and I quietly ask questions after the lesson. It helps me understand instead of feeling cross.",
        "ladder": [
          "Probe",
          "What is the lesson?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What do you ask?",
          "Compare",
          "Is it different from how you act at home?",
          "Reflect",
          "How do you feel afterwards?",
          "Self-check",
          "Which word describes your action?"
        ]
      },
      {
        "n": 12,
        "q": "What will you do in your future teaching?",
        "wordBank": "kind, clear, fair, fun, team",
        "hint": "Name the thing, then give one reason and one detail.",
        "model": "In the future I want to be a teacher who is kind and fair. I will let my class try again when an idea is not perfect, and I will listen to everyone.",
        "ladder": [
          "Probe",
          "What does that mean?",
          "Reason",
          "Why is it important?",
          "Example",
          "What would you do first?",
          "Compare",
          "Is it different from your teachers?",
          "Reflect",
          "What would you remember?",
          "Self-check",
          "Which word describes your way?"
        ]
      }
    ]
  },
  {
    "slug": "my-best-friend",
    "title": "My Best Friend",
    "category": "school-and-friends",
    "questions": [
      {
        "n": 1,
        "q": "How did you meet your best friend?",
        "wordBank": "meet, school, park, class, game, look, say",
        "hint": "Say where and when, then give one detail.",
        "model": "I met my best friend at school in Year 4. We sat next to each other at the maths table, and we both laughed at the same joke.",
        "ladder": [
          "Probe",
          "What was the joke?",
          "Reason",
          "Why did you laugh?",
          "Example",
          "Do you still sit together?",
          "Compare",
          "Is it different from school today?",
          "Reflect",
          "What do you talk about now?",
          "Self-check",
          "Which word describes the place?"
        ]
      },
      {
        "n": 2,
        "q": "What do you and your best friend do together?",
        "wordBank": "draw, run, build, share, watch, talk, play",
        "hint": "Say the activity, then give one reason you like it.",
        "model": "We draw comics and run in the playground. We like it because we can be loud and talk about our drawings later.",
        "ladder": [
          "Probe",
          "What do you draw?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you do at weekends?",
          "Compare",
          "Is it different from your other friends?",
          "Reflect",
          "What do you do when you argue?",
          "Self-check",
          "Which word describes the first action?"
        ]
      },
      {
        "n": 3,
        "q": "What is something your best friend is good at?",
        "wordBank": "kind, quick, calm, funny, strong, careful",
        "hint": "Name the skill, then give one example and one reason.",
        "model": "My best friend is very quick. She finishes her maths before the other children and helps them with the sums.",
        "ladder": [
          "Probe",
          "What else is she good at?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you do together?",
          "Compare",
          "Is she different from you?",
          "Reflect",
          "What does she say?",
          "Self-check",
          "Which word describes the skill?"
        ]
      },
      {
        "n": 4,
        "q": "What do you disagree about with your best friend?",
        "wordBank": "game, food, noise, TV, toys, rules",
        "hint": "Say what you disagree about, then give one way you sort it out.",
        "model": "We disagree about the games we play. She wants to play tag, but I want to draw. We sort it out by playing tag for ten minutes, then drawing.",
        "ladder": [
          "Probe",
          "What is the game?",
          "Reason",
          "Why do you disagree?",
          "Example",
          "What did you do?",
          "Compare",
          "Is it different from other friends?",
          "Reflect",
          "How do you feel afterwards?",
          "Self-check",
          "Which word describes the thing you disagreed about?"
        ]
      },
      {
        "n": 5,
        "q": "What is a secret you share with your best friend?",
        "wordBank": "plan, gift, song, note",
        "hint": "Say the secret, then give one reason it is a secret.",
        "model": "We share a plan to build a cardboard castle. It is our secret because no one else will help us, and we made the plan together.",
        "ladder": [
          "Probe",
          "What will you build?",
          "Reason",
          "Why is it a secret?",
          "Example",
          "What will you use?",
          "Compare",
          "Do you have other friends?",
          "Reflect",
          "What do you call the plan?",
          "Self-check",
          "Which word describes the plan?"
        ]
      },
      {
        "n": 6,
        "q": "What do you do to keep your friendship strong?",
        "wordBank": "talk, listen, share, help",
        "hint": "Say the action, then give one reason it matters.",
        "model": "I listen when my friend speaks and I do not interrupt. It matters because she feels heard, and we stay calm when we talk.",
        "ladder": [
          "Probe",
          "What do you listen to?",
          "Reason",
          "Why is it good?",
          "Example",
          "What did you listen about?",
          "Compare",
          "Is it different from other friends?",
          "Reflect",
          "What do you do next?",
          "Self-check",
          "Which word describes your action?"
        ]
      },
      {
        "n": 7,
        "q": "What do you and your best friend look like?",
        "wordBank": "tall, dark, short, kind, quick, funny",
        "hint": "Name one thing about each of you, then compare.",
        "model": "I am tall and dark, and my best friend is short and funny. We look different, but we laugh at the same jokes.",
        "ladder": [
          "Probe",
          "What does she look like?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do your friends say?",
          "Compare",
          "Are you different in other ways?",
          "Reflect",
          "What do you share?",
          "Self-check",
          "Which word describes the difference?"
        ]
      },
      {
        "n": 8,
        "q": "What would you do if your best friend moved away?",
        "wordBank": "write, visit, call, hope, miss, photo",
        "hint": "Say what you would do, then give one reason.",
        "model": "I would write a long letter and visit her house at weekends. I would hope she sends a photo of her new school, and I would miss her lessons.",
        "ladder": [
          "Probe",
          "How often would you visit?",
          "Reason",
          "Why do you want to stay in touch?",
          "Example",
          "What would you draw?",
          "Compare",
          "Is it different from how your parents move?",
          "Reflect",
          "What would you do first?",
          "Self-check",
          "Which word describes your feeling?"
        ]
      },
      {
        "n": 9,
        "q": "What is something you learned from your best friend?",
        "wordBank": "calm, quick, kind, patient, careful",
        "hint": "Say the thing, then give one example.",
        "model": "I learned to be calm. When we argue about the game, she says take a breath first, and we sort it out better.",
        "ladder": [
          "Probe",
          "What does she do?",
          "Reason",
          "Why did you learn it?",
          "Example",
          "What did you do?",
          "Compare",
          "Is it different from how you acted before?",
          "Reflect",
          "What did you say?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      },
      {
        "n": 10,
        "q": "What would you do to help your best friend?",
        "wordBank": "help, quiet, listen, clean, wait",
        "hint": "Name the help, then give one example.",
        "model": "I would help my best friend if she is sad, by sitting quietly next to her and listening. It is gentle, and it makes her feel less alone.",
        "ladder": [
          "Probe",
          "What does she do?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you say?",
          "Compare",
          "Is it different from how you help others?",
          "Reflect",
          "What does she do next?",
          "Self-check",
          "Which word describes the help?"
        ]
      },
      {
        "n": 11,
        "q": "What is the best memory you have with your best friend?",
        "wordBank": "photo, game, park, song, gift, surprise",
        "hint": "Name the memory, then give one detail.",
        "model": "The best memory is when we built a snow fort in the park last winter. We took a photo, and we laughed all afternoon.",
        "ladder": [
          "Probe",
          "What else did you build?",
          "Reason",
          "Why is it the best?",
          "Example",
          "What did you do next?",
          "Compare",
          "Is it different from summer?",
          "Reflect",
          "Who else was there?",
          "Self-check",
          "Which word describes the mood?"
        ]
      },
      {
        "n": 12,
        "q": "What do you want your friendship to be like in ten years?",
        "wordBank": "close, kind, fun, true, far, team",
        "hint": "Say the aim, then give one reason.",
        "model": "In ten years I want our friendship to be close and kind. It matters because we grew up together and we can still be a team.",
        "ladder": [
          "Probe",
          "What do you do together?",
          "Reason",
          "Why is it important?",
          "Example",
          "What do you do now?",
          "Compare",
          "Is it different from other friends?",
          "Reflect",
          "What would you keep?",
          "Self-check",
          "Which word describes the aim?"
        ]
      }
    ]
  },
  {
    "slug": "playing-together",
    "title": "Playing Together",
    "category": "school-and-friends",
    "questions": [
      {
        "n": 1,
        "q": "What do you like to play?",
        "wordBank": "tag, chase, build, draw, share, watch, paint",
        "hint": "Name the game, then say who you play it with.",
        "model": "I like to play tag with my class. We run in the playground and laugh when someone catches us, and we play after school too.",
        "ladder": [
          "Probe",
          "Where do you play?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you do when you are caught?",
          "Compare",
          "Is it different from your friend's favourite?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the first action?"
        ]
      },
      {
        "n": 2,
        "q": "What game is difficult to play?",
        "wordBank": "puzzle, rule, timer, quiet, team, board",
        "hint": "Name the game, then say why and how you practise.",
        "model": "The game that is difficult is the board puzzle. The pieces are many and the rules are small, so I practise at home with a timer.",
        "ladder": [
          "Probe",
          "What is the puzzle?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What do you do?",
          "Compare",
          "Is it different from the easy games?",
          "Reflect",
          "What do you do when you lose?",
          "Self-check",
          "Which word describes the game?"
        ]
      },
      {
        "n": 3,
        "q": "What is the best game you have ever played?",
        "wordBank": "laugh, run, build, share, prize",
        "hint": "Name the game, then give one detail and one result.",
        "model": "The best game I played was a relay race at school. We ran the track together and laughed the whole way, and we won a small prize.",
        "ladder": [
          "Probe",
          "Who was in your team?",
          "Reason",
          "Why is it the best?",
          "Example",
          "What did you do when you finished?",
          "Compare",
          "Is it different from individual games?",
          "Reflect",
          "What did you do after?",
          "Self-check",
          "Which word describes the result?"
        ]
      },
      {
        "n": 4,
        "q": "What do you do to be a good teammate?",
        "wordBank": "encourage, calm, share, wait",
        "hint": "Say the action, then give one example.",
        "model": "I encourage my teammates, especially when we are tired. I say, 'You can do it', and I pass the ball to them so everyone can try.",
        "ladder": [
          "Probe",
          "Who do you encourage?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do they do next?",
          "Compare",
          "Is it different from how you act at home?",
          "Reflect",
          "What do you say?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 5,
        "q": "What happens when you play with people you do not know?",
        "wordBank": "quiet, talk, watch, share, join",
        "hint": "Say what happens, then give one detail.",
        "model": "When I play with people I do not know, I wait and watch first. Then I ask, 'Can I join?' and we share the ball, which works well.",
        "ladder": [
          "Probe",
          "What do you say?",
          "Reason",
          "Why is it good?",
          "Example",
          "What happens if you ask too loudly?",
          "Compare",
          "Is it different from school?",
          "Reflect",
          "How do they reply?",
          "Self-check",
          "Which word describes the first action?"
        ]
      },
      {
        "n": 6,
        "q": "What is a game that brings people together?",
        "wordBank": "song, team, game, snack, story",
        "hint": "Name the thing, then say why it helps.",
        "model": "A song brings people together because everyone can sing the same words. It is quiet and happy, and we all finish at the same time.",
        "ladder": [
          "Probe",
          "What song?",
          "Reason",
          "Why is it good?",
          "Example",
          "Who sings it?",
          "Compare",
          "Is it different from a game?",
          "Reflect",
          "What do you do after?",
          "Self-check",
          "Which word describes the thing?"
        ]
      },
      {
        "n": 7,
        "q": "What do you do when someone wants to play but nobody has a ball?",
        "wordBank": "share, quiet, ask, wait",
        "hint": "Say what you do, then give one result.",
        "model": "I share the ball and ask the newcomer to join. It is quiet, and we wait for one round while we pass it around, so everyone plays.",
        "ladder": [
          "Probe",
          "What do you say?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do they do?",
          "Compare",
          "Is it different from how you act at home?",
          "Reflect",
          "How do they feel?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 8,
        "q": "What is the most fun kind of play?",
        "wordBank": "quiet, loud, fast, slow, wild, calm",
        "hint": "Name the kind, then give one example and one reason.",
        "model": "The most fun kind of play is loud and fast, because we run and shout. I like it when the playground is busy and everyone is laughing.",
        "ladder": [
          "Probe",
          "What do you do?",
          "Reason",
          "Why is it fun?",
          "Example",
          "What happens when it is quiet?",
          "Compare",
          "Is it different from calm play?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the play?"
        ]
      },
      {
        "n": 9,
        "q": "What do you do to make a new game?",
        "wordBank": "rules, paper, draw, name, talk",
        "hint": "Say what you do, then give one detail.",
        "model": "I make a new game by drawing a path with paper and writing the rules on a card. Then we name it 'The Treasure Hop' and we play it in the garden.",
        "ladder": [
          "Probe",
          "What is the path?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you name it?",
          "Compare",
          "Is it different from a game you know?",
          "Reflect",
          "What do you do next?",
          "Self-check",
          "Which word describes the first step?"
        ]
      },
      {
        "n": 10,
        "q": "What is the hardest part of playing together?",
        "wordBank": "tidy, stop, wait, share, quiet",
        "hint": "Say the hard part, then give one example.",
        "model": "The hardest part is stopping when the whistle blows. We do not want to stop, so we wait for one round and then we put our bags away quietly.",
        "ladder": [
          "Probe",
          "When do you stop?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What happens if you do not stop?",
          "Compare",
          "Is it different from home?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the hard part?"
        ]
      },
      {
        "n": 11,
        "q": "What would be the perfect play day for you?",
        "wordBank": "big, long, open, bright, warm, free",
        "hint": "Name the day, then give one detail and one reason.",
        "model": "The perfect play day is long and open, with a bright sky and warm weather. We play outside from morning to evening and do not have to come in.",
        "ladder": [
          "Probe",
          "What do you play?",
          "Reason",
          "Why is it perfect?",
          "Example",
          "What do you eat?",
          "Compare",
          "Is it different from school days?",
          "Reflect",
          "What do you do at night?",
          "Self-check",
          "Which word describes the sky?"
        ]
      },
      {
        "n": 12,
        "q": "What do you learn from playing with others?",
        "wordBank": "share, wait, calm, team",
        "hint": "Say the lesson, then give one example.",
        "model": "I learn to wait and share when I play with others. When I pass the ball instead of keeping it, the game lasts longer and everyone is included.",
        "ladder": [
          "Probe",
          "When did you learn it?",
          "Reason",
          "Why is it important?",
          "Example",
          "What happened when you waited?",
          "Compare",
          "Is it different from playing alone?",
          "Reflect",
          "What do you do next?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      }
    ]
  },
  {
    "slug": "my-favourite-subject",
    "title": "My Favourite Subject",
    "category": "school-and-friends",
    "questions": [
      {
        "n": 1,
        "q": "What do you like most about your favourite subject?",
        "wordBank": "maths, science, art, sport, music, reading, history, stories",
        "hint": "Name the subject, then say why and one thing you do.",
        "model": "I like art most because I can draw and it is quiet for me. I paint pictures and the classroom stays calm.",
        "ladder": [
          "Probe",
          "What do you draw?",
          "Reason",
          "Why is it your favourite?",
          "Example",
          "What do your friends like?",
          "Compare",
          "Is it different from maths?",
          "Reflect",
          "How do you feel in art?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      },
      {
        "n": 2,
        "q": "What is the most interesting subject?",
        "wordBank": "science, history, geography, maths, language, curious, facts",
        "hint": "Name the subject, then give one fact and one reason.",
        "model": "The most interesting subject is science, because we learn how things work. It gives me facts about the body and the stars.",
        "ladder": [
          "Probe",
          "What do you do in that lesson?",
          "Reason",
          "Why is it interesting?",
          "Example",
          "What did you learn?",
          "Compare",
          "Is it different from other subjects?",
          "Reflect",
          "How will it help you?",
          "Self-check",
          "Which word is a name of the lesson?"
        ]
      },
      {
        "n": 3,
        "q": "What do you do in your favourite lesson?",
        "wordBank": "draw, read, solve, sing, write, measure",
        "hint": "Say the action, then give one result.",
        "model": "In my favourite lesson I draw portraits and then I show them to the class. I share them on the wall, and the class says they are colourful.",
        "ladder": [
          "Probe",
          "What do you draw?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you do with them?",
          "Compare",
          "Is it different from other lessons?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the picture?"
        ]
      },
      {
        "n": 4,
        "q": "What subject do you find difficult?",
        "wordBank": "maths, grammar, quiet, writing, speed, spelling",
        "hint": "Name the subject, then give one reason and one way you handle it.",
        "model": "I find maths difficult because the sums move fast. I write the numbers in my notebook and check each one before I hand it in.",
        "ladder": [
          "Probe",
          "What do you do first?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What do you do when you are stuck?",
          "Compare",
          "Is it different from reading?",
          "Reflect",
          "What helps you?",
          "Self-check",
          "Which word describes the problem?"
        ]
      },
      {
        "n": 5,
        "q": "What would you study if you could choose?",
        "wordBank": "space, history, music, sport, languages, food",
        "hint": "Name the subject, then say why and one question you would ask.",
        "model": "I would study space, because it is big and quiet and I am curious about the stars. I would ask how far away they are and what they are made of.",
        "ladder": [
          "Probe",
          "What else would you learn?",
          "Reason",
          "Why is it interesting?",
          "Example",
          "What planet would you visit?",
          "Compare",
          "Is it different from your favourite subject?",
          "Reflect",
          "What does it feel like?",
          "Self-check",
          "Which word is in the Word Bank?"
        ]
      },
      {
        "n": 6,
        "q": "What is a subject you want to get better at?",
        "wordBank": "reading, writing, speaking, maths, score, again",
        "hint": "Name the subject, then give one step.",
        "model": "I want to get better at reading aloud. I read my comic every evening and mark a new word each night, so my voice gets stronger.",
        "ladder": [
          "Probe",
          "What do you read?",
          "Reason",
          "Why do you want to improve?",
          "Example",
          "What happens if you do not practise?",
          "Compare",
          "Is it different from writing?",
          "Reflect",
          "Who listens to you?",
          "Self-check",
          "Which word describes the step?"
        ]
      },
      {
        "n": 7,
        "q": "What did your favourite teacher help you with?",
        "wordBank": "question, patience, idea, note, score",
        "hint": "Say the subject, then give one example.",
        "model": "My favourite teacher helped me with reading. She let me read the story again and again, and she gave me a little note for each try.",
        "ladder": [
          "Probe",
          "What did you read?",
          "Reason",
          "Why was it helpful?",
          "Example",
          "What did she say?",
          "Compare",
          "Is it different from other teachers?",
          "Reflect",
          "What did you learn?",
          "Self-check",
          "Which word describes the help?"
        ]
      },
      {
        "n": 8,
        "q": "What do you do when you have a free lesson?",
        "wordBank": "quiet, draw, read, share, wait",
        "hint": "Say what you do, then give one result.",
        "model": "When I have a free lesson I read my comic in a quiet corner, and I share one new word with my friends afterwards.",
        "ladder": [
          "Probe",
          "What do you read?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do they ask?",
          "Compare",
          "Is it different from other children?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the place?"
        ]
      },
      {
        "n": 9,
        "q": "What is the most useful subject for your future?",
        "wordBank": "language, sport, money, food, mind",
        "hint": "Name the subject, then give one reason.",
        "model": "I think the most useful subject is language, because the world is big and people speak different words. I want to learn more of them.",
        "ladder": [
          "Probe",
          "Which language?",
          "Reason",
          "Why is it useful?",
          "Example",
          "What would you say?",
          "Compare",
          "Is it different from your friends?",
          "Reflect",
          "What do you want to say?",
          "Self-check",
          "Which word describes the reason?"
        ]
      },
      {
        "n": 10,
        "q": "What is a lesson that makes you think?",
        "wordBank": "idea, question, story, thought",
        "hint": "Name the lesson, then give one example.",
        "model": "The lesson that makes me think is history, because I ask what people believed long ago. It is a big question that does not have one answer.",
        "ladder": [
          "Probe",
          "What do you think?",
          "Reason",
          "Why does it make you think?",
          "Example",
          "What did you say?",
          "Compare",
          "Is it different from science?",
          "Reflect",
          "What is the question?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      },
      {
        "n": 11,
        "q": "What is the most difficult thing about your favourite subject?",
        "wordBank": "colour, mix, sketch, practice, neat",
        "hint": "Name the difficult thing, then give one step.",
        "model": "The most difficult thing about art is mixing the colours. I often use too much paint, so I practise small sketches and keep the colours bright.",
        "ladder": [
          "Probe",
          "What part is difficult?",
          "Reason",
          "Why is it difficult?",
          "Example",
          "What do you do when it is hard?",
          "Compare",
          "Is it difficult for other students too?",
          "Reflect",
          "How do you feel when you try?",
          "Self-check",
          "Which step helps you most?"
        ]
      },
      {
        "n": 12,
        "q": "What is the best lesson you have had?",
        "wordBank": "fun, question, mark, smile, idea",
        "hint": "Name the lesson, then give one detail.",
        "model": "The best lesson I had was when we made a question tree. We wrote our questions on big paper and put them up on the wall, so we could see them.",
        "ladder": [
          "Probe",
          "What did you write?",
          "Reason",
          "Why was it the best?",
          "Example",
          "What did your friends say?",
          "Compare",
          "Is it different from a normal lesson?",
          "Reflect",
          "What did you take away?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      }
    ]
  },
  {
    "slug": "games-and-sports",
    "title": "Games and Sports",
    "category": "fun-and-free-time",
    "questions": [
      {
        "n": 1,
        "q": "What sport do you like?",
        "wordBank": "football, basketball, swimming, running, quiet, strong",
        "hint": "Name the sport, then say why and one detail.",
        "model": "I like football, because I can run with my friends and score a goal. We play on Saturdays and the pitch is green.",
        "ladder": [
          "Probe",
          "Who do you play with?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you wear?",
          "Compare",
          "Is it different from your friend's sport?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the game?"
        ]
      },
      {
        "n": 2,
        "q": "What is your favourite game?",
        "wordBank": "puzzle, race, quiet, strong, build, share",
        "hint": "Name the game, then give one detail.",
        "model": "My favourite game is a running race. I like it because it is simple, and the ground is flat and open so we can run fast.",
        "ladder": [
          "Probe",
          "Who is in your team?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What is the prize?",
          "Compare",
          "Is it different from a game at home?",
          "Reflect",
          "What do you do after?",
          "Self-check",
          "Which word describes the game?"
        ]
      },
      {
        "n": 3,
        "q": "What sport is difficult?",
        "wordBank": "ball, timer, quiet, strong, balance",
        "hint": "Name the sport, then give one reason.",
        "model": "The sport that is difficult for me is basketball. I have to bounce the ball and catch it, and my hands are not strong enough yet.",
        "ladder": [
          "Probe",
          "What do you do?",
          "Reason",
          "Why is it hard?",
          "Example",
          "What do you practise?",
          "Compare",
          "Is it different from football?",
          "Reflect",
          "What do you do when you miss?",
          "Self-check",
          "Which word describes the problem?"
        ]
      },
      {
        "n": 4,
        "q": "What sport do you never want to play?",
        "wordBank": "snake, shark, big, loud, wild, height",
        "hint": "Name the sport, then give one reason.",
        "model": "I never want to play water polo. It looks loud, and the water is cold, and I am not strong enough to hold my breath.",
        "ladder": [
          "Probe",
          "What does it look like?",
          "Reason",
          "Why do you not want to?",
          "Example",
          "What would you wear?",
          "Compare",
          "Is it different from swimming?",
          "Reflect",
          "What would you watch instead?",
          "Self-check",
          "Which word describes the sport?"
        ]
      },
      {
        "n": 5,
        "q": "What is the funniest sport?",
        "wordBank": "slow, quiet, wild, calm",
        "hint": "Name the sport, then give one reason.",
        "model": "The funniest sport is the egg-and-spoon race. We walk with an egg on a spoon, and it is silly and slow, and the egg often falls.",
        "ladder": [
          "Probe",
          "What do you use?",
          "Reason",
          "Why is it funny?",
          "Example",
          "What happens when you lose it?",
          "Compare",
          "Is it different from a race?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the race?"
        ]
      },
      {
        "n": 6,
        "q": "What sport do you want to try?",
        "wordBank": "playing, quiet, strong, fresh",
        "hint": "Name the sport, then give one reason.",
        "model": "I want to try swimming, because it is quiet and I can float. It is not loud, and I can just lie back and let the water hold me.",
        "ladder": [
          "Probe",
          "What do you wear?",
          "Reason",
          "Why do you want to try it?",
          "Example",
          "What do you do?",
          "Compare",
          "Is it different from football?",
          "Reflect",
          "What would you do first?",
          "Self-check",
          "Which word describes the feeling?"
        ]
      },
      {
        "n": 7,
        "q": "What sport do you prefer with your friends?",
        "wordBank": "kitchen, street, field, park, sports",
        "hint": "Name the place, then give one detail.",
        "model": "I prefer sports on the field with my friends, because it is big and open and we can run without hurting our music. We play football and tag.",
        "ladder": [
          "Probe",
          "What do you play?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you do at the end?",
          "Compare",
          "Is it different from sports at school?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the place?"
        ]
      },
      {
        "n": 8,
        "q": "What is the most competitive part of sport?",
        "wordBank": "score, calm, wait, share, timer",
        "hint": "Say the part, then give one example.",
        "model": "The most competitive part is the score, because we want to win. I stay calm and wait for my turn, and I compare my time with the other children.",
        "ladder": [
          "Probe",
          "Who keeps the score?",
          "Reason",
          "Why is it competitive?",
          "Example",
          "What do you do when you lose?",
          "Compare",
          "Is it different from practice?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the part?"
        ]
      },
      {
        "n": 9,
        "q": "What is something sport teaches you?",
        "wordBank": "patient, kind, wait, calm",
        "hint": "Say the lesson, then give one example.",
        "model": "Sport teaches me to be patient. When I miss a shot, I wait for the next one instead of giving up, and I stay with my team.",
        "ladder": [
          "Probe",
          "What does sport teach?",
          "Reason",
          "Why is it important?",
          "Example",
          "What did you do?",
          "Compare",
          "Is it different from school?",
          "Reflect",
          "What do you do next?",
          "Self-check",
          "Which word describes the lesson?"
        ]
      },
      {
        "n": 10,
        "q": "What would you change about sport at school?",
        "wordBank": "longer, quieter, calmer, warmer",
        "hint": "Say the change, then give one reason.",
        "model": "I would make the break calmer, because sometimes it is too loud and we cannot think. A calmer break helps us play better.",
        "ladder": [
          "Probe",
          "What happens now?",
          "Reason",
          "Why is it loud?",
          "Example",
          "What would you keep?",
          "Compare",
          "Is it different from other schools?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the change?"
        ]
      },
      {
        "n": 11,
        "q": "What is the best team game?",
        "wordBank": "share, wait, calm, team",
        "hint": "Name the game, then give one detail.",
        "model": "The best team game is the relay race. We share the running and wait for each other to finish, and then we cheer together.",
        "ladder": [
          "Probe",
          "Who is in your team?",
          "Reason",
          "Why is it the best?",
          "Example",
          "What happens when you finish?",
          "Compare",
          "Is it different from a solo race?",
          "Reflect",
          "What do you do together?",
          "Self-check",
          "Which word describes the game?"
        ]
      },
      {
        "n": 12,
        "q": "What would you tell a friend who does not like sport?",
        "wordBank": "calm, try, wait, kind",
        "hint": "Say what you would say, then give one reason.",
        "model": "I would tell them to try one sport and wait for a week. It might not be for everyone at first, but it could be the quiet one they like.",
        "ladder": [
          "Probe",
          "What sport would you try?",
          "Reason",
          "Why do you say it?",
          "Example",
          "What does the friend say?",
          "Compare",
          "Is it different from your own likes?",
          "Reflect",
          "What do you do next?",
          "Self-check",
          "Which word describes your advice?"
        ]
      }
    ]
  },
  {
    "slug": "music-films-and-tv",
    "title": "Music, Films and TV",
    "category": "fun-and-free-time",
    "questions": [
      {
        "n": 1,
        "q": "What music do you like?",
        "wordBank": "quiet, loud, fast, slow, sweet, warm",
        "hint": "Name the music, then give one reason.",
        "model": "I like quiet music with a slow beat, because it is calm and I can sing the words. It helps me when I am doing my homework.",
        "ladder": [
          "Probe",
          "What do you listen to?",
          "Reason",
          "Why is it your favourite?",
          "Example",
          "What do you do while you listen?",
          "Compare",
          "Is it different from your friend's music?",
          "Reflect",
          "What is the first song you thought of?",
          "Self-check",
          "Which word describes the music?"
        ]
      },
      {
        "n": 2,
        "q": "What film do you like?",
        "wordBank": "loud, quiet, bright, warm, funny, brave",
        "hint": "Name the film, then give one reason.",
        "model": "I like a film with a brave girl, because she is kind and does not give up. It is quiet in the beginning and bright at the end.",
        "ladder": [
          "Probe",
          "What happens in it?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you do after?",
          "Compare",
          "Is it different from other films?",
          "Reflect",
          "What do you remember?",
          "Self-check",
          "Which word describes the film?"
        ]
      },
      {
        "n": 3,
        "q": "What TV programme do you watch?",
        "wordBank": "cartoon, quiet, loud, fast, funny",
        "hint": "Name the programme, then give one detail.",
        "model": "I watch a cartoon that is quiet and funny, with animals that make silly jokes. It ends with a little song, and it is easy to watch.",
        "ladder": [
          "Probe",
          "What is in it?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you do next?",
          "Compare",
          "Is it different from adult programmes?",
          "Reflect",
          "How long is it?",
          "Self-check",
          "Which word describes the programme?"
        ]
      },
      {
        "n": 4,
        "q": "What is a song that means something to you?",
        "wordBank": "slow, loud, sweet, warm, brave",
        "hint": "Name the song, then give one memory.",
        "model": "A song that means something is a slow song about the sea. I heard it when we went to the beach, and it is quiet and warm.",
        "ladder": [
          "Probe",
          "Where did you hear it?",
          "Reason",
          "Why is it special?",
          "Example",
          "What do you do now?",
          "Compare",
          "Is it different from other songs?",
          "Reflect",
          "What do you feel?",
          "Self-check",
          "Which word describes the mood?"
        ]
      },
      {
        "n": 5,
        "q": "What do you do when you watch TV with your family?",
        "wordBank": "talk, quiet, laugh, share",
        "hint": "Say the action, then give one detail.",
        "model": "When I watch TV with my family, we talk about it afterwards. Sometimes we laugh and share a snack, and we do not play on our phones.",
        "ladder": [
          "Probe",
          "What do you watch?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you talk about?",
          "Compare",
          "Is it different from watching alone?",
          "Reflect",
          "What do you do after?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 6,
        "q": "What do you do when you watch a film alone?",
        "wordBank": "quiet, warm, fast, loud",
        "hint": "Say the action, then give one detail.",
        "model": "When I watch a film alone, I keep the volume quiet and I sip warm milk. It is calm, and I can watch for as long as I want.",
        "ladder": [
          "Probe",
          "What do you watch?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you do after?",
          "Compare",
          "Is it different from watching with friends?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the style?"
        ]
      },
      {
        "n": 7,
        "q": "What do you like about the TV screen?",
        "wordBank": "big, bright, warm, quiet, clear",
        "hint": "Name the thing, then give one reason.",
        "model": "I like a big, bright screen, because it is easy to see and the colours are clear. It makes the story look real and warm.",
        "ladder": [
          "Probe",
          "What do you watch?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you do near it?",
          "Compare",
          "Is it different from a small screen?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the screen?"
        ]
      },
      {
        "n": 8,
        "q": "What do you do when the TV is too loud?",
        "wordBank": "quiet, calm, ask, wait",
        "hint": "Say what you do, then give one result.",
        "model": "When the TV is too loud, I ask them to make it quieter. It is calm, and we talk about the film instead, so we can hear the words.",
        "ladder": [
          "Probe",
          "Who makes it loud?",
          "Reason",
          "Why is it loud?",
          "Example",
          "What do you say?",
          "Compare",
          "Is it different from home?",
          "Reflect",
          "How do they reply?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 9,
        "q": "What would you make your own show about?",
        "wordBank": "quiet, fast, sweet, warm",
        "hint": "Say the show, then give one detail.",
        "model": "I would make a show about quiet things: a little mouse, a rainy window, and a cup of tea. It would be calm and sweet and warm.",
        "ladder": [
          "Probe",
          "What would it be about?",
          "Reason",
          "Why do you want to make it?",
          "Example",
          "Who would watch it?",
          "Compare",
          "Is it different from other shows?",
          "Reflect",
          "How long would it be?",
          "Self-check",
          "Which word describes the show?"
        ]
      },
      {
        "n": 10,
        "q": "What is a character you admire?",
        "wordBank": "brave, kind, quick, careful",
        "hint": "Name the character, then give one reason.",
        "model": "I admire a brave girl, because she is kind and does not give up. She is quick to help and careful with her words.",
        "ladder": [
          "Probe",
          "What does she do?",
          "Reason",
          "Why do you like her?",
          "Example",
          "What happens to her?",
          "Compare",
          "Is it different from your heroes?",
          "Reflect",
          "What would you ask her?",
          "Self-check",
          "Which word describes the character?"
        ]
      },
      {
        "n": 11,
        "q": "What do you do when you cannot watch TV?",
        "wordBank": "quiet, read, calm, sing",
        "hint": "Say what you do, then give one detail.",
        "model": "When I cannot watch TV, I read my comic in a quiet corner and hum a slow song. It is calm, and I can still have a story time.",
        "ladder": [
          "Probe",
          "What do you read?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you do next?",
          "Compare",
          "Is it different from watching?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the place?"
        ]
      },
      {
        "n": 12,
        "q": "What do you want to watch in ten years?",
        "wordBank": "quiet, fast, clear, wild",
        "hint": "Say the programme, then give one reason.",
        "model": "In ten years I want to watch a calm film with clear pictures, because I will have a busy life and need something quiet and warm.",
        "ladder": [
          "Probe",
          "What will it be about?",
          "Reason",
          "Why do you want it?",
          "Example",
          "What will you watch with?",
          "Compare",
          "Is it different from now?",
          "Reflect",
          "How will you feel?",
          "Self-check",
          "Which word describes the film?"
        ]
      }
    ]
  },
  {
    "slug": "books-and-comics",
    "title": "Books and Comics",
    "category": "fun-and-free-time",
    "questions": [
      {
        "n": 1,
        "q": "What is your favourite book?",
        "wordBank": "quiet, funny, brave, short, long, colourful",
        "hint": "Name the book, then say why and one detail.",
        "model": "My favourite book is a comic about a brave girl, because it is funny and colourful, and she helps her friends when they are stuck.",
        "ladder": [
          "Probe",
          "What is it about?",
          "Reason",
          "Why do you like it?",
          "Example",
          "What do you do after?",
          "Compare",
          "Is it different from other comics?",
          "Reflect",
          "How long is it?",
          "Self-check",
          "Which word describes the book?"
        ]
      },
      {
        "n": 2,
        "q": "What is a book you have not finished?",
        "wordBank": "interesting, quiet, slow, loud",
        "hint": "Name the book, then say why you stopped and what you did.",
        "model": "I have not finished a story about a lost cat, because it is too quiet and slow. I read for ten minutes and then I went to do my homework.",
        "ladder": [
          "Probe",
          "What is it about?",
          "Reason",
          "Why did you stop?",
          "Example",
          "What did you do next?",
          "Compare",
          "Is it different from other books?",
          "Reflect",
          "Will you finish it?",
          "Self-check",
          "Which word describes the story?"
        ]
      },
      {
        "n": 3,
        "q": "What do you do when you read a good book?",
        "wordBank": "smile, quiet, note, share",
        "hint": "Say the action, then give one detail.",
        "model": "When I read a good book, I smile and I note one new word in my list. I also share the story with my friend, and we laugh about it.",
        "ladder": [
          "Probe",
          "What is the book?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you do next?",
          "Compare",
          "Is it different from reading alone?",
          "Reflect",
          "What do you share?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 4,
        "q": "What is the best story you heard?",
        "wordBank": "kind, brave, quiet, loud",
        "hint": "Say the story, then give one detail.",
        "model": "The best story I heard was about a brave mouse who found a lost key. It was quiet and kind, and it opened a door for a tired dog.",
        "ladder": [
          "Probe",
          "Who told it?",
          "Reason",
          "Why is it the best?",
          "Example",
          "What happened at the end?",
          "Compare",
          "Is it different from your books?",
          "Reflect",
          "What did you do next?",
          "Self-check",
          "Which word describes the story?"
        ]
      },
      {
        "n": 5,
        "q": "What do you do when you do not understand a word?",
        "wordBank": "check, note, ask, read, quiet",
        "hint": "Say what you do, then give one result.",
        "model": "I check the word in my dictionary and write it in my list. Then I read the sentence again, and the story makes sense.",
        "ladder": [
          "Probe",
          "How do you check it?",
          "Reason",
          "Why is it useful?",
          "Example",
          "What do you do with the word?",
          "Compare",
          "Is it different from your friend's way?",
          "Reflect",
          "How do you feel?",
          "Self-check",
          "Which word describes the step?"
        ]
      },
      {
        "n": 6,
        "q": "What is a comic that makes you laugh?",
        "wordBank": "loud, quiet, silly, quick",
        "hint": "Name the comic, then give one detail.",
        "model": "The comic that makes me laugh is the one with a small dog that is very quiet and does silly things. It is loud in the jokes and quick in the pictures.",
        "ladder": [
          "Probe",
          "What does the dog do?",
          "Reason",
          "Why do you laugh?",
          "Example",
          "What do your friends say?",
          "Compare",
          "Is it different from other comics?",
          "Reflect",
          "What do you do next?",
          "Self-check",
          "Which word describes the comic?"
        ]
      },
      {
        "n": 7,
        "q": "What is a book you want to read next?",
        "wordBank": "kind, brave, quiet, warm",
        "hint": "Name the book, then give one reason.",
        "model": "I want to read a book about a kind girl who finds a lost bird. It is quiet and warm, and I like stories where people help each other.",
        "ladder": [
          "Probe",
          "What happens next?",
          "Reason",
          "Why do you want it?",
          "Example",
          "What do you think it is about?",
          "Compare",
          "Is it different from your current book?",
          "Reflect",
          "When will you start?",
          "Self-check",
          "Which word describes the story?"
        ]
      },
      {
        "n": 8,
        "q": "What is a book that changed how you think?",
        "wordBank": "think, kind, brave, idea",
        "hint": "Name the book, then give one example.",
        "model": "A book that changed how I think is about a girl who is kind to a quiet monster. It made me think that quiet things can be friends too, so now I talk to the quiet children in my class.",
        "ladder": [
          "Probe",
          "What did you learn?",
          "Reason",
          "Why did it change you?",
          "Example",
          "What do you do now?",
          "Compare",
          "Is it different from your other books?",
          "Reflect",
          "What is the big idea?",
          "Self-check",
          "Which word describes the change?"
        ]
      },
      {
        "n": 9,
        "q": "What is a series you want to read?",
        "wordBank": "quick, quiet, long, warm",
        "hint": "Say the series, then give one reason.",
        "model": "I want to read a series that is quick and quiet, about a boy who hears the sounds of the house at night. It is long and warm, and I like to follow the clues.",
        "ladder": [
          "Probe",
          "What is the series about?",
          "Reason",
          "Why do you want it?",
          "Example",
          "What is the first book?",
          "Compare",
          "Is it different from standalone stories?",
          "Reflect",
          "How many books are there?",
          "Self-check",
          "Which word describes the series?"
        ]
      },
      {
        "n": 10,
        "q": "What do you do with a book after you read it?",
        "wordBank": "smile, note, share, ask",
        "hint": "Say the action, then give one result.",
        "model": "After I read a book I smile and note one new word. I share the story with my friend, and we compare what we liked, which makes us both smile.",
        "ladder": [
          "Probe",
          "What is the book?",
          "Reason",
          "Why is it good?",
          "Example",
          "What do you share?",
          "Compare",
          "Is it different from a movie?",
          "Reflect",
          "How do your friends react?",
          "Self-check",
          "Which word describes the action?"
        ]
      },
      {
        "n": 11,
        "q": "What is the most important thing about a story?",
        "wordBank": "kind, brave, question",
        "hint": "Say the thing, then give one reason.",
        "model": "The most important thing about a story is a kind question, because it makes us care about the people in it, and then we want to know what happens next.",
        "ladder": [
          "Probe",
          "What is the story about?",
          "Reason",
          "Why is it important?",
          "Example",
          "What did you ask?",
          "Compare",
          "Is it different from a fact book?",
          "Reflect",
          "What did you feel?",
          "Self-check",
          "Which word describes the story?"
        ]
      },
      {
        "n": 12,
        "q": "What is a book that made you feel calm?",
        "wordBank": "quiet, warm, sweet",
        "hint": "Name the book, then give one detail.",
        "model": "A book that made me calm is a quiet comic about a little bird and the rain. It is warm and sweet, and reading it slows my breathing.",
        "ladder": [
          "Probe",
          "What is it about?",
          "Reason",
          "Why did it calm you?",
          "Example",
          "What did you do next?",
          "Compare",
          "Is it different from other comics?",
          "Reflect",
          "What do you do now?",
          "Self-check",
          "Which word describes the mood?"
        ]
      }
    ]
  },
  {
    "slug": "my-hobbies",
    "title": "My Hobbies",
    "category": "fun-and-free-time",
    "questions": [
      {
        "n": 1,
        "q": "What is your favourite hobby, and how did you start it?",
        "wordBank": "drawing, painting, football, music, reading, dancing, collection, started, favourite, hobby",
        "hint": "Name the hobby and say how you started it.",
        "model": "My favourite hobby is drawing. I started it when I was seven, and now I draw every day after school.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 2,
        "q": "What hobby would you like to try this year?",
        "wordBank": "try, new, climb, dance, cook, chess, photography, learn, exciting, this year",
        "hint": "Name the hobby and say why you want to try it.",
        "model": "I would like to try photography this year. I want to take photos of the places I visit and the food I eat.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 3,
        "q": "What is a hobby you used to enjoy but do not do now?",
        "wordBank": "used to, enjoy, stop, swimming, dance, guitar, team, busy, time, missed",
        "hint": "Name the old hobby and say why you stopped doing it.",
        "model": "I used to enjoy swimming, but I stopped when I moved schools. I miss being in the water.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 4,
        "q": "What is something you are good at, even if it is not a hobby?",
        "wordBank": "good, sport, maths, art, music, kind, patient, quick, careful, proud",
        "hint": "Name something you are good at and say why.",
        "model": "I am good at being kind to my classmates. I am patient, and I like to help someone who is feeling left out.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 5,
        "q": "What do you do to relax after a busy day?",
        "wordBank": "relax, quiet, music, read, walk, shower, warm, calm, sleep, favourite",
        "hint": "Name two things you do to relax.",
        "model": "After a busy day I listen to music and take a warm shower. It helps me calm down and feel ready for the next day.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 6,
        "q": "What is a hobby you enjoy doing with someone else?",
        "wordBank": "with, friend, family, team, board, football, dance, cook, share, fun",
        "hint": "Name the hobby and the person you do it with.",
        "model": "I enjoy playing board games with my family on Friday nights. We play cards and laugh together.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 7,
        "q": "What is the strangest hobby you have heard of?",
        "wordBank": "strangest, hobby, heard, unusual, collect, rocks, stamps, funny, curious, imagined",
        "hint": "Describe a strange hobby and say why it is unusual.",
        "model": "I heard of a man who collects old keys. It is unusual because he does not use them, but he says every key has a story.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 8,
        "q": "What hobby makes you happy, and why?",
        "wordBank": "happy, hobby, garden, paint, dance, read, build, calm, smile, share",
        "hint": "Name the hobby and say why it makes you happy.",
        "model": "Gardening makes me happy because I can grow vegetables and spend time outside. It is calm and useful.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 9,
        "q": "What is a hobby you could teach someone?",
        "wordBank": "teach, someone, easy, simple, show, patience, practice, helpful, fun, learn",
        "hint": "Name the hobby and say how you would teach it.",
        "model": "I could teach someone to make a simple sandwich. It is easy, and I can show them the steps one by one.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 10,
        "q": "What do you do when a hobby is not fun anymore?",
        "wordBank": "not fun, stop, try, new, rest, friend, decide, change, enjoy, again",
        "hint": "Describe what you do when a hobby stops being fun.",
        "model": "When a hobby is not fun anymore I take a break and try something new. I do not want to force myself to do something I dislike.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 11,
        "q": "What hobby would you like to be famous for?",
        "wordBank": "famous, hobby, like, build, design, write, perform, invent, special, dream",
        "hint": "Name the hobby and say why you would like to be famous for it.",
        "model": "I would like to be famous for designing video games. I love creating stories and challenges, and I would love to share them with people.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 12,
        "q": "What is the best hobby for a busy day?",
        "wordBank": "best, busy, day, quick, simple, relax, short, easy, favourite, useful",
        "hint": "Name a quick hobby and say why it is good on a busy day.",
        "model": "The best hobby for a busy day is reading a short story. It is quick, relaxing, and I can finish one chapter before bed.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another hobby?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      }
    ]
  },
  {
    "slug": "my-favourite-things",
    "title": "My Favourite Things",
    "category": "fun-and-free-time",
    "questions": [
      {
        "n": 1,
        "q": "What is your favourite colour, and what does it make you think of?",
        "wordBank": "red, blue, green, yellow, bright, soft, warm, calm, favourite, colour",
        "hint": "Name the colour and say what it makes you think of.",
        "model": "My favourite colour is blue. It reminds me of the sea on a calm summer day.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 2,
        "q": "What is a small thing that always makes you smile?",
        "wordBank": "small, funny, warm, sweet, favourite, smile, gift, photo, toy, memory",
        "hint": "Name the thing and say why it makes you smile.",
        "model": "A small photo of my family makes me smile. It shows us at the beach, and everyone is laughing.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 3,
        "q": "If you could have anything in the world for your birthday, what would you choose?",
        "wordBank": "big, new, shiny, useful, fun, special, dream, choose, birthday, present",
        "hint": "Name the thing and say why you would choose it.",
        "model": "I would choose a new bike. It is fast and useful, and I could ride it with my friends.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 4,
        "q": "What is something you lost and then found again? How did you feel?",
        "wordBank": "lost, found, scared, worried, happy, lucky, careful, bag, key, memory",
        "hint": "Tell the story and say how you felt before and after you found it.",
        "model": "I lost my key in the park and I felt scared. When my father found it, I was relieved and lucky.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 5,
        "q": "What is a thing that helps you think when you are stuck?",
        "wordBank": "quiet, calm, clear, notebook, pen, window, tree, think, idea, puzzle",
        "hint": "Name the thing and explain how it helps you think.",
        "model": "A quiet window helps me think. I can watch the trees and let my ideas come one by one.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 6,
        "q": "What is something you share with your family that you love?",
        "wordBank": "share, warm, cosy, board, game, photo, kitchen, family, love, time",
        "hint": "Name the thing and say when you share it.",
        "model": "I love sharing a board game with my family in the evening. We play cards and laugh together.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 7,
        "q": "What is something you bought yourself that you are proud of?",
        "wordBank": "bought, proud, useful, bright, strong, careful, save, buy, choice, pride",
        "hint": "Name the thing and say why you are proud of it.",
        "model": "I bought a bright water bottle myself. I am proud because I saved my pocket money to buy it.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 8,
        "q": "What is something you want to keep forever, and why?",
        "wordBank": "keep, forever, precious, soft, old, favourite, memory, safe, special, love",
        "hint": "Name the thing and explain why you want to keep it.",
        "model": "I want to keep my old sketchbook forever. It is soft and full of drawings from my childhood.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 9,
        "q": "What is a thing that makes your home feel special?",
        "wordBank": "home, warm, cosy, family, photo, lamp, blanket, music, special, love",
        "hint": "Name the thing and explain how it makes your home feel special.",
        "model": "A small lamp by my bed makes my home feel special. It is warm and soft, and I like to read with it.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 10,
        "q": "If there was a fire, what is the one thing you would save?",
        "wordBank": "save, fire, safe, family, photo, phone, pet, precious, quick, brave",
        "hint": "Name the thing and say why it is the one you would save.",
        "model": "I would save my family photo. It is precious and shows the people I love, so it is the one thing I would save.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 11,
        "q": "What is a thing that reminds you of someone you love?",
        "wordBank": "remind, love, photo, voice, smell, warm, memory, person, special, miss",
        "hint": "Name the thing and say who it reminds you of.",
        "model": "The smell of my grandmother's cooking reminds me of her. It is warm and familiar, and it makes me feel close to her.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 12,
        "q": "What is something you want to learn about, and why?",
        "wordBank": "learn, curious, new, deep, space, animal, history, why, interesting, explore",
        "hint": "Name the subject and say why you want to learn about it.",
        "model": "I want to learn about space because it is new and deep. I want to know what is beyond the stars.",
        "ladder": [
          "Follow-up",
          "Can you tell me more about it?",
          "Follow-up",
          "Why do you like it?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from something else you love?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      }
    ]
  },
  {
    "slug": "animals-and-nature",
    "title": "Animals and Nature",
    "category": "the-world-around-me",
    "questions": [
      {
        "n": 1,
        "q": "Which wild animal would you most like to see, and where would you go?",
        "wordBank": "wild, see, tall, fast, colourful, brave, forest, safari, dream, animal",
        "hint": "Name the animal and say where you would go to see it.",
        "model": "I would most like to see a tiger in a forest. It is fast and strong, and I would go on a safari with my family.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 2,
        "q": "What is the most interesting animal in your country, and why?",
        "wordBank": "interesting, country, unique, big, small, strange, special, native, animal, why",
        "hint": "Name the animal and give one reason it is interesting.",
        "model": "The most interesting animal in my country is the eagle. It is big and strong, and it can fly very high.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 3,
        "q": "Which animal is in danger near you, and what could help?",
        "wordBank": "danger, near, help, protect, safe, home, clean, litter, save, animal",
        "hint": "Name the animal and give one way to help it.",
        "model": "The bees near my house are in danger because their flowers are disappearing. We can help by planting more flowers.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 4,
        "q": "If you could be any animal for a day, which would you choose?",
        "wordBank": "choose, fly, swim, run, fast, quiet, free, strong, small, day",
        "hint": "Name the animal and say one thing you would do.",
        "model": "I would choose a bird because I could fly. I would fly over the mountains and the sea and see the world from above.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 5,
        "q": "What do animals need to stay happy and healthy?",
        "wordBank": "food, water, home, sleep, space, care, love, warm, healthy, need",
        "hint": "Name two needs and give one example.",
        "model": "Animals need food, water and a safe home. My cat needs warm bedding and quiet places to sleep.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 6,
        "q": "What is your favourite wild place, and what do you do there?",
        "wordBank": "wild, place, forest, beach, mountain, park, walk, explore, quiet, favourite",
        "hint": "Name the place and say what you do there.",
        "model": "My favourite wild place is the forest near my home. I walk there with my father and listen to the birds.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 7,
        "q": "What animals live near your home, and when do you see them?",
        "wordBank": "animals, home, see, morning, evening, bird, cat, dog, garden, neighbour",
        "hint": "Name two animals and say when you see them.",
        "model": "Sparrows live near my home, and I see them in the morning in the garden. A cat visits our door at night.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 8,
        "q": "What is one problem animals face in towns, and how can we help?",
        "wordBank": "problem, towns, litter, traffic, noise, home, help, clean, safe, animal",
        "hint": "Name the problem and one way to help.",
        "model": "Litter is a problem for animals in towns because they can eat it. We can help by putting litter in bins and keeping the park clean.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 9,
        "q": "What nature activity makes you happy, and why?",
        "wordBank": "nature, activity, happy, walk, draw, plant, water, explore, calm, outside",
        "hint": "Name the activity and say why it makes you happy.",
        "model": "Watering the plants makes me happy. It is calm and outside, and I like to see them grow.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 10,
        "q": "What do you think happens in the forest at night?",
        "wordBank": "forest, night, dark, quiet, animal, sleep, listen, owl, tree, imagine",
        "hint": "Use your imagination and say one thing that might happen.",
        "model": "At night I think the forest is quiet but alive. Owls call and small animals move between the trees.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 11,
        "q": "What is a plant you love, and what does it need to grow?",
        "wordBank": "plant, love, grow, water, sun, soil, green, leaf, flower, care",
        "hint": "Name the plant and say what it needs.",
        "model": "I love a small sunflower. It needs sun, water and soil to grow tall and yellow.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 12,
        "q": "What is the best season for nature, and why?",
        "wordBank": "season, best, nature, spring, summer, autumn, winter, green, bloom, warm",
        "hint": "Name the season and give one reason.",
        "model": "Spring is the best season for nature because everything wakes up. The trees bloom and the animals come out.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another animal or place?",
          "Follow-up",
          "What would you change to help it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      }
    ]
  },
  {
    "slug": "weather-and-seasons",
    "title": "Weather and Seasons",
    "category": "the-world-around-me",
    "questions": [
      {
        "n": 1,
        "q": "What is your favourite season, and what do you love most about it?",
        "wordBank": "favourite, season, love, warm, cold, bright, calm, outdoor, time",
        "hint": "Name the season and say what you love most about it.",
        "model": "My favourite season is summer because I love the warm, bright days. I can play outside and stay late with my friends.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 2,
        "q": "What do you do on a rainy day that you do not do on a sunny day?",
        "wordBank": "rainy, sunny, inside, home, puddle, jumper, story, hot chocolate, quiet, fun",
        "hint": "Name two things you do in the rain that you do not do in the sun.",
        "model": "On a rainy day I wear a jumper and drink hot chocolate at home. I also jump in puddles with my brothers.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 3,
        "q": "What is the wind like on a day you enjoy being outside?",
        "wordBank": "wind, day, outside, strong, soft, fast, calm, cold, fresh, enjoy",
        "hint": "Describe the wind and say why you enjoy being outside.",
        "model": "On a good day the wind is soft and fresh. It cools my face and makes the trees move, so I enjoy being outside.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 4,
        "q": "Which season is the coldest, and what do you wear?",
        "wordBank": "coldest, season, wear, coat, hat, gloves, warm, snow, winter, hot",
        "hint": "Name the season and list two things you wear.",
        "model": "Winter is the coldest season. I wear a coat, a hat and gloves to stay warm.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 5,
        "q": "What do you love most about summer?",
        "wordBank": "summer, love, warm, long, light, holiday, ice cream, play, swim, free",
        "hint": "Name two things you love most about summer.",
        "model": "I love that summer days are long and warm. I can swim, eat ice cream and play outside with my friends.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 6,
        "q": "What makes autumn feel different to you?",
        "wordBank": "autumn, different, leaves, cool, harvest, dark, pumpkin, walk, smell, change",
        "hint": "Describe one thing that makes autumn feel different.",
        "model": "Autumn feels different because the leaves turn brown and fall. The air is cooler, and I like walking and smelling the leaves.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 7,
        "q": "What do you do when the sun is very hot?",
        "wordBank": "sun, hot, shade, water, drink, hat, swim, rest, cool, outside",
        "hint": "Name two things you do when the sun is very hot.",
        "model": "When the sun is very hot I drink water and sit in the shade. I also swim or rest in the cool room.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 8,
        "q": "How does the weather change from morning to evening?",
        "wordBank": "weather, morning, evening, change, warm, cool, cloud, wind, sun, day",
        "hint": "Describe how the weather changes during the day.",
        "model": "The morning is often warm and sunny, but the evening can be cool and windy. The clouds may come and the sun may go down.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 9,
        "q": "What is the best weather for a walk, and why?",
        "wordBank": "best, weather, walk, clear, cool, bright, calm, fresh, outside, enjoy",
        "hint": "Name the weather and say why it is good for a walk.",
        "model": "The best weather for a walk is cool, clear and calm. The air is fresh, and I can see the path and the trees.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 10,
        "q": "What is one thing you notice when the seasons change?",
        "wordBank": "notice, seasons, change, light, leaves, animals, weather, temperature, day",
        "hint": "Describe one thing you notice when the seasons change.",
        "model": "I notice the light changes when the seasons change. The days get shorter in autumn and longer in summer.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 11,
        "q": "What do you do when the days get shorter?",
        "wordBank": "days, shorter, dark, evening, homework, light, lamp, rest, early, plan",
        "hint": "Name two things you do when the days get shorter.",
        "model": "When the days get shorter I finish my homework earlier and turn on a lamp in the evening. I also go to bed a little earlier.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 12,
        "q": "What would you tell a visitor about the weather here?",
        "wordBank": "tell, visitor, weather, here, warm, rainy, season, best, local, pack",
        "hint": "Tell the visitor what the weather is like and what to pack.",
        "model": "I would tell a visitor that the weather here is warm in summer and rainy in spring. They should pack a light coat and an umbrella.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another season or weather?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      }
    ]
  },
  {
    "slug": "holidays-and-travel",
    "title": "Holidays and Travel",
    "category": "the-world-around-me",
    "questions": [
      {
        "n": 1,
        "q": "What is your favourite holiday, and what makes it special?",
        "wordBank": "favourite, holiday, special, beach, family, food, relax, sunny, memory, trip",
        "hint": "Name the holiday and say what makes it special.",
        "model": "My favourite holiday is at the beach with my family. It is sunny, the food is good, and I can relax in the sea.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 2,
        "q": "What do you always pack for a trip, and why?",
        "wordBank": "pack, trip, always, towel, map, charger, clothes, light, useful, suitcase",
        "hint": "Name two things you always pack and say why.",
        "model": "I always pack a towel and a charger. The towel is useful after swimming, and the charger keeps my phone working.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 3,
        "q": "What is the best place you have visited, and what did you love there?",
        "wordBank": "best, place, visited, love, city, mountain, sea, food, view, memory",
        "hint": "Name the place and say what you loved there.",
        "model": "The best place I have visited is a small city by the sea. I loved the food, the views and the long walks by the water.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 4,
        "q": "What do you do on a long trip to stay busy?",
        "wordBank": "long, trip, busy, book, music, game, talk, window, snack, plan",
        "hint": "Name two things you do on a long trip.",
        "model": "On a long trip I read a book and listen to music. I also play games with my family and look out of the window.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 5,
        "q": "Which place would you most like to visit, and why?",
        "wordBank": "place, visit, dream, far, new, mountain, beach, city, curious, explore",
        "hint": "Name the place and say why you want to visit it.",
        "model": "I would most like to visit Japan because it is new and different. I want to see the cities, the food and the mountains.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 6,
        "q": "What do you miss most when you are away from home?",
        "wordBank": "miss, away, home, family, food, bed, pet, familiar, comfort, love",
        "hint": "Name one thing you miss and say why.",
        "model": "I miss my bed and my family when I am away. They make home feel warm and comfortable.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 7,
        "q": "What is a travel memory that still makes you laugh?",
        "wordBank": "travel, memory, laugh, funny, trip, family, unexpected, story, happy, share",
        "hint": "Tell a short travel memory and say why it makes you laugh.",
        "model": "On a trip my father got on the wrong bus and we ended up at a farm. We laughed all day, and it is a memory I still share.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 8,
        "q": "What do you pack differently for a cold trip?",
        "wordBank": "cold, pack, warm, coat, hat, gloves, jumper, socks, winter",
        "hint": "Name three things you pack for a cold trip.",
        "model": "For a cold trip I pack a warm coat, a hat, gloves and thick socks. I also bring a jumper for indoors.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 9,
        "q": "What is a travel habit you want to start?",
        "wordBank": "travel, habit, start, take, photos, notes, ask, local, learn, journal",
        "hint": "Name a travel habit you want to start.",
        "model": "I want to start taking photos of the food and the places I visit. It is a fun way to remember my trips.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 10,
        "q": "What is the most fun thing to do on a holiday?",
        "wordBank": "fun, holiday, best, swim, explore, eat, play, family, new, relax",
        "hint": "Name the most fun thing to do on a holiday.",
        "model": "The most fun thing to do on a holiday is to explore a new place with my family. We try new food and play games.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 11,
        "q": "What do you do if you get lost on a trip?",
        "wordBank": "lost, trip, stay, calm, ask, map, phone, help, safe, tourist",
        "hint": "Name two things you do if you get lost.",
        "model": "If I get lost I stay calm and ask a local person for help. I also check my map and use my phone.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 12,
        "q": "What do you want to do on your next holiday?",
        "wordBank": "next, holiday, want, do, swim, visit, eat, explore, family, dream",
        "hint": "Name two things you want to do on your next holiday.",
        "model": "On my next holiday I want to swim in the sea and visit a small town with my family. I also want to try the local food.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place or trip?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      }
    ]
  },
  {
    "slug": "when-i-grow-up",
    "title": "When I Grow Up",
    "category": "the-world-around-me",
    "questions": [
      {
        "n": 1,
        "q": "What do you want to be when you grow up, and why?",
        "wordBank": "grow, job, want, help, creative, kind, work, dream, why, future",
        "hint": "Name the job and say why you want it.",
        "model": "I want to be a teacher because I like helping children learn. I would be patient and kind.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 2,
        "q": "What do you want to learn first, and why?",
        "wordBank": "learn, first, new, skill, want, curious, practise, improve, why, choose",
        "hint": "Name the skill and say why you want to learn it.",
        "model": "I want to learn to code first because I am curious how apps work. I would practise and improve little by little.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 3,
        "q": "Which job do you think is important, and why?",
        "wordBank": "job, important, help, nurse, teacher, driver, clean, community, why, respect",
        "hint": "Name a job and say why it is important.",
        "model": "I think a nurse is important because they help people when they are sick. They need to be kind and careful.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 4,
        "q": "What would your perfect day look like when you are grown up?",
        "wordBank": "perfect, day, grown, wake, work, free, family, relax, evening, dream",
        "hint": "Describe your perfect day from morning to evening.",
        "model": "My perfect day would start with a big breakfast, then work on a project I enjoy. In the evening I would spend time with my family and relax.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 5,
        "q": "What would you like to make or build one day?",
        "wordBank": "make, build, create, treehouse, robot, cake, garden, design, proud, idea",
        "hint": "Name something you would like to make or build.",
        "model": "I would like to build a treehouse in my garden. It would be a fun project, and I would be proud of it.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 6,
        "q": "What do you hope people would say about you?",
        "wordBank": "hope, people, say, kind, helpful, honest, brave, friendly, remember, good",
        "hint": "Name two qualities you hope people would say about you.",
        "model": "I hope people would say I am kind and helpful. I want to be someone who listens and tries to make others feel welcome.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 7,
        "q": "What do you want to be good at?",
        "wordBank": "good, want, be, sport, music, art, read, maths, speak, practice",
        "hint": "Name something you want to be good at and say why.",
        "model": "I want to be good at speaking because I enjoy talking to people. I would practise and ask for feedback.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 8,
        "q": "What kind of home would you like to have?",
        "wordBank": "home, like, big, small, warm, quiet, garden, family, room, dream",
        "hint": "Describe the kind of home you would like.",
        "model": "I would like a warm home with a garden and a big kitchen. I would have a room for my books and a place for my family to meet.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 9,
        "q": "What would you buy with your first money?",
        "wordBank": "buy, first, money, save, book, game, gift, useful, choose, want",
        "hint": "Name what you would buy and why.",
        "model": "With my first money I would buy a good book. It is useful, and I can keep it and read it many times.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 10,
        "q": "What would you like to do to help other people?",
        "wordBank": "help, other, people, volunteer, listen, share, time, kind, community, support",
        "hint": "Name one way you would like to help people.",
        "model": "I would like to help other people by listening and sharing my time. I could volunteer at a community event or help a younger child.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 11,
        "q": "What do you want to be known for?",
        "wordBank": "known, for, kind, hard, work, creative, funny, honest, remember, good",
        "hint": "Name something you want to be known for.",
        "model": "I want to be known for being creative and hard-working. I want people to remember my ideas and my effort.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 12,
        "q": "What makes a good life for you?",
        "wordBank": "good, life, family, friends, health, safe, happy, free, love, simple",
        "hint": "Name three things that make a good life for you.",
        "model": "For me a good life has family, friends and good health. I also want to feel safe, happy and free to do the things I love.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another choice?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      }
    ]
  },
  {
    "slug": "my-town-or-village",
    "title": "My Town or Village",
    "category": "the-world-around-me",
    "questions": [
      {
        "n": 1,
        "q": "What does your town or village look like in the morning?",
        "wordBank": "town, morning, quiet, busy, bright, market, shop, school, street, wake",
        "hint": "Describe your town in the morning.",
        "model": "In the morning my town is quiet and bright. The baker opens the shop, children walk to school, and the market starts to fill.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 2,
        "q": "Which place is the busiest in your town, and what happens there?",
        "wordBank": "busiest, place, town, market, station, shop, people, noise, busy, time",
        "hint": "Name the busiest place and describe what happens there.",
        "model": "The market is the busiest place in my town. In the morning many people buy fruit, vegetables and bread.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 3,
        "q": "What is your favourite place in your town, and why?",
        "wordBank": "favourite, place, town, park, bench, tree, friends, relax, quiet, love",
        "hint": "Name your favourite place and say why you like it.",
        "model": "My favourite place is the park by the river. I can sit on a bench, watch the ducks and relax with my friends.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 4,
        "q": "What do you and your family do on weekends in your town?",
        "wordBank": "weekend, family, town, walk, park, café, shop, visit, together, free",
        "hint": "Name two things you and your family do on weekends.",
        "model": "On weekends we walk in the park and visit a café. Sometimes we go to the market and buy food for the week.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 5,
        "q": "Is there a place in your town you do not like? Why?",
        "wordBank": "place, town, like, noisy, busy, dirty, safe, quiet, choose, why",
        "hint": "Name a place you do not like and say why.",
        "model": "There is a busy road near my school that I do not like. It is noisy and unsafe when the traffic is heavy.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 6,
        "q": "How can you help make your town a better place?",
        "wordBank": "help, make, better, town, clean, litter, plant, friendly, safe, join",
        "hint": "Name one way you can help your town.",
        "model": "I can help by putting litter in the bin and joining a clean-up day. I can also be friendly and help new people feel welcome.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 7,
        "q": "What is a landmark in your town, and what is it called?",
        "wordBank": "landmark, town, called, old, tall, bridge, tower, statue, famous, look",
        "hint": "Name a landmark and what it is called.",
        "model": "A famous landmark in my town is the old bridge. It is tall and next to the river, and people take photos there.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 8,
        "q": "What do you think your town will be like in twenty years?",
        "wordBank": "think, town, twenty, years, new, green, busy, quiet, better, future",
        "hint": "Describe what you think your town will be like.",
        "model": "I think my town will be greener and busier in twenty years. There may be more parks and better transport, and I hope it stays friendly.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 9,
        "q": "What is the best food you can get in your town?",
        "wordBank": "best, food, town, eat, market, bakery, café, sweet, savoury, local",
        "hint": "Name the best food and where you can get it.",
        "model": "The best food in my town is the bread from the local bakery. It is fresh and warm, and I buy it every weekend.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 10,
        "q": "What is a sound you love in your town?",
        "wordBank": "sound, love, town, birds, market, music, bus, church, morning, happy",
        "hint": "Name a sound you love and say when you hear it.",
        "model": "I love the sound of the market in the morning. It is busy and happy, with people calling and vegetables being sold.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 11,
        "q": "What is one rule in your town that you think is good?",
        "wordBank": "rule, town, good, safety, quiet, road, park, respect, follow, fair",
        "hint": "Name a rule and say why it is good.",
        "model": "A good rule is to slow down near the school. It keeps children safe, and I think everyone should follow it.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      },
      {
        "n": 12,
        "q": "What do you want your town to be like in the future?",
        "wordBank": "want, town, future, green, clean, friendly, safe, busy, quiet, improve",
        "hint": "Describe what you want your town to be like.",
        "model": "I want my town to be green, clean and friendly. I hope there are more trees, safer streets and places for people to meet.",
        "ladder": [
          "Follow-up",
          "What do you like most about it?",
          "Follow-up",
          "Why does it matter to you?",
          "Follow-up",
          "Can you give an example?",
          "Follow-up",
          "How is it different from another place?",
          "Follow-up",
          "What would you change about it?",
          "Follow-up",
          "How did it make you feel?"
        ]
      }
    ]
  }
]
};
