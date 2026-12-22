// The practice versions: puzzles come from the seed and shape pool, looks from the theme.
'use strict';
module.exports = [
  {
    file: 'practice-1.html', id: 'practice-1', seed: 20270114, asFirstMade: true, // already done by the child, so its answers stay as they were
    pool: { plain: ['circle', 'square', 'triangle', 'star', 'hexagon'], directional: ['arrow', 'flag', 'heart', 'semi'] },
    theme: {
      breaks: true, title: 'Space Puzzle Mission', intro: 'Fly from planet to planet by solving picture puzzles.', ride: '🚀',
      heroes: [['🤖', 'Robot'], ['🦊', 'Fox'], ['🐱', 'Cat'], ['👽', 'Alien']],
      stops: [
        ['🌙', 'the Moon', 'Footprints on the Moon can last for millions of years, because no wind blows them away.'],
        ['🔴', 'Mars', 'Sunsets on Mars look blue.'],
        ['🪐', 'Saturn', "Saturn's rings are mostly chunks of ice."],
        ['☄️', 'a comet', "A comet's tail always points away from the Sun."],
        ['🌟', 'the stars', 'About one million Earths could fit inside the Sun.'],
      ],
      css: '--ink:#1c2340;--page:#eef1fb;--sky1:#141a3c;--sky2:#3b3f8f;--accent:#3d4fc4;--glow:#ffd23f',
    },
  },
  {
    file: 'practice-2.html', template: 'teach.html', id: 'practice-2', seed: 20270121, asFirstMade: true,
    pool: { plain: ['circle', 'diamond', 'pentagon', 'plus', 'trapezoid'], directional: ['arrow', 'ell', 'drop', 'semi'] },
    theme: {
      breaks: false, title: 'Ocean Puzzle Quest', intro: 'Sail from place to place by solving picture puzzles.', ride: '⛵',
      heroes: [['🐙', 'Octopus'], ['🐢', 'Turtle'], ['🦀', 'Crab'], ['🐬', 'Dolphin']],
      stops: [
        ['🐚', 'Shell Beach', 'An octopus has three hearts.'],
        ['🐠', 'the coral reef', 'Corals look like plants or rocks, but they are animals.'],
        ['⚓', 'the shipwreck', 'The Titanic rests more than two miles under the sea.'],
        ['🐋', 'Whale Bay', 'The blue whale is the largest animal known to have ever lived.'],
        ['💎', 'the treasure cave', 'Pearls grow inside shellfish such as oysters.'],
      ],
      css: '--ink:#2f4858;--bg1:#dff3f5;--bg2:#f8eee0;--accent:#2f8499;--a:#3fa7b5;--b:#ffd8a8',
    },
  },
  {
    file: 'practice-3.html', template: 'teach.html', id: 'practice-3', seed: 20270301,
    pool: { plain: ["square", "circle", "diamond", "hexagon", "plus"], directional: ["arrow", "drop", "flag", "semi"] },
    theme: {
      breaks: true, title: "Dinosaur Puzzle Trail", intro: "Follow the dinosaur trail by solving picture puzzles.", ride: "🦕",
      heroes: [["🦖", "T. rex"], ["🐊", "Croc"], ["🐢", "Turtle"], ["🦎", "Lizard"]],
      stops: [
        ["🥚", "Egg Valley", "Dinosaurs hatched from eggs, just like birds do."],
        ["🌿", "the fern forest", "Ferns grew on Earth before there were any dinosaurs."],
        ["🦴", "the fossil field", "Dinosaur fossils have been found on every continent, even Antarctica."],
        ["🌋", "the volcano", "Lava can be hotter than 1,000 degrees Celsius."],
        ["🦖", "the T. rex nest", "The biggest T. rex teeth were about as long as a banana."],
      ],
      css: '--ink:#45483a;--bg1:#edf3dd;--bg2:#fcefdd;--accent:#688844;--a:#7fa65c;--b:#ffd48f',
    },
  },
  {
    file: 'practice-4.html', template: 'teach.html', id: 'practice-4', seed: 20270302,
    pool: { plain: ["triangle", "pentagon", "circle", "star", "trapezoid"], directional: ["heart", "ell", "arrow", "semi"] },
    theme: {
      breaks: true, title: "Jungle Puzzle Safari", intro: "Paddle through the jungle by solving picture puzzles.", ride: "🛶",
      heroes: [["🐵", "Monkey"], ["🦁", "Lion"], ["🐯", "Tiger"], ["🐼", "Panda"]],
      stops: [
        ["🦜", "Parrot Point", "Some parrots can copy human words."],
        ["🐸", "Frog Pond", "Some frogs have see-through skin on their bellies."],
        ["🐒", "the monkey trees", "Some monkeys can hang by their tails."],
        ["🦥", "Sloth Corner", "Many sloths climb down from their trees only about once a week."],
        ["🐆", "the jaguar rocks", "No two jaguars have the same pattern of spots."],
      ],
      css: '--ink:#2f4a40;--bg1:#dff2e6;--bg2:#fdf3d8;--accent:#348a69;--a:#3f9f83;--b:#ffe08c',
    },
  },
  {
    file: 'practice-5.html', template: 'teach.html', id: 'practice-5', seed: 20270303,
    pool: { plain: ["hexagon", "square", "star", "pentagon", "plus"], directional: ["flag", "drop", "heart", "arrow"] },
    theme: {
      breaks: true, title: "Snow Puzzle Trek", intro: "Sled across the snow by solving picture puzzles.", ride: "🛷",
      heroes: [["🐧", "Penguin"], ["🐺", "Wolf"], ["🦉", "Owl"], ["🦌", "Reindeer"]],
      stops: [
        ["❄️", "Snowflake Hill", "Most snowflakes have six sides or six arms."],
        ["🐧", "Penguin Bay", "Emperor penguin fathers keep their egg warm on top of their feet."],
        ["⛄", "Snowman Village", "Snow looks white, but each ice crystal is clear."],
        ["🐻", "Bear Cave", "Polar bears have black skin under their fur."],
        ["🌌", "the northern lights", "The northern lights glow when tiny particles from the Sun hit the air high above Earth."],
      ],
      css: '--ink:#3a4668;--bg1:#e3edfb;--bg2:#f8eaf3;--accent:#5679bd;--a:#6f97d8;--b:#ffd3dd',
    },
  },
  {
    file: 'practice-6.html', template: 'teach.html', id: 'practice-6', seed: 20270304,
    pool: { plain: ["circle", "trapezoid", "diamond", "triangle", "hexagon"], directional: ["ell", "semi", "flag", "heart"] },
    theme: {
      breaks: true, title: "Train Puzzle Journey", intro: "Ride the train around the world by solving picture puzzles.", ride: "🚂",
      heroes: [["🐶", "Dog"], ["🐱", "Cat"], ["🐰", "Rabbit"], ["🐻", "Bear"]],
      stops: [
        ["🌉", "the big bridge", "The Golden Gate Bridge is painted orange, not gold."],
        ["🗼", "the tall tower", "The Eiffel Tower gets a few inches taller on hot summer days."],
        ["🐫", "the desert", "Camels store fat in their humps, not water."],
        ["🎡", "the fair", "The first Ferris wheel was built in Chicago in 1893."],
        ["🏯", "the castle", "The Great Wall of China is thousands of miles long."],
      ],
      css: '--ink:#57404a;--bg1:#fbe7df;--bg2:#fdf4df;--accent:#b55f4f;--a:#c9705f;--b:#ffe0a0',
    },
  },
  {
    file: 'practice-7.html', template: 'teach.html', id: 'practice-7', seed: 20270305,
    pool: { plain: ["star", "plus", "pentagon", "square", "circle"], directional: ["drop", "arrow", "semi", "ell"] },
    theme: {
      breaks: false, title: "Bug Puzzle Parade", intro: "March through the garden by solving picture puzzles.", ride: "🐞",
      heroes: [["🐝", "Bee"], ["🐛", "Caterpillar"], ["🐌", "Snail"], ["🦋", "Butterfly"]],
      stops: [
        ["🌻", "the sunflowers", "Young sunflowers turn during the day to follow the Sun."],
        ["🐝", "the beehive", "Honeybees dance to tell each other where the flowers are."],
        ["🐜", "Ant Hill", "Ants can carry many times their own weight."],
        ["🕸️", "the spider web", "Spiders have eight legs, so they are not insects."],
        ["🦋", "Butterfly Meadow", "Butterflies taste with their feet."],
      ],
      css: '--ink:#4a3f63;--bg1:#eee6fa;--bg2:#fdf0e2;--accent:#7a61b5;--a:#8c78cc;--b:#ffe48f',
    },
  },
];
