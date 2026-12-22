// Reading passages, written for these pages. Each question: [skill, question, answer, three wrong answers, evidence copied from the passage, reason].
'use strict';
const F = 'fact', I = 'infer', V = 'word', M = 'main', C = 'craft';
module.exports = [
  [
    {
      title: 'The Quiet Drum', kind: 'story', text: [
        'Omar loved his new drum, but his baby sister did not. Every time he played, Lily woke up and cried.',
        '"Maybe you could play later," said Mom, rubbing her tired eyes.',
        'Omar carried the drum to the porch. He tapped it with his sticks. Boom! A window slid open next door, and Mr. Reed frowned down at him.',
        'Omar sat and thought. Then he ran inside and came back with two old socks. He pulled one over the end of each stick and tied them tight. Tum, tum, tum went the drum, as soft as rain.',
        'Mr. Reed leaned out again. This time his foot was tapping. Inside, Lily slept on.',
        '"That is a clever fix," Mom whispered. Omar grinned and played one more quiet song.'],
      qs: [
        [F, 'What did Omar put on his drumsticks?', 'Socks', ['Gloves', 'Tape', 'Paper'], ['came back with two old socks', 'He pulled one over the end of each stick'], 'He pulled an old sock over each stick.'],
        [I, 'How did Mr. Reed feel at the end of the story?', 'He enjoyed the music.', ['He was still angry.', 'He was worried about Lily.', 'He wanted to buy a drum.'], ['This time his foot was tapping.'], 'People tap a foot when they like a song.'],
        [V, 'In this story, what does "clever" mean?', 'Smart', ['Loud', 'Slow', 'Funny'], ['"That is a clever fix," Mom whispered.', 'Inside, Lily slept on.'], 'His idea worked well, so it was a smart fix.'],
        [M, 'What is this story mostly about?', 'A boy who solves a problem', ['A baby who learns to play', 'A neighbor who fixes a window', 'A mother who buys a drum'], ['Every time he played, Lily woke up and cried.', 'Tum, tum, tum went the drum, as soft as rain.'], 'The drum was too loud, and Omar found a way to make it quiet.'],
        [C, 'Why does the author say the drum was "as soft as rain"?', 'To show how quiet it sounded', ['To show that the drum was wet', 'To show that a storm was coming', 'To show that Omar was sad'], ['Tum, tum, tum went the drum, as soft as rain.'], 'Soft rain is quiet. Now the drum is quiet too.'],
      ],
    },
    {
      title: 'Why Leaves Change Color', kind: 'article', text: [
        'In summer, most leaves are green. The green comes from something called chlorophyll. Leaves use it to turn sunlight into food for the tree.',
        'In fall, the days grow shorter and cooler. There is less sunlight, so the tree stops making food. The chlorophyll slowly breaks down, and the green fades away.',
        'Now other colors can be seen. Yellow and orange were in many leaves all summer long. They were hidden by the green! Some trees also make a bright red color in the fall.',
        'At last, the leaves dry up and drop to the ground. The tree rests through the winter. It lives on food it has stored. When warm days return, new green leaves will open, and the tree will start making food again.'],
      qs: [
        [F, 'What do leaves use to make food for the tree?', 'Sunlight', ['Snow', 'Cool air', 'Dry leaves'], ['Leaves use it to turn sunlight into food for the tree.'], 'The article says leaves turn sunlight into food.'],
        [I, 'Why can we see yellow in the fall but not in the summer?', 'The green covers it in the summer.', ['Yellow leaves only grow when it snows.', 'Summer days are too short.', 'The tree eats the yellow.'], ['Yellow and orange were in many leaves all summer long.', 'They were hidden by the green!'], 'The yellow was there all along, hiding under the green.'],
        [V, 'What does "stored" mean in this article?', 'Saved for later', ['Sold in a shop', 'Thrown away', 'Painted green'], ['It lives on food it has stored.'], 'The tree saved food earlier and uses it in the winter.'],
        [M, 'What is the best new title for this article?', 'How Fall Changes Leaves', ['How to Plant a Tree', 'Animals That Eat Leaves', 'The Best Trees to Climb'], ['In summer, most leaves are green.', 'Now other colors can be seen.'], 'Every part tells how leaves change when fall comes.'],
        [C, 'How is this article put together?', 'It goes in order from summer to spring.', ['It tells a joke and then explains it.', 'It lists trees from tall to short.', 'It asks many questions for you to answer.'], ['In summer', 'In fall', 'through the winter', 'When warm days return'], 'Follow the time words: summer, fall, winter, then warm days again.'],
      ],
    },
    {
      title: 'Rain on the Roof', kind: 'poem', text: [
        'Tip tap, tip tap,\nthe rain is at my door.\nIt drums its tiny fingers\nand then it drums some more.',
        'My boots are by the window.\nMy kite is on the bed.\nI planned to race the wind today.\nI read a book instead.',
        'I sailed across an ocean.\nI climbed a mountain, too.\nI met a mouse who baked a cake\nand gave me some to chew.',
        'Tip tap, tip... stop!\nThe sun is shining through.\nPlease wait a minute, sunshine.\nI have one page to do.'],
      qs: [
        [F, 'What did the child plan to do today?', 'Fly a kite', ['Bake a cake', 'Go sailing', 'Buy new boots'], ['My kite is on the bed.', 'I planned to race the wind today.'], 'You race the wind with a kite.'],
        [I, 'Where did the child meet the mouse?', 'In the book', ['At the front door', 'On the roof', 'Under the bed'], ['I read a book instead.', 'I met a mouse who baked a cake'], 'A mouse that bakes is make-believe. It is in the book.'],
        [V, 'What does "drums its tiny fingers" mean here?', 'Taps lightly', ['Waves hello', 'Plays in a band', 'Breaks the door'], ['Tip tap, tip tap,', 'It drums its tiny fingers'], 'Raindrops go tip tap, like fingers tapping.'],
        [M, 'What does the child learn in this poem?', 'A rainy day can be fun.', ['Mice are good cooks.', 'Kites work best in rain.', 'Books should stay on the bed.'], ['Please wait a minute, sunshine.', 'I have one page to do.'], 'The child is having so much fun that the sun has to wait.'],
        [C, 'Which word rhymes with "bed" in this poem?', 'instead', ['window', 'today', 'wind'], ['My kite is on the bed.', 'I read a book instead.'], 'Say them out loud: bed, instead. They end with the same sound.'],
      ],
    },
    {
      title: 'Make a Paper Spinner', kind: 'how-to', text: [
        'You can make a toy that spins like a helicopter. You need a strip of paper, scissors and one paper clip.',
        '1. Cut a strip of paper as long as your hand and about as wide as three fingers.',
        '2. Starting at the top, cut down the middle. Stop when you are halfway down. Now you have two flaps.',
        '3. Fold one flap toward you and the other flap away from you. These are the wings.',
        '4. Slide the paper clip onto the bottom. The clip makes that end heavy, so the spinner falls the right way up.',
        '5. Hold the spinner high and let it go. Air pushes on the wings and makes it twirl.',
        'Try a second spinner with longer wings. Does it fall faster or slower than the first one?'],
      qs: [
        [F, 'What do you do right after you cut the paper down the middle?', 'Fold the flaps', ['Add the paper clip', 'Drop the spinner', 'Cut a new strip'], ['2. Starting at the top, cut down the middle.', '3. Fold one flap toward you'], 'Step 2 is the cut. Step 3 comes next, and it says to fold.'],
        [I, 'What would most likely happen without the paper clip?', 'The spinner might tip over as it falls.', ['The wings would get longer.', 'The paper would tear in half on the way down.', 'The spinner would fly up.'], ['The clip makes that end heavy, so the spinner falls the right way up.'], 'The clip keeps it the right way up. Without it, the spinner can tip.'],
        [V, 'What does "twirl" mean?', 'Spin around', ['Fold in half', 'Fall apart', 'Stand still'], ['You can make a toy that spins like a helicopter.', 'makes it twirl'], 'The toy spins like a helicopter, so twirl means spin.'],
        [M, 'Why did the author write this?', 'To teach you how to make a toy', ['To tell a story about a pilot', 'To sell you some scissors', 'To explain how paper is made from trees'], ['You can make a toy that spins like a helicopter.'], 'The steps tell you how to make the toy.'],
        [C, 'Why are the steps numbered?', 'So you do them in the right order', ['So you can count the paper clips', 'So you know how old you have to be', 'So you can skip the hard ones'], ['1. ', '2. ', '3. ', '4. ', '5. '], 'The numbers show what to do first, next and last.'],
      ],
    },
  ],
  [
    {
      title: 'The Wrong Backpack', kind: 'story', text: [
        'Priya unzipped her backpack and gasped. Her lunch was gone. Her library book was gone. Instead she found a pair of muddy soccer shoes and a drawing of a dragon.',
        '"This is not mine!" she said. It was the same blue bag with the same silver zipper, but it belonged to someone else.',
        'Priya looked at the drawing again. In the corner were two small letters: T.W.',
        'She thought about every name in the class. Then she hurried across the lunchroom to Theo Walsh, who was staring sadly into a blue backpack.',
        '"Did you lose a dragon?" Priya asked.',
        'Theo\'s face lit up. "Did you lose a cheese sandwich?"',
        'They traded bags and laughed. That night, Priya tied a yellow ribbon to her zipper. The next morning, she saw that Theo had tied a green one to his.'],
      qs: [
        [F, 'What clue helped Priya find the owner?', 'Two letters on a drawing', ['A name on a sandwich', 'Mud on the floor', 'A yellow ribbon on a zipper'], ['In the corner were two small letters: T.W.'], 'T.W. are the first letters of Theo Walsh.'],
        [I, 'Why did Priya and Theo tie ribbons to their bags?', 'So they would not mix them up again', ['So the zippers would not break or get stuck', 'So their bags would match', 'So they could win a prize'], ['It was the same blue bag with the same silver zipper', 'Priya tied a yellow ribbon to her zipper', 'Theo had tied a green one to his'], 'The bags looked the same. Now one is yellow and one is green.'],
        [V, 'What does "Theo\'s face lit up" mean?', 'He looked happy.', ['He stood by a lamp.', 'He felt too hot.', 'He began to cry.'], ['who was staring sadly', 'Theo\'s face lit up.'], 'He was sad, and then he heard about his dragon. He became happy.'],
        [M, 'Which sentence best tells what happens in the story?', 'Two children get the wrong bags and trade back.', ['A girl draws a dragon to give to her new friend.', 'A boy forgets to bring his lunch.', 'A class goes to the library.'], ['"This is not mine!" she said.', 'They traded bags and laughed.'], 'The bags were switched, and then they traded back.'],
        [C, 'How does the author make the beginning exciting?', 'By starting with a surprise', ['By telling a joke', 'By describing the weather', 'By listing the class rules'], ['Priya unzipped her backpack and gasped.', 'Her lunch was gone.'], 'Right away, something is wrong. That makes you want to read more.'],
      ],
    },
    {
      title: 'Sea Otters', kind: 'article', text: [
        'Sea otters live in the cold water of the Pacific Ocean. Most sea animals have a layer of fat to keep them warm. Sea otters do not. They have fur instead, and it is the thickest fur of any animal.',
        'An otter must keep its fur very clean. Dirty fur lets cold water in. That is why otters spend hours each day washing and combing it with their paws.',
        'Otters also use tools. An otter dives down and picks up a clam and a rock. Then it floats on its back, sets the rock on its belly, and smashes the clam against it until the shell cracks.',
        'When otters rest, they often wrap themselves in long seaweed called kelp. The kelp grows up from the sea floor, so it holds them like an anchor. The otters can sleep without drifting away.'],
      qs: [
        [F, 'What keeps a sea otter warm?', 'Thick fur', ['A layer of fat', 'Warm water', 'Hot rocks'], ['They have fur instead, and it is the thickest fur of any animal.'], 'Other sea animals have fat. Otters have fur instead.'],
        [I, 'What might happen if an otter stopped cleaning its fur?', 'It would get cold.', ['It would swim faster.', 'It would grow fat.', 'It would lose its rock.'], ['Dirty fur lets cold water in.'], 'Dirty fur lets cold water in, so the otter would get cold.'],
        [V, 'What does "drifting" mean in this article?', 'Floating off', ['Falling asleep', 'Diving down', 'Eating kelp'], ['it holds them like an anchor', 'without drifting away'], 'An anchor keeps a boat in place. Drifting is the opposite: floating off.'],
        [M, 'What is the third paragraph mostly about?', 'How otters open their food', ['How otters clean their fur', 'Where otters sleep', 'Why the ocean is cold'], ['Otters also use tools.', 'smashes the clam against it until the shell cracks'], 'The otter uses a rock to crack a clam open.'],
        [C, 'Why does the author compare kelp to an anchor?', 'To show that it holds the otters in place', ['To show that it is made of metal', 'To show that otters live on ships', 'To show that it sinks down to the ocean floor'], ['so it holds them like an anchor'], 'An anchor stops a boat from moving. Kelp does that for otters.'],
      ],
    },
    {
      title: 'The Lost Mitten', kind: 'poem', text: [
        'I had two mittens, red and warm.\nI wore them in the snow.\nBut one jumped out along the way.\nWhere did my mitten go?',
        'I looked behind the garden gate.\nI looked beneath the swing.\nI followed every boot-shaped hole\nand did not find a thing.',
        'Then by the fence I heard a squeak.\nI bent to take a peep.\nMy mitten had a tiny door.\nA mouse was fast asleep.',
        'I tiptoed home with one cold hand\nand one hand snug and red.\nI only lost a mitten, but\na mouse had found a bed.'],
      qs: [
        [F, 'Where was the mitten?', 'By the fence', ['Under the swing', 'Behind the gate', 'In the house'], ['Then by the fence I heard a squeak.', 'My mitten had a tiny door.'], 'The child heard the squeak by the fence and found it there.'],
        [I, 'Why did the child leave the mitten there?', 'So the mouse could stay warm', ['Because it was torn', 'Because it was too small', 'So a friend could come and find it'], ['A mouse was fast asleep.', 'a mouse had found a bed'], 'The mouse was sleeping in it, so the child let the mouse keep it.'],
        [V, 'What are the "boot-shaped holes"?', 'Footprints in the snow', ['Holes in a mitten', 'A mouse\'s tunnels', 'Gaps in the fence'], ['I wore them in the snow.', 'I followed every boot-shaped hole'], 'Boots leave holes in the snow when you walk.'],
        [M, 'Which word best describes the child?', 'Kind', ['Angry', 'Lazy', 'Proud'], ['I tiptoed home with one cold hand', 'a mouse had found a bed'], 'The child put up with a cold hand to help a mouse. That is kind.'],
        [C, 'In the poem, what is the "tiny door"?', 'The opening of the mitten', ['A gate in the garden', 'A crack in the house', 'A hole in the ground'], ['My mitten had a tiny door.'], 'The mitten is like a little house. Its opening is the door.'],
      ],
    },
    {
      title: 'The First Box of Crayons', kind: 'article', text: [
        'More than one hundred years ago, two cousins owned a company that made paint for barns and chalk for schools. Their names were Edwin Binney and Harold Smith.',
        'Teachers told them about a problem. The crayons in their classrooms broke easily, and good ones cost too much. The cousins\' company already made a strong wax marker for writing on boxes, but its black color was not safe for children.',
        'So the workers mixed wax with safe colors. In 1903, they sold their first box of school crayons. It held eight colors and cost only a nickel.',
        'Alice Binney, Edwin\'s wife, chose the name. She put together a French word for chalk and part of a word that means oily. The name was Crayola. Today the crayons come in more than one hundred colors.'],
      qs: [
        [F, 'How many colors were in the first box?', 'Eight', ['Five', 'Two', 'One hundred'], ['It held eight colors and cost only a nickel.'], 'The first box held eight colors.'],
        [I, 'Why were teachers probably happy about the new crayons?', 'They were strong and did not cost much.', ['They came with free paint.', 'They could write on boxes.', 'They were made in France by a famous artist.'], ['broke easily, and good ones cost too much', 'cost only a nickel'], 'Old crayons broke or cost too much. The new ones fixed both problems.'],
        [V, 'What does "company" mean in this article?', 'A business', ['A visitor', 'A classroom', 'A kind of paint'], ['two cousins owned a company that made paint for barns'], 'They owned it, and it made things to sell. That is a business.'],
        [M, 'What is this article mostly about?', 'How a kind of crayon began', ['How to paint a barn', 'Why teachers use chalk', 'How to speak French'], ['Teachers told them about a problem.', 'In 1903, they sold their first box of school crayons.'], 'It tells how the crayons were first made, sold and named.'],
        [C, 'Which part tells how the crayons got their name?', 'The last paragraph', ['The title', 'The first paragraph', 'The second paragraph'], ['Alice Binney, Edwin\'s wife, chose the name.'], 'The last paragraph says who chose the name and what it means.'],
      ],
    },
  ],
  [
    {
      title: 'Grandpa\'s Garden Map', kind: 'story', text: [
        'Every spring, Grandpa planted the garden by himself. This year his knee was sore, so he handed Mei a folded paper.',
        '"You are the gardener now," he said.',
        'It was a map. Little circles showed the tomatoes. Wavy lines showed the beans. In one corner, Grandpa had drawn a big question mark.',
        '"What goes there?" Mei asked.',
        '"That is up to you," said Grandpa.',
        'Mei dug and planted all morning while Grandpa called out tips from his chair. When she reached the last corner, she opened her hand. She had saved some sunflower seeds from the bird feeder.',
        'By August, the tomatoes were red and the beans were tall. But the sunflowers were taller than Grandpa! He took out the old map, rubbed out the question mark, and drew a big yellow flower.',
        '"Next year," he said, "you draw the map."'],
      qs: [
        [F, 'What did the wavy lines on the map show?', 'Beans', ['Tomatoes', 'Sunflowers', 'Water'], ['Wavy lines showed the beans.'], 'Circles were tomatoes. Wavy lines were beans.'],
        [I, 'Why did Grandpa say, "you draw the map"?', 'He trusted Mei with the garden.', ['He had lost his pencil.', 'He did not like the tall sunflowers.', 'He was moving away.'], ['the sunflowers were taller than Grandpa!', '"Next year," he said, "you draw the map."'], 'Mei did so well that Grandpa wants her to plan the whole garden.'],
        [V, 'What are "tips" in this story?', 'Helpful advice', ['Pointed ends', 'Extra money', 'Garden tools'], ['Grandpa called out tips from his chair'], 'He could not dig, so he told her how to do it. That is advice.'],
        [M, 'What does this story show?', 'Trying a new job can help you grow.', ['Maps are hard to read.', 'Gardens need a fence.', 'Birds eat too many of the garden seeds.'], ['"You are the gardener now," he said.', 'By August, the tomatoes were red and the beans were tall.'], 'Mei had never been the gardener. She tried it and did it well.'],
        [C, 'What does the question mark on the map stand for?', 'A spot where Mei gets to choose', ['A place where the path turns around', 'A plant with a hard name', 'A mistake on the map'], ['"That is up to you," said Grandpa.'], '"Up to you" means Mei decides what to plant there.'],
      ],
    },
    {
      title: 'Lights by the Sea', kind: 'article', text: [
        'Long ago, sailors had no computers to guide them. At night, a ship could crash into rocks that no one could see. Lighthouses were built to warn them.',
        'A lighthouse is a tall tower with a bright light on top. The tower is tall so that sailors can see the light from far away. Many lighthouses flash in their own pattern. A sailor could count the flashes and know which lighthouse it was.',
        'A lighthouse keeper lived nearby. In the early days, the light came from oil lamps. The keeper climbed the stairs to fill the lamps, trim the wicks and clean the glass. In fog, when the light was hard to see, some keepers rang a bell.',
        'Today, most lighthouses run by themselves. Machines turn on the lights. Some old keepers\' houses are now museums where you can climb the stairs yourself.'],
      qs: [
        [F, 'What did some keepers do in the fog?', 'They rang a bell.', ['They waved a flag.', 'They built a fire.', 'They sailed a boat.'], ['In fog, when the light was hard to see, some keepers rang a bell.'], 'Sailors could hear the bell when they could not see the light.'],
        [I, 'Why was it useful for each lighthouse to have its own pattern?', 'Sailors could tell where they were.', ['Keepers could sleep all through the night.', 'The light used less oil.', 'The rocks were easier to move.'], ['A sailor could count the flashes and know which lighthouse it was.'], 'If you know which lighthouse it is, you know where you are.'],
        [V, 'What does "guide" mean in this article?', 'Show the way', ['Slow down', 'Fill with oil', 'Keep awake'], ['sailors had no computers to guide them', 'a ship could crash into rocks'], 'Sailors needed something to show them a safe way.'],
        [M, 'What is the main reason lighthouses were built?', 'To keep ships safe', ['To give keepers a home', 'To light up the beach for swimmers', 'To make a museum'], ['Lighthouses were built to warn them.'], 'The light warned sailors about the rocks.'],
        [C, 'How is the last paragraph different from the others?', 'It tells about lighthouses today.', ['It tells about fish in the sea.', 'It tells a made-up story.', 'It tells how to build a tall stone tower.'], ['Today, most lighthouses run by themselves.'], 'The word "today" shows that it has moved from long ago to now.'],
      ],
    },
    {
      title: 'Squirrel\'s Big Pile', kind: 'fable', text: [
        'Squirrel found a hill covered with acorns. "I will tell everyone," she thought. Then she stopped. "No. I will keep them all."',
        'She worked from sunrise to dark, stuffing acorns into a hollow tree. Chipmunk came by. "May I help? We could share," he said.',
        '"There is nothing here," said Squirrel, standing in front of the hole.',
        'That night a storm blew in. Crack! The hollow tree fell and rolled down the hill, spilling acorns into the river.',
        'In the morning, Squirrel sat by the river with nothing. Chipmunk found her there. He had only a small pile, but he pushed half of it over to her.',
        '"Why would you share with me?" asked Squirrel.',
        '"Because a small meal with a friend is better than a big one alone," said Chipmunk.',
        'The next fall, Squirrel found another hill of acorns. This time, she called everyone.'],
      qs: [
        [F, 'What happened to the acorns in the tree?', 'They fell into the river.', ['Chipmunk ate them.', 'Birds took them.', 'They grew into trees.'], ['The hollow tree fell and rolled down the hill, spilling acorns into the river.'], 'The storm knocked the tree over, and the acorns spilled into the river.'],
        [I, 'Why did Squirrel stand in front of the hole?', 'To hide the acorns', ['To stay out of the rain', 'To rest after working', 'To keep Chipmunk from falling'], ['"There is nothing here," said Squirrel, standing in front of the hole.'], 'She told a lie and blocked the hole so he would not see them.'],
        [V, 'What does "hollow" mean?', 'Empty inside', ['Very tall', 'Covered in leaves', 'Painted brown'], ['stuffing acorns into a hollow tree'], 'You can only stuff things into a tree if it is empty inside.'],
        [M, 'What is the lesson of this story?', 'It is better to share.', ['Work only at night.', 'Never climb a tree.', 'Storms are fun to watch.'], ['"Because a small meal with a friend is better than a big one alone," said Chipmunk.', 'This time, she called everyone.'], 'Squirrel learned to share, and at the end she does.'],
        [C, 'What is the best sign that Squirrel has changed?', 'She called everyone to the acorns.', ['She found another hill.', 'She worked until dark.', 'She sat by the river in the morning.'], ['"No. I will keep them all."', 'This time, she called everyone.'], 'At first she kept them all. At the end she tells everyone.'],
      ],
    },
    {
      title: 'Night Train', kind: 'poem', text: [
        'When all the house is dark and still,\nI hear the night train climb the hill.\nIt hums a low and sleepy tune\nand pulls its boxes past the moon.',
        'What does it carry? I can guess:\na crate of clocks, a queen\'s new dress,\nten thousand oranges, a drum,\nand letters saying, "Please do come."',
        'It does not stop. It does not stay.\nBy sunrise it is far away,\nin towns where I have never been,\nwith streets that I have never seen.',
        'Some night I\'ll ride. But now, instead,\nI wave goodnight to it from bed.'],
      qs: [
        [F, 'Where is the child in this poem?', 'In bed', ['On the train', 'At the station', 'On top of the hill'], ['I wave goodnight to it from bed.'], 'The last line says the child waves from bed.'],
        [I, 'Does the child know what the train is carrying?', 'No, the child is imagining it.', ['Yes, the child packed the boxes.', 'Yes, the driver told the child.', 'No, because the train is empty.'], ['What does it carry? I can guess:'], 'The child says "I can guess." A guess is not something you know.'],
        [V, 'What is a "crate"?', 'A large box', ['A kind of clock', 'A train driver', 'A long song'], ['and pulls its boxes past the moon', 'a crate of clocks'], 'The clocks are packed in it, so a crate is a box.'],
        [M, 'What does the child wish for?', 'To travel on the train one day', ['To make the train be quiet', 'To own ten thousand oranges', 'To move to a bigger house'], ['in towns where I have never been', 'Some night I\'ll ride.'], '"Some night I\'ll ride" tells what the child hopes to do.'],
        [C, 'How does the poem make the train seem?', 'Calm and gentle', ['Loud and scary', 'Old and broken', 'Silly and small'], ['It hums a low and sleepy tune'], 'Words like "hums," "low" and "sleepy" make it feel calm.'],
      ],
    },
  ],
  [
    {
      title: 'The Bridge That Would Not Stand', kind: 'story', text: [
        'Nadia had until Friday to build a bridge out of paper. It had to hold ten toy cars.',
        'Her first bridge was one flat sheet. It sagged under a single car.',
        'Her second bridge was three sheets glued together. It held four cars, and then it folded in the middle.',
        '"Maybe paper is just too weak," she grumbled. She dropped into a chair and stared at an empty box from the new lamp. The cardboard was torn at one edge. Inside, she saw paper bent into tiny waves.',
        'Nadia sat up. She folded a sheet back and forth like a fan and laid it between two flat sheets.',
        'One car. Four cars. Ten cars. She ran out of cars and added her shoe.',
        'On Friday, her teacher asked how she had thought of it. "I got help from a box," said Nadia.'],
      qs: [
        [F, 'How many cars did the second bridge hold before it folded?', 'Four', ['One', 'Three', 'Ten'], ['It held four cars, and then it folded in the middle.'], 'The second bridge had three sheets, and it held four cars.'],
        [I, 'What did the torn box teach Nadia?', 'Folded paper can be strong.', ['Lamps are easy to break.', 'Glue does not work on paper.', 'Boxes make good garages.'], ['Inside, she saw paper bent into tiny waves.', 'She folded a sheet back and forth like a fan'], 'The box was made of wavy paper, so she folded hers the same way.'],
        [V, 'What does "sagged" mean?', 'Bent down', ['Rolled away', 'Caught fire', 'Grew longer'], ['It sagged under a single car.'], 'The car was too heavy, so the paper bent down.'],
        [M, 'Which sentence best fits this story?', 'Keep trying, and look for new ideas.', ['Always finish your work on Monday.', 'Never use paper to build.', 'Let someone else do the hard part for you.'], ['Her first bridge was one flat sheet.', 'Her second bridge was three sheets glued together.', 'Nadia sat up.'], 'Two bridges failed. She kept going and found a better idea.'],
        [C, 'Why does the author say Nadia "added her shoe"?', 'To show how strong the bridge was', ['To show that she was going out', 'To show that her foot hurt', 'To show that the bridge was dirty'], ['She ran out of cars and added her shoe.'], 'The bridge held all ten cars and even a shoe. It was very strong.'],
      ],
    },
    {
      title: 'The Bee Dance', kind: 'article', text: [
        'When a honeybee finds a field of flowers, she cannot tell the other bees with words. She tells them with a dance.',
        'Back in the dark hive, the bee runs in a straight line while she shakes her body from side to side. Then she circles back and does it again. Scientists call this the waggle dance.',
        'Each part of the dance has a meaning. The direction of the line tells the other bees which way to fly. The length of the waggle tells how far to go. A long waggle means the flowers are far away.',
        'The other bees crowd close and feel the dance with their antennae. They also smell the flowers on the dancer\'s body. Soon they zoom out of the hive and fly to flowers they have never seen.'],
      qs: [
        [F, 'What does a long waggle mean?', 'The flowers are far away.', ['The flowers are red.', 'The hive is in danger.', 'The bee is tired.'], ['A long waggle means the flowers are far away.'], 'The longer the waggle, the farther the flowers.'],
        [I, 'Why do the other bees feel the dance instead of watching it?', 'The hive is dark.', ['The dancer is too fast.', 'Bees have no eyes.', 'The dance is a secret.'], ['Back in the dark hive', 'feel the dance with their antennae'], 'It is hard to see in the dark, so they use touch.'],
        [V, 'What does "zoom" mean in this article?', 'Fly quickly', ['Look closely', 'Buzz softly', 'Hide inside'], ['Soon they zoom out of the hive and fly to flowers'], 'They rush out and fly to the flowers. Zoom means go fast.'],
        [M, 'What is this article mostly about?', 'How bees share where to find flowers', ['How bees make honey', 'How to keep bees in your own back yard', 'Why flowers smell sweet'], ['She tells them with a dance.', 'Each part of the dance has a meaning.'], 'The whole article explains how the dance tells bees where to go.'],
        [C, 'What does the third paragraph do?', 'It explains what the dance means.', ['It tells how bees are born.', 'It lists kinds of flowers.', 'It describes a famous bee scientist.'], ['Each part of the dance has a meaning.'], 'The first sentence of a paragraph often tells what it is about.'],
      ],
    },
    {
      title: 'A Letter from Camp', kind: 'letter', text: [
        'Dear Dad,',
        'Camp is not what I thought. On Monday I wanted to come home. My bunk squeaks, and the lake is freezing. I ate only toast because I did not know anybody at my table.',
        'On Tuesday it poured. We were stuck in the cabin, so I got out the cards you packed. I showed a boy named Luis the trick with the four kings. Then everybody wanted to see it! I did it eleven times.',
        'Now Luis and I are partners for the canoe race. We went around in circles at first. Then we worked out that we have to paddle at the same time. We count out loud: one, two, one, two.',
        'The race is Saturday. Please do not come early to pick me up!',
        'Love,\nBen',
        'P.S. Can you send more cards? Ours got wet.'],
      qs: [
        [F, 'What did Ben and Luis do to make the canoe go straight?', 'They paddled at the same time.', ['They got a bigger canoe.', 'They asked Dad for help.', 'They took turns resting.'], ['Then we worked out that we have to paddle at the same time.'], 'They count out loud so they paddle together.'],
        [I, 'How did Ben\'s feelings about camp change?', 'At first he was unhappy, but now he likes it.', ['At first he was happy, but now he is bored there.', 'He has been unhappy the whole time.', 'He has loved it from the first day.'], ['On Monday I wanted to come home.', 'Please do not come early to pick me up!'], 'First he wanted to go home. Now he does not want to leave early.'],
        [V, 'What does "it poured" mean?', 'It rained hard.', ['Someone spilled milk.', 'The lake froze.', 'They drank juice.'], ['On Tuesday it poured.', 'We were stuck in the cabin'], 'They had to stay inside, so it was raining hard.'],
        [M, 'What helped Ben make friends?', 'His card trick', ['His squeaky bunk', 'The cold lake', 'The toast'], ['I showed a boy named Luis the trick with the four kings.', 'Then everybody wanted to see it!'], 'After the trick, everybody came over, and Luis became his partner.'],
        [C, 'Why does Ben write "one, two, one, two"?', 'To show how they count as they paddle', ['To show how many letters he wrote', 'To show the score of the race', 'To show how many of his cards got wet'], ['We count out loud: one, two, one, two.'], 'It lets Dad hear just what they say in the canoe.'],
      ],
    },
    {
      title: 'My Kite', kind: 'poem', text: [
        'My kite was just a paper square\nthat slept upon the floor,\nuntil I took it by the string\nand led it out the door.',
        'It shook itself. It sniffed the breeze.\nIt gave a little hop.\nIt pulled my arm, then up it leaped\nabove the chimney top!',
        'It tugged and tugged to get away.\nI held on, just as tight.\n"You cannot stay up there," I said.\n"It soon will be the night."',
        'I wound it slowly, hand by hand,\nand down it came to me,\na sleepy square of paper now,\nas quiet as can be.'],
      qs: [
        [F, 'How did the child bring the kite down?', 'By winding the string', ['By calling its name', 'By climbing the chimney', 'By cutting the string'], ['I wound it slowly, hand by hand,', 'and down it came to me,'], 'To wind a string is to roll it up. That pulled the kite down.'],
        [I, 'What made the kite leap up?', 'The wind', ['A bird', 'The chimney', 'A big dog'], ['It sniffed the breeze.', 'then up it leaped'], 'A breeze is a light wind. Wind lifts a kite.'],
        [V, 'What does "tugged" mean?', 'Pulled hard', ['Sang loudly', 'Fell down', 'Ripped apart'], ['It pulled my arm', 'It tugged and tugged to get away.'], 'The kite pulled the child\'s arm to get away. Tug means pull.'],
        [M, 'What is the poem mostly about?', 'Taking a kite out to fly', ['Making a kite from paper', 'Losing a kite in a tree', 'Buying a kite at a shop'], ['and led it out the door', 'above the chimney top!', 'and down it came to me,'], 'The kite goes out, flies up and comes back down.'],
        [C, 'The poet writes about the kite as if it were what?', 'A lively pet', ['A heavy rock', 'A bright star', 'A sailing ship'], ['It sniffed the breeze.', 'It gave a little hop.'], 'It sniffs, hops and pulls on its string, like a puppy on a leash.'],
      ],
    },
  ],
  [
    {
      title: 'The Longest Paper Chain', kind: 'story', text: [
        'Snow had closed the school for three days, and the children on Hill Street were bored.',
        '"Let\'s break a record," said Jamal. "The longest paper chain on the street!"',
        '"There are only four of us," said Ava. "It will take forever."',
        'Jamal thought for a moment. He cut one strip, made one loop, and carried it next door to Mrs. Ortiz. "Would you add one loop and pass it on?" he asked.',
        'Mrs. Ortiz added a loop made from a shopping list. The twins across the street added ten. Mr. Kim used old sheet music. The chain went in one door and out the next, all afternoon.',
        'By dinner, it stretched from the first house to the last. No one had measured it, and no one cared. People stood in their doorways, holding the chain and talking to neighbors they had not seen all winter.',
        '"It didn\'t take forever," said Ava. "It took everybody."'],
      qs: [
        [F, 'What did Mr. Kim use to make his part of the chain?', 'Sheet music', ['A shopping list', 'Newspaper', 'Yellow ribbon'], ['Mr. Kim used old sheet music.'], 'The shopping list was from Mrs. Ortiz. Mr. Kim used sheet music.'],
        [I, 'Why did no one care how long the chain was?', 'They were enjoying being together.', ['They had lost the ruler.', 'They wanted to go to sleep.', 'They knew it was too short to win.'], ['holding the chain and talking to neighbors they had not seen all winter'], 'Everyone was happy to talk and see each other.'],
        [V, 'What does "stretched" mean in this story?', 'Reached', ['Tore', 'Yawned', 'Shrank'], ['it stretched from the first house to the last'], 'The chain went all the way from one end to the other. It reached.'],
        [M, 'What is the message of this story?', 'Big jobs are easier when many people help.', ['Records are hard to break.', 'Snow days are fun only when they are short.', 'Always save your old paper.'], ['"There are only four of us," said Ava.', '"It didn\'t take forever," said Ava. "It took everybody."'], 'Four children could not do it alone. The whole street could.'],
        [C, 'What does Ava mean by "It took everybody"?', 'Everyone was needed to do it.', ['Everyone was taken away.', 'Everyone wanted to keep the chain.', 'Everyone was too tired to help.'], ['"It will take forever."', '"It didn\'t take forever," said Ava. "It took everybody."'], 'She thought it would take too long. It worked because everyone helped.'],
      ],
    },
    {
      title: 'The Snowflake Man', kind: 'biography', text: [
        'Wilson Bentley grew up on a farm in Vermont, where winters are long and snowy. As a boy, he looked at snowflakes through a microscope his mother gave him. He tried to draw them, but they melted before he could finish.',
        'Wilson had an idea. He would take photographs instead. His parents bought him a camera, and he joined it to the microscope. It took a long time to get it right. At last, in 1885, he took the first clear photograph of a single snowflake. He was nineteen.',
        'He worked in a cold shed so the flakes would not melt. He held his breath, because even that could spoil one.',
        'Wilson took more than five thousand pictures. He never found two flakes that were alike. Some neighbors thought it was a strange hobby. Today, scientists still study his beautiful photographs.'],
      qs: [
        [F, 'Why couldn\'t Wilson finish his drawings?', 'The snowflakes melted.', ['His pencil broke.', 'It was too dark.', 'His mother called him.'], ['He tried to draw them, but they melted before he could finish.'], 'Snowflakes melt quickly, so there was no time to draw them.'],
        [I, 'Why did Wilson hold his breath?', 'Warm breath could melt a snowflake.', ['The shed smelled bad.', 'He was afraid of being in the dark.', 'The camera was very loud.'], ['so the flakes would not melt', 'He held his breath, because even that could spoil one.'], 'Breath is warm, and warm air melts snow.'],
        [V, 'What does "spoil" mean in this article?', 'Ruin', ['Clean', 'Smell', 'Freeze'], ['so the flakes would not melt', 'even that could spoil one'], 'A melted flake is ruined, so spoil means ruin.'],
        [M, 'Which word best describes Wilson Bentley?', 'Patient', ['Careless', 'Bossy', 'Sleepy'], ['It took a long time to get it right.', 'Wilson took more than five thousand pictures.'], 'He kept working for years. A patient person does not give up.'],
        [C, 'Which sentence tells what people thought, not a fact you could count or check?', 'It was a strange hobby.', ['He was nineteen.', 'He grew up on a farm in Vermont.', 'He took more than five thousand pictures.'], ['Some neighbors thought it was a strange hobby.'], '"Strange" is an opinion. The others can be checked.'],
      ],
    },
    {
      title: 'The Weaver and the Wind', kind: 'folktale', text: [
        'Long ago, a weaver named Suri made the warmest blankets in the valley. One night, the Wind blew open her door.',
        '"I am the strongest of all," roared the Wind. "Weave me a cloak, or I will blow your house down."',
        'Suri was afraid, but she kept her voice calm. "I will need to measure you," she said. "Please hold still."',
        'The Wind tried to hold still. But when wind is still, it is not wind at all. The trees stopped shaking. The door stopped banging. The night was silent.',
        'Suri waited. After a while, a tiny breeze curled around her feet. "Must I be still for long?" it whispered.',
        '"Only while I weave," said Suri. "It may take all winter."',
        '"Then I do not want a cloak," said the breeze, and it slipped away over the hills.',
        'Suri smiled, shut the door, and went back to her loom.'],
      qs: [
        [F, 'What did the Wind ask Suri to make?', 'A cloak', ['A blanket', 'A door', 'A loom'], ['"Weave me a cloak, or I will blow your house down."'], 'Suri makes blankets, but the Wind asked for a cloak.'],
        [I, 'Why did Suri tell the Wind to hold still?', 'She knew it would lose its power.', ['She could not find her ruler.', 'She wanted to make it a surprise gift.', 'She thought it looked tired.'], ['But when wind is still, it is not wind at all.', 'Suri smiled, shut the door'], 'Wind that is still cannot blow. It was a trick, and it worked.'],
        [V, 'What is a "loom"?', 'A tool for weaving', ['A warm fire', 'A small bed', 'A kind of wind'], ['a weaver named Suri', 'went back to her loom'], 'Suri is a weaver going back to work, so a loom is for weaving.'],
        [M, 'What does this story teach?', 'Being smart can beat being strong.', ['Never open your door.', 'Winter is the best time of year to weave.', 'Strong people always win.'], ['"I am the strongest of all," roared the Wind.', 'it slipped away over the hills'], 'The Wind was stronger, but Suri\'s clever idea won.'],
        [C, 'How do the words "roared" and "whispered" help the story?', 'They show the Wind getting weaker.', ['They show Suri getting angry.', 'They show that it is morning.', 'They show that the house is big and old.'], ['roared the Wind', 'it whispered'], 'First it roars, and later it only whispers. It has lost its strength.'],
      ],
    },
    {
      title: 'Ships of the Desert', kind: 'article', text: [
        'Camels have carried people and goods across deserts for thousands of years. That is why they are sometimes called "ships of the desert."',
        'Many people think a camel\'s hump is full of water. It is not! The hump holds fat. When food is hard to find, the camel\'s body uses the fat for energy. As the fat is used up, the hump gets smaller and may flop over.',
        'A camel can go for many days without a drink. When it does find water, it can drink more than twenty-five gallons in a few minutes.',
        'A camel\'s body is also ready for sand. Two rows of long eyelashes keep sand out of its eyes. It can close its nostrils in a sandstorm. Its wide feet spread out when it walks, so it does not sink.'],
      qs: [
        [F, 'What is in a camel\'s hump?', 'Fat', ['Water', 'Sand', 'Bones'], ['The hump holds fat.'], 'Many people guess water, but the article says it is fat.'],
        [I, 'A camel\'s hump has flopped over. What is most likely true?', 'It has not eaten much lately.', ['It just had a big drink.', 'It is walking on sand.', 'It is still a very young camel.'], ['When food is hard to find, the camel\'s body uses the fat for energy.', 'the hump gets smaller and may flop over'], 'The hump flops when the fat is used up, and that happens without food.'],
        [V, 'What are "goods" in this article?', 'Things to trade or sell', ['Nice people', 'Correct answers', 'Desert storms'], ['carried people and goods across deserts'], 'Camels carry them for people, so goods are things, like cloth or salt.'],
        [M, 'What is the last paragraph mostly about?', 'How a camel\'s body handles sand', ['How much water a camel drinks', 'Where sandstorms begin', 'Why people like to ride on camels'], ['A camel\'s body is also ready for sand.'], 'The first sentence says it, and the eyelashes, nose and feet show it.'],
        [C, 'Why are camels called "ships of the desert"?', 'They carry things across a wide place.', ['They are good swimmers.', 'They are made of wood.', 'They live near the sea and eat fish.'], ['Camels have carried people and goods across deserts', 'That is why'], 'Ships carry things over the sea. Camels carry things over the desert.'],
      ],
    },
  ],
];
