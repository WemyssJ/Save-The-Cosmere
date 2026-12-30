// Every word of the story. Spoilers from here down.
(function (root) {
'use strict';
const Story = {
  // The Shards tell it. After Wind and Truth, Hoid's memory has a hole in it, and every one of them would like to know what was there.
  shards: {
    endow: { name: 'Endowment', col: '#ff8ac2', i: 'M12 21c-5-3-8-7-8-11 3 0 5 1 8 5 3-4 5-5 8-5 0 4-3 8-8 11zM12 15V6M12 6m-2.500 0a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0' },
    harmony: { name: 'Harmony', col: '#7fd8c8', i: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3c5 5-5 13 0 18M8 11h.1M16 13h.1' },
    cult: { name: 'Cultivation', col: '#8fd46a', i: 'M12 21V10M12 13c-5 0-7-3-7-7 5 0 7 3 7 7zM12 10c5 0 7-3 7-7-5 0-7 3-7 7zM7 21h10' },
    ruin: { name: 'Ruin', col: '#e0584a', i: 'M12 3v18M8 8l4-5 4 5M5 13l3 3-3 3M19 13l-3 3 3 3' },
    pres: { name: 'Preservation', col: '#cfe4f4', i: 'M12 4a8 8 0 0 0-8 8c0 5 4 8 8 8M12 4a8 8 0 0 1 8 8M12 9a3 3 0 1 0 0 6M17 18h.1' },
    retr: { name: 'Retribution', col: '#ffb03a', i: 'M12 2l3 7h7l-6 4 3 9-7-6-7 6 3-9-6-4h7zM12 11v3' }
  },
  // a few short lines from the books themselves, each with its source
  quotes: {
    world: [["There's always another secret.", 'Kelsier', 'The Final Empire'], ["Honor is dead. But I'll see what I can do.", 'Kaladin', 'Words of Radiance'], ['My life to yours. My Breath become yours.', 'The Command to give a Breath', 'Warbreaker'], ['I am, unfortunately, the Hero of Ages.', 'Sazed', 'The Hero of Ages'], ['I am the monster who will save this world.', 'Taravangian', 'The Way of Kings']],
    won: ['Journey before destination.', 'The First Ideal', 'The Way of Kings']
  },
  intro: [
    'Retribution did this to you. He\'s a god, he wants every world there is, and he left you for dead. That was careless of him. What do I call you?',
    '{n}. Good. He cut the bond with your spren. He took your Breaths, your Blade, your gear. But you were born Mistborn, and nobody can take that.',
    'Only one sword can kill him. It\'s called Nightblood, and I hid it somewhere very clever. I can\'t remember where. He stole the memory out of my head.',
    'So we search. There are seven worlds. Beat the boss of each one, and a little more of my memory comes back.',
    'Every world has a power of its own. Pick them up as we go, and keep them all. You have your metals to start with. When we find the sword, we go and find him.'
  ],
  // what a Shard says as you come to its world, when it sees the boss, when the boss falls, and when you do.
  // The first line for each world answers a line from the books, which is shown above it.
  voices: [
    { in: [['ruin', 'He was fond of that saying. It pleased me. He looked behind every secret but the last, and I was standing there.', 1], ['pres', 'Hello. This is Luthadel. The mist is mine. I think it\'s mine. I had something important to tell you, and I was so sure I\'d remember it.'], ['ruin', 'A man held power for a moment and moved this world too near its sun. He filled the sky with ash to mend it. You see? I need not hurry. People do my work, and call it saving.']],
      boss: [['ruin', 'An Inquisitor. Pierced in so many places, and each one a door. He believes that his thoughts are his own. They all do.'], ['ruin', 'There is a spike between his shoulders. Take it, and he ends. I tell you because it makes no difference to me which of you does.']], won: ['ruin', 'There. Do you feel how quiet it is? That is not cruelty. That is only how things finish.'],
      dead: [['ruin', 'You ended. Do not think of it as punishment. A mountain does the same, more slowly.'], ['ruin', 'He will build it again, and you will stand up again. Build, then. Nothing can fall that was not first raised.'], ['pres', 'I tried to hold on to you. That\'s what I do. That\'s all I do. I\'m not very good at it any more.']] },
    { in: [['cult', 'A bridgeman spoke those words, and leapt. Honor was dead. I had loved him, and I had watched him die, and here was a boy keeping his promises.', 1], ['cult', 'The Shattered Plains. Two peoples bled here for years, and called it vengeance. Watch the east, child. When the storm comes, be behind stone.'], ['cult', 'The spren are watching you. They care little for what you can do. Help someone who can\'t repay you, and see what draws near.']],
      boss: [['cult', 'A chasmfiend. You are standing where she came to pupate, so she is within her rights. Let her charge you. Be elsewhere. The wall is patient, and she is not.'], ['cult', 'She has grown since you last met. So have you. That is what the last time was for.']], won: ['cult', 'The cremlings will live on her for a year, and rockbuds will root in the shell. Do not grieve for her. She is not wasted.'],
      dead: [['cult', 'You fell. Good soil is made of nothing else. What will you grow from it?'], ['cult', 'I once cut a man\'s memories away, so that he could grow around the wound. This is gentler than that.'], ['cult', 'You wished to be finished already. Nothing that I tend is ever finished. Again, child.']] },
    { in: [['endow', 'Those words give a Breath away. Give. It cannot be taken. I was most particular about that, and I\'ll thank you not to look for exceptions.', 1], ['endow', 'T\'Telir. They pray to my Returned here, which is their affair. I offer the dead a glimpse of what is coming, and let them choose to go back for it. Few ask what became of the offer.'], ['endow', 'Someone will offer you his Breath. Say yes, say thank you, and don\'t waste it. That\'s a soul he\'s handing you.']],
      boss: [['endow', 'One of my Returned made that for a war, and then he was ashamed of it, as he should have been. For three hundred years they took it for a statue. People do not look at things.'], ['endow', 'When it misses, its fists catch in the floor. Strike it then, and then stop. I should not have to say so, but I have seen you fight.']], won: ['endow', 'It did as it was told, right to the end. Let it rest.'],
      dead: [['endow', 'That was brave. I notice such things. I don\'t generally remark on them.'], ['endow', 'You gave everything that you had. I can find no fault in that. I did look.'], ['endow', 'Had you died on my world, I would have considered you. Do not be flattered. I consider everyone.']] },
    { in: [['harmony', 'I wrote that on the day I remade this world. I meant it as an apology, I think. I have had three centuries since to find a better one.', 1], ['harmony', 'I hold two powers. One would act, and the other would keep all things as they are, and so my hands are very often still. I must ask others to be my hands. I am sorry for that. Truly.'], ['harmony', 'The Set has dug beneath the city, and there are people down there with metal in them. I cannot see clearly past it. I would ask you to look.']],
      boss: [['harmony', 'That was once a person. I might speak to one who bore enough metal, and ask them to rest. I believe that whoever made this knew as much, and took care that I could not.'], ['harmony', 'It leaps at the place where you are standing. It would be wise not to stand there, I think. It is slow when it lands.']], won: ['harmony', 'Thank you. It was in a great deal of pain, and I could not reach it. I am glad that somebody could.'],
      dead: [['harmony', 'I saw that blow. I weighed whether I might turn it, and I was still weighing it when it fell. Forgive me.'], ['harmony', 'I knew a young woman who fell a great many times. She was very cross about each of them. She is the reason that there is a sky here at all.'], ['harmony', 'I once lost my faith in three hundred religions, one after another. I do not think that failing is the end of a search. I found it to be the middle.']] },
    { in: [['retr', 'I said that when I was a man. I meant it. I still do. Go home, please.', 1], ['retr', 'You have come all this way for one minute of an old liar\'s life. I took it so that others might live. I know how that sounds. I have been saying it for years.'], ['retr', 'I bear you no ill will. I had an entire city weighed against the rest, once, and I wept, and I did it. You are one person. Please do not make me count you.']],
      boss: [['retr', 'I left that here for visitors. It becomes whoever it meets. I have found that people will forgive an enemy anything but a resemblance.'], ['retr', 'It remembers how you moved. On one of my clever days, I\'d have expected you to think of that. On one of my better days, I\'d have warned you.']], won: ['retr', 'That was unlikely. Go and look, then. You will not thank yourself for it.'],
      dead: [['retr', 'It had to be done. I say that each time. I have made a point of never letting it get easier.'], ['retr', 'You could stop. I would see to it that you were safe. I kept my word to one city, whatever they say of me.'], ['retr', 'You lasted longer than I had planned for. I once wrote down the whole of the future in a day, and I never could account for people like you.']] },
    { in: [['pres', 'The Ire. They\'re Elantrians. They\'re terribly old. They built all this so they could wait for me to die. I am dying. I did mention that? I meant to.'], ['pres', 'They\'ve made an orb, so that one of them can take up what I leave. I\'d rather it was somebody who minded. Would you mind? I think you might.'], ['pres', 'Their power shouldn\'t reach this far from home. So they ran a line, all the way there. I had a plan too. I can\'t remember what it was, but I do remember being pleased with it.']],
      boss: [['pres', 'That\'s the eldest. She was very kind about me dying. She\'d already picked a date.'], ['pres', 'Look at the sign before you jump. Some are safe in the middle. Some aren\'t. I forget which. No, look first, that was it.']], won: ['pres', 'She\'ll make another plan. She\'ll wait. I used to know all about waiting. It was most of what I was.'],
      dead: [['pres', 'Oh. Oh dear. I\'d hoped you\'d do better than I did.'], ['pres', 'They\'ll have written that down. I wish I had. What was it?'], ['pres', 'You\'re still here. That\'s good. Staying is good. It\'s the only thing I was ever for.']] },
    { in: [['cult', 'Here the land is sea, and the sea is land. Each bead beneath you is how a thing sees itself. A cup. A door. They are very sure of what they are. You might envy them.'], ['cult', 'The sailors are honorspren, and they will be polite about you. What follows the ship is not polite. It has tasted something that you feel.'], ['cult', 'You know painspren as small orange hands, reaching up through the ground. Those were only the fingertips. This is the rest.']],
      boss: [['cult', 'One of the Fused. She has died and been given back so often that there is little left of her but the war. She has not grown in seven thousand years. I can think of nothing sadder.'], ['cult', 'She drops too hard at the end of a long dive. She always has. That is what comes of never having to change.']], won: ['cult', 'She will be back, and somebody will be hollowed out to hold her. Remember that somebody. Few do.'],
      dead: [['cult', 'The beads have closed over you. Do not struggle. Tell them what you are, and let them lift you.'], ['cult', 'Your anger called more of them. I would not have you feel nothing. I would have you choose who hears it.'], ['cult', 'Nothing is wasted, child. Not even that.']] },
    { in: [['ruin', 'I did not make this place. I should like to have done. They have three rules here: do not run, do not kindle a flame, and do not shed blood. You are going to break all three.'], ['ruin', 'Everything ends. Here, some of them were not told. They drift, and they are harmless, until you run, or burn something, or bleed someone. Watch their eyes.'], ['ruin', 'Fire draws them, and so do running feet, and so does blood. It need not be you who breaks the rule. They will go for whoever does.']],
      boss: [['ruin', 'The oldest of them. It has eaten the names of the others, and it wears what was left. Silver still burns it. There is a little in the ground.'], ['ruin', 'Lead it across the silver. That is how it was done the last time, by somebody braver than you, and she is part of it now.']], won: ['ruin', 'So even that can end. You have no idea how cheerful that makes me.'],
      dead: [['ruin', 'And now you will drift. Do try not to run.'], ['ruin', 'You broke a rule. Everybody does. It is the most dependable thing about you.'], ['ruin', 'Hush. It is only withering. It goes on for a very short time.']] },
    { in: [['hoid', 'Ah. Lumar. The green is not water. It is spores, twelve moons\' worth, and they are perfectly safe so long as nobody spills a drink. Or bleeds. Or sneezes.'], ['hoid', 'I spent some time here with a curse on me and no taste at all. The sea is dry, the rain is what kills you, and the people are lovely.'], ['hoid', 'Verdant makes vines. Crimson makes spikes. Zephyr makes a great deal of air, very quickly. The colours are pretty right up until they aren\'t.']],
      boss: [['hoid', 'A spore eater. The crimson lives in her, and she gives it water, and it gives her that. It is a bargain. They always look like bargains.'], ['hoid', 'She has been drinking all day. It isn\'t for her. Mind the green ones, if you can get her to stand on them.']], won: ['hoid', 'There. She was a person once, and frightened of dying. I find that I can\'t think of a joke.'],
      dead: [['hoid', 'You were made mostly of water. I should have mentioned that this was a drawback.'], ['hoid', 'The sea has you. It\'s soft, I\'m told, and then it isn\'t.'], ['hoid', 'Not to worry. I know somebody here who came back from worse, and she only had a frying pan.']] }
  ],
  // the memory he gets back from each, and what he says when he has it
  errand: [
    { name: 'A beggar\'s bowl', from: 'Scadrial', say: '"I sold a man some news on this street," he says. "Scars on his arms. Smiled at everything. We met again after he was dead, and it went much worse."' },
    { name: 'A Trailman\'s flute', from: 'Roshar', say: '"I gave this to a bridgeman, on a very dark night," he says. "I told him a story, and he told me what it meant. Then he lost the flute." He does not sound as cross about it as he would like to.' },
    { name: 'A handful of coloured dust', from: 'Nalthis', say: '"I told a young queen a story with this," he says. "She wanted to know about the God Kings. People ask a storyteller things that they would never ask a priest."' },
    { name: 'A coin of two metals', from: 'Elendel', say: '"I gave this to a lawman outside a party," he says. "I was dressed as a beggar at the time. You can hand anybody anything, dressed as a beggar. They\'re too busy not looking."' },
    { name: 'A wrong note', from: 'Shadesmar', say: '' },
    { name: 'An empty case', from: 'the Ire', say: '"There was an orb in this," he says. "I went a very long way to steal it, and somebody had been there before me. I was furious. Then I heard who it was, and I was more furious."' },
    { name: 'A ship\'s bill', from: 'the Sea of Beads', say: '"I never paid for that crossing," he says. "The captain was very polite about it. It\'s the polite ones who keep the paperwork."' },
    { name: 'A pinch of silver dust', from: 'Threnody', say: '"I stayed a night at a waystop here," he says. "The woman who kept it counted the silver twice, and me three times. I have never been so well looked after by somebody who so badly wanted me to leave."' },
    { name: 'A cup with a butterfly on it', from: 'Lumar', say: '"I was cursed here," he says. "I wore sandals over my socks. I told the same joke for weeks. There was a girl who was kind to me anyway, and I have never known what to do about that."' }
  ],
  // People in the city who want a word between runs. need = runs finished. gift = Breaths.
  talks: [
    { who: 'Hoid', need: 1, gift: 15, text: '"You did not die," says Hoid. "You were told badly. There is a great difference, and it is mostly up to me." He considers your face. "That was meant as a comfort. I see that I have been told badly as well."' },
    { who: 'Khriss', need: 2, gift: 20, text: 'She does not take off the dark glasses to shake hands. "I am preparing a paper on the means by which Investiture retains memory," she says. "He will be the third chapter. I\'d be obliged if you didn\'t tell him." She has brought spare pens.' },
    { who: 'Design', need: 3, gift: 25, text: 'A pattern unfolds on the table, and is delighted to see you. "Hi! I\'m Design," says Design. "I\'m his spren. He says that I mustn\'t tell people he\'s scared, so I\'m not going to tell you that. It\'s only a tiny hole! You could fit it in a conversation. Do you have a skeleton? Can I ask you about it?"' },
    { who: 'Nazh', need: 5, gift: 25, text: 'He looks you up and down, and writes something on the edge of a map. "She sends me for these," he says. "Kholinar. Urithiru. Once, the middle of a battle, because she wanted to know the scale. I lost a very good jacket. If you should pass anywhere that isn\'t on this, draw it. Neatly, if you can manage that."' },
    { who: 'Hoid', need: 7, gift: 30, text: 'He is whistling. He stops, and goes back, and tries the same note again. "I used to know when that was right," he says. "I held enough Breath for perfect pitch. One morning, I did not. That is how a man learns that he has been robbed. He hums."' },
    { who: 'Ulaam', need: 9, gift: 30, text: '"I examined him myself, dear one," says Ulaam. He is grey and smiling, and has excellent manners, and is wearing somebody\'s face. "A perfectly sound body. The toes are uninspired. I offered him better. You, now, have a remarkable spleen. Are you using it?"' },
    { who: 'Khriss', need: 11, gift: 35, text: '"A god can\'t simply reach into you and take what it likes," she says. "But it can touch what you\'ve put outside yourself. He put his memories in his Breath. It was clever. It was also a door."' },
    { who: 'Design', need: 13, gift: 40, text: '"I was THERE," says Design. "The old palace, on the Shattered Plains. He was being smug, it was great. We went down a passage, and then we went down it again, and I didn\'t notice! I notice everything! I counted the bricks!" The pattern goes round more slowly for a moment. "I counted them twice," she says.' },
    { who: 'Hoid', need: 16, gift: 40, text: '"I went there to gloat," he says. "You should know that about me. I had helped to write a contract that bound a god, and I wanted to see his face." He looks at the coin in his hand, and it is only a coin. "I had the right contract," he says. "I had the wrong god."' },
    { who: 'Nazh', need: 19, gift: 45, text: '"Where I come from, the rules are simple," he says. "If there is something in the dark, you don\'t run. You don\'t shed blood. You don\'t light a fire. You go slowly, and hope that it isn\'t interested." He looks at Hoid, across the room. "He has never once done any of that."' },
    { who: 'Khriss', need: 22, gift: 50, text: 'She takes her glasses off to clean them. "I could tell him what was said, near enough," she says. "Anybody could work it out. That isn\'t what he wants. He wants to know what he looked like when he understood."' },
    { who: 'Hoid', need: 26, gift: 60, text: '"I\'ve been the cleverest person in the room for ten thousand years," he says. "I recommend it. The conversation is poor, but you do get your own way." Nobody laughs. He had left a space for it. "He beat me in about a minute," he says.' }
  ],
  notes: [
    ['In a very neat hand', 'Patient claims to be older than the kingdoms. Teeth are eleven days old. Both statements appear to be correct.'],
    ['A page of Khriss\'s notes', 'Put it in Breath and it stays there. Destroy the Breath, and there is no gap to notice. There is only somebody who is quite sure that nothing happened.'],
    ['A list, in his handwriting', 'Things I still have: the flute. The girl at the fair, and her drawings. The King who laughed at the right parts. Yolen, unfortunately. Things I do not have: a note.'],
    ['Scratched on slate', 'He told us a story with no ending and asked what it meant. We carried a bridge all day, and none of us could leave it alone.'],
    ['From a guard\'s report, Luthadel', 'Informant is blind, or says so. Informant is not from any house. Informant named the exact number of my buttons.'],
    ['A letter, not sent', 'Old friend. You will say that I should have stayed out of it. You always say so. I notice that you have to come a very long way to say it.'],
    ['A musician\'s complaint', 'The Queen\'s Wit says that the flutes are flat, the harp is flat, and the bell in the yard is flat. I have checked them all against the fork. It is not the flutes.'],
    ['Written on the back of a map', 'The King\'s old palace, Shattered Plains. He turns down a side passage, very pleased with himself. N.B. He is whistling.'],
    ['The same map, further down', 'The same passage. He turns down it, very pleased with himself. N.B. He has already done this. N.B. He is whistling flat.'],
    ['From the contract', 'A contest of champions, on the tenth day. A god must keep its word. It says nothing about which god.'],
    ['Design\'s homework', 'I counted his lies today! Forty-one, which is prime. Then he said that he was fine, and now it\'s forty-two, and I\'m cross with him.'],
    ['In his handwriting', 'Rayse hated me for ten thousand years. I knew exactly how he would come at me. I had an answer for every word that man could say.'],
    ['The same page, lower down', 'It was not Rayse. Rayse was dead. I stood in that passage with an answer for every word, and somebody else was talking.'],
    ['The missing Breath', 'It is not a word, or a face. It is only how it felt: a man who has never been surprised, being surprised.']
  ],
  ideals: ['', 'Second', 'Third', 'Fourth', 'Fifth'],
  finale: ['retr', 'There. The old King\'s palace, on the Shattered Plains. He came to gloat at an enemy and found me wearing the power instead. He worked out who I was in a heartbeat. Then he told me where the sword was. He does so love being clever. So I took the minute, and I\'d take it again. He\'s standing beside you now. What will you give him?'],
  // need(run, save) says whether an ending is on offer. hint shows in the journal until it is found.
  endings: [
    { id: 'snuff', t: 'Give him the memory', name: 'As agreed', hint: 'Do what you were asked.', need: () => true, text: 'He folds it up small and puts it in an inside pocket. "I\'ll look at it later," he says. You both know that he will not. In the morning he is at your table in the ill-fitting coat, and he thinks that there may be another piece missing. There may. He is very old.' },
    { id: 'sit', t: 'Ask him what he is afraid of', name: 'A good question', hint: 'Find a few scraps first.', need: (r, s) => s.notes >= 5, text: '"That I was funny," he says. You wait. "That a god stood there and took it out of my head, and I made a joke, and he let me finish it." He sits down on the floor of the passage, against the wall. You sit down too. The other Hoid goes on not quite turning round.' },
    { id: 'duck', t: 'Send a paper bird down the passage', name: 'Something new', hint: 'Bring something from Nalthis that can fly.', need: r => !!r.items.duck, text: 'It wobbles past the frozen man, turns at the end, and comes back. It was not there when this happened. It could not have been. Hoid watches it for a long time. "I had forgotten that you can do that," he says. "Put something in that wasn\'t there before. I used to do it for a living."' },
    { id: 'pay', t: 'Name your price', name: 'What it costs', hint: 'He respects anyone with 80 spheres.', need: r => r.coins >= 80, text: 'He pays without haggling, and that is how you know what it is worth to him. "Everybody thinks that I collect power," he says. "Breath, metal, a word or two of Aonic. I pick up whatever I\'m going to need, wherever I\'m going to need it. I\'ve never known why I\'m going to be somewhere until I get there. Today it was to overpay you."' },
    { id: 'feared', t: 'Keep it', name: 'The other sort of worldhopper', hint: 'Arrive carrying two curses.', need: r => r.curses.length >= 2 || Object.keys(r.items).filter(k => k[0] === 'x').length >= 2, text: 'He does not try to stop you. He cannot. "There are people who will pay for that," he says. "They have a mark, three diamonds. They\'ll be polite at first." You get as far as the pool. It is only a minute, out of a very long life. You had not expected it to be so heavy.' },
    { id: 'name', t: 'Tell him what happened', name: 'The part he left out', hint: 'Find every scrap. Then you will know this story better than he does.', need: (r, s) => s.notes >= 14, text: 'So you tell it, because he cannot. He walked in to laugh at an old enemy, and the enemy was dead, and a cleverer man was wearing the power. He saw it. He was the first person anywhere to see it. He was more frightened than he had been in ten thousand years, and the god saw that, and took the minute away, and came in again from the beginning. "You weren\'t a fool," you say. "You got it right the first time. That is why he had to cheat." Hoid does not answer. He puts out a hand, and closes the eyes of the man in the passage, and the spheres go dun one at a time. Afterwards, in the city, he starts to whistle. The note is wrong. He listens to it all the way to the end, and whistles the next one anyway.' }
  ],
  // what people say about your last run. {f} is what killed you, {b} the boss, {w} the world, {g} the weapon, {n} your name
  memory: {
    close: ['{b} was one breath from falling. So were you. You went first. I have always admired manners.', 'One more blow would have done it. I oughtn\'t to tell you that. I\'m telling you that.'],
    boss: ['Let us speak of {b}. Or let us not. I have prepared remarks for both.', 'You have met {b}. I thought that it made more of an impression on you than you did on it.'],
    same: ['{f}, again. Once is an accident. Twice is a friendship.', 'Twice now, {f}. In my trade, we call that a theme.'],
    early: ['You were gone so briefly that I had not finished missing you. I had not, in truth, begun.', 'A short story. I\'m fond of the form, though one seldom sees it done with a body.'],
    far: ['{w}. You reached {w}. I had stopped taking notes by then, out of pessimism.', 'You went a very long way last time, {n}. I have been telling people that it was me.'],
    foe: ['Last time it was {f}. I only mention it so that you may be properly introduced.', 'I spoke to {f} on your behalf. I was eloquent. It wasn\'t sorry.'],
    sameN: ['Twice now, {f}. People will say that you\'re fond of them.', 'You may walk away from {f}, you know. No? No. That\'s why I chose you.'],
    foeN: ['Last time it was {f}. They have been insufferable about it.', 'I had a word with {f}. They laughed. I\'m used to that, though as a rule I have said something first.'],
    won: ['You won, last time. I have told everyone. I have told some of them twice, because they didn\'t weep.', 'What does one do after a triumph? The same again, but worse. It\'s called a career.'],
    wpn: ['The {g}. I traded one of those for a goat once. I have never regretted the goat.', 'So it\'s to be the {g}. I\'ll stand a little further back than I had planned.'],
    away: ['There you are. I had begun telling stories to the lamp. It listens superbly, but it never asks what happened next.', 'You were gone for some time, {n}. I have put your deaths in alphabetical order.'],
    stole: ['Sevrin has your {s}. I thought that you should hear it from somebody who finds it funny.'],
    trader: ['You\'re the one who died out there last time. Pay first, would you?', 'I sold your boots, after last time. I didn\'t think you\'d want them. Anyway! What can I get you?', 'You look better. You looked awful, last time. You looked dead.'],
    bossagain: ['Oh, it\'s you. I\'ve still got some of you on my sleeve.', 'Back already? You were still warm.'],
    bossbeat: ['You. You\'re the one who did it last time.', 'I remember you. I remember which side you go for.'],
    bossclose: ['You nearly had me. Nearly is a nice word, isn\'t it?', 'That one hurt. I\'ve been thinking about it.']
  },
  // somebody left in a room after the fighting. They have one Breath each, and whatever their family has saved up in them
  people: {
    luthadel: ['They were behind the crates the whole time. "Is it gone? Is it really? I\'ve a cousin from T\'Telir, she left me hers. Not much use to me down here."', 'An old man with ash in his beard. "Never thought I\'d see somebody hit back," he says.'],
    plains: ['A scout with a broken leg. "Took it as pay, off a merchant who couldn\'t find the spheres. Never did learn what it\'s for."', 'She has climbed up out of the chasm with her bare hands. She\'d like to sit down now.'],
    ttelir: ['"They were going to make me give it to a god," she says. "On Tuesday." She looks at you for a while. "You look like you\'d use it better."', 'A dyer, blue to the elbows. "I\'ve got my mother\'s, and her mother\'s. I was saving them. I don\'t know what for."'],
    elendel: ['A clerk under a desk. "It was in a will," he says. "Everybody else got furniture."', '"I read about this," she says. "In the broadsheets! It said it was all made up."'],
    shadesmar: ['He has been here so long that his coat has gone the colour of the ground. "I\'d swap all of it for one hot meal that isn\'t beads."', 'A traveller who has lost her guide, her map and one shoe.'],
    ire: ['A servant, not one of them. "They keep a few of us to do the stairs," he says.', 'She has been polishing the same door for eleven years. "You broke it," she says. "Thank you."'],
    sea: ['A sailor, wet through, though none of it was water. "You get paid in all sorts out here."', 'The cook. Everybody else got off. "Nobody told the cook," he says.'],
    forest: ['A courier with one boot. "You never run," he whispers. "I walked. Eleven miles, with all of them beside me. I walked."', 'A woman holding a bag of silver dust, with nothing left in it. She has not put it down.'],
    spore: ['A cabin boy, green to the elbows. "I was only washing the cups," he says.', 'A woman holding her breath. She has been holding it for some time. She lets it go, and looks around, and laughs.']
  },
  peopleDone: { ask: ['"My life to yours," they say. "My Breath become yours." Everything about them goes slightly grey, and they smile anyway.', 'They have to say it twice, because the first time they\'re crying.'], pay: ['They count the spheres, and then they say the words quickly, before they can change their mind.', '"That\'s a year\'s rent," they say. They say the words as if they weigh nothing.'], scare: ['They say the words. You have to be told them, so they are told very quietly, and they don\'t look at you again.', 'It works. It isn\'t supposed to be that easy.'], leave: ['"You\'re not going to ask?" They think about that. Then they press something into your hand.', 'They go off down the passage. At the corner they turn round and wave.'] },
  // Sevrin, who did this job before you. Tired, funny about it, not wrong
  rival: {
    first: 'So you\'re the new one. Has he done the joke about the shoes yet?',
    again: ['Back again. He never tells you when to stop, does he?', 'I\'ve been practising. Not much else to do in here.', 'You\'ve got my old room, you know. The window sticks.'],
    beat: ['You got lucky last time. I\'ve looked into it, and it was definitely luck.', 'I\'ve worked out how you did that. Do it again, go on.', 'My ribs say hello. All of them.'],
    won: ['Still using what I left you? I kept the good bit.', 'You again! I thought I\'d made my point.', 'I\'ve grown quite attached to it. You can\'t have it back.'],
    old: ['I\'m not even angry any more. I just like the exercise.', 'He asked after me, didn\'t he? Don\'t tell me. Did he?'],
    falls: ['Fine. Fine! Take it.', 'That was better. I hate that it was better.', 'Tell him I said hello. No. Don\'t.', 'Same time next run, then.'],
    kills: ['Sorry. He should have warned you about me.', 'I\'ll look after this for you.'],
    hoid: ['Ah. You have met Sevrin. I have been meaning to tell you about that. I have been meaning to for some time.', 'They used to laugh at that one. The shoes. I still tell it, you know. One does.']
  },
  // Hoid's notebook, a page at a time
  book: [
    ['On the Masked Mistborn', 'She asked me what I was hiding. I said that I had been about to ask the mask the same thing. It was the most honest conversation that either of us had that year, and she ended it by throwing me off a roof. I bear her no ill will. It was a good roof.'],
    ['On Shardbearers', 'Give a man Plate and he believes that he has grown. I have met one or two who truly were that tall. One could tell, because they had no particular opinion about it.'],
    ['On the General', 'No one ever told him that the war had ended. I did it myself, one evening. I told him that he had won, and he did not stir. So I told him that he had lost, and he stood up straighter. I have thought about that rather more than I\'d like.'],
    ['On Big Tarrow', 'An honest man, in a trade that doesn\'t reward it. He\'ll break your legs for a debt, and he\'ll ask after your mother while he does so, and what is really unforgivable is that he will listen to the answer.'],
    ['On going a long way', 'People ask me what is out there. I tell them wonders. The truth is that it\'s mostly more people, each of them quite certain that they live in the middle. I have never had the heart to say so. I have never had the heart to say that they\'re right, either.'],
    ['On your rival', 'There was another, before you. I built them the same rooms, and I told them the same jokes. They were very good. They stopped laughing. I pride myself on noticing things, and I did not notice until they had stopped coming back.']
  ],
  by: { mAss: 'Killed by the Masked Mistborn.', mPlate: 'Cut down by a Shardbearer.', mLife: 'Killed by the Lifeless General.', mKol: 'Flattened by Big Tarrow. He said sorry.', mSelf: 'Killed by what you used to be.', mGate: 'Killed by the Captain of the Gate. You\'re on the list.', mPack: 'Killed by the Pack Mother.', nb: 'You held on to the sword for too long.', retr: 'Killed by Retribution.', haze: 'Killed by a Hazekiller.', storm: 'Killed by red lightning.', rifle: 'Shot by a marksman you never saw.', kblood: 'Killed by a koloss-blooded man.', ireg: 'Killed by an Ire guard.', irep: 'Killed by an Ire spear.', irew: 'Killed at the gate of the Ire.', irex: 'Killed by a crossbow bolt.', pain: 'Killed by a painspren.', anger: 'Killed by an angerspren.', fear: 'Killed by a fearspren.', fused: 'Killed by one of the Fused.', voids: 'Killed by a Voidspren.', tide: 'The beads closed over you.', guard: 'Killed by a Shieldbearer.', mend: 'Killed by the Set\'s surgeon.', blade9: 'Killed by a swinging blade.', bolt9: 'Shot by a trap.', spikes: 'The floor had teeth.', rocks: 'The ceiling came down.', chasm: 'You fell for a long time.', crab: 'Killed by a young chasmfiend.', lancer: 'Killed by a Singer\'s lance.', thug: 'Killed by an outlaw.', gun: 'Shot by an outlaw.', blob: 'Killed by a mistwraith.', swarm: 'Killed by Awakened cloth.', spit: 'Killed by an obligator.', dart: 'Killed by a sword on Awakened ropes.', cube: 'Killed by the Lifeless.', bomb: 'Killed by a flamespren.', tank: 'Killed by a koloss.', static: 'Killed by a Steel Inquisitor.', dial: 'Killed by a chasmfiend.', mother: 'Killed by one of Kalad\'s Phantoms.', fuse: 'Killed by the Set\'s chimera.', null: 'Killed by a Midnight Shadow.', ring: 'Killed by a D\'Denir.', ghost: 'Killed by a shade.', mini: 'Killed by the Lifeless.', mimic: 'Killed by a mistwraith in a chest.', zone: 'Killed by the storm.', sniper: 'Killed by a Coinshot.', shade: 'Withered by the Oldest Shade.', outl: 'Killed by an outlaw.', bowm: 'Killed for the bounty.', fire: 'Killed by a fire-raiser.', brut: 'Killed by an outlaw.', mHunt: 'Collected by Harrow.', eater: 'Killed by a spore eater.', crimson: 'You were standing on the spores when the water came.', pira: 'Killed by a pirate.', cann: 'Shot by a ship\'s gunner.', spro: 'Killed by a sprouter.', midn: 'Killed by Midnight Essence.', lurch: 'Killed by a Lurcher. He brought you to him.', sarch: 'Shot by a singer archer.', straw: 'Killed by a straw figure.', puls: 'Killed by a Pulser. It felt slow.', deye: 'Killed by a Deadeye.', aond: 'You walked into an Aon.', magn: 'Crushed by a Magnified One.', snar: 'Killed by a snare-setter.', zeph: 'Killed by a zephyr thrower.', mDuel: 'Killed by Lord Harrath. He has not lost yet.', mPair: 'Killed by the last of her warpair.', mGod: 'Killed by a priest with nobody to pray to.', mLate: 'Killed by the man who is never late.', mSand: 'Killed by the Lost Sand Master.', mDakh: 'Killed by the monk in the cells.', mDeep: 'Killed by the Deepest One.', mWith: 'Killed by the man a Shade touched.', mIron: 'Flattened by the Sorceress\'s Watchman.', mate: 'Killed by a first mate.', mCap: 'Killed by a captain who never turns back.', warden: 'Killed inside a coppercloud.', worm: 'Killed by a cremling.' },
  knife: ['More.', 'Another.', 'Not finished.', 'Closer.', 'That one.'], knifeSulk: 'Empty.',
  // Oaths: strong while kept, and stronger each time you beat a boss without breaking them. Break one and it takes a heart.
  vows: [
    { id: 'stand', say: 'I will not run from this.', rule: 'Breaks if you dash in a fight', gives: l => `+${45 + 25 * l}% damage`, f: (S, l) => S.dmg *= 1.45 + .25 * l },
    { id: 'clean', say: 'I will not falter.', rule: 'Breaks if you are hurt', gives: l => `+${40 + 20 * l}% fire rate, +10% speed`, f: (S, l) => { S.rate *= 1.4 + .2 * l; S.move *= 1.1; } },
    { id: 'poor', say: 'I will keep only what I need.', rule: 'Breaks if you hold over 30 spheres', gives: l => `+${1 + l} shots`, f: (S, l) => S.count += 1 + l },
    { id: 'brave', say: 'I will take the harder road.', rule: 'Breaks if you leave a floor with its mini boss alive', gives: l => `+${12 + 8 * l}% chance of critical hits, +${1 + l} pierce`, f: (S, l) => { S.crit += .12 + .08 * l; S.pierce += 1 + l; } },
    { id: 'scar', say: 'I will carry what I have done.', rule: 'Breaks if you heal', gives: l => `+${60 + 30 * l}% damage`, f: (S, l) => S.dmg *= 1.6 + .3 * l },
    { id: 'guard', say: 'I will bring them home.', rule: 'Breaks at 1 heart', gives: l => `${1 + l} follower${l ? 's' : ''} and an axehound`, f: (S, l) => { S.drones += 1 + l; S.dogs += 1; } }
  ]
};
// The people who keep the shops in the City
// what he says while you find out that you cannot hurt him
Story.pro = ['There you are. I\'d allowed for this.', 'Oh, that one stung. How novel.', 'They told me I could never leave Roshar. Look at me. Do I look bound to you?', 'I\'m done with these games.', 'You were very nearly a problem. I\'ll leave you nothing to be one with.', 'Leave the body where it falls. It\'s finished.', 'Oh dear. Is that who I think it is?', 'Still breathing. Then he hasn\'t won yet.'];
// The sword. It is thrilled to be here
Story.sword = { here: ['There it is. This is what happens when people draw it and don\'t know when to stop. The sheath is on the floor, {n}. Put that on first, please.', 'Bad news. Retribution knows that trick. It\'s the sword he used to take up the power, back when he became Odium. Long story. Believe me.', 'Bad news. {f} knows that trick. It\'s the sword that emptied the throne in the first place. Long story. Believe me.'],
  draw: ['Oh, are we doing it? We\'re doing it! Are they evil? They look evil.', 'Hello! I was having a nap. Who are we destroying?', 'Are they evil? I\'m supposed to destroy evil. I\'m very good at it. I\'m still not sure what it is, but you can just point.', 'I like you. You use me. Vasher keeps me in the sheath, and he says it\'s for my own good, and I don\'t think that he likes evil things being destroyed as much as I do.'],
  dry: ['I\'m still a bit hungry. You don\'t need all of those hearts, do you?', 'You\'ve run out. That\'s all right! I\'ll just have some of you.', 'You\'ve gone a funny colour. Is that evil? Should I check?'],
  away: ['Aw. We were being so good.', 'All right. I\'ll be in here. In the dark. It\'s fine.', 'Did we get them all? I think we got them all.'] };
// the end
// as a boss walks in: one line each
[[['ruin', 'An Inquisitor. Every spike in him is a door.'], ['ruin', 'There is a spike between his shoulders. Take it, and he ends.']],
  [['cult', 'A chasmfiend. Let her charge you, and be elsewhere.'], ['cult', 'She has grown since you last met. So have you.']],
  [['endow', 'It was made for a war. When it misses, its fists catch in the floor.'], ['endow', 'For three hundred years they took it for a statue.']],
  [['harmony', 'That was once a person. I am sorry.'], ['harmony', 'It leaps at the place where you are standing. It is slow when it lands.']],
  [['retr', 'I left that here for visitors. It becomes whoever it meets.'], ['retr', 'It remembers how you moved.']],
  [['pres', 'That\'s the eldest. She\'d already picked a date for me.'], ['pres', 'Look at the sign before you jump.']],
  [['cult', 'One of the Fused. She drops too hard at the end of a dive.'], ['cult', 'She has died and come back, and learned nothing by it.']],
  [['ruin', 'The oldest of the shades. Silver still burns it.'], ['ruin', 'Lead it across the silver.']],
  [['hoid', 'A spore eater. The crimson lives in her.'], ['hoid', 'She\'s been drinking all day. It isn\'t for her.']]
].forEach((b, i) => { Story.voices[i].boss = b; });
Story.last = { in: ['You came back. With a sword. That was at one in nine hundred.', 'I know what you\'re carrying. I carried it once. It didn\'t enjoy me.'], minute: 'You want your minute? Have it. Sixty seconds. Nobody has ever lasted twenty.', half: 'That\'s not possible. I counted.', open: 'Now, {n}! NOW! Draw it!', won: ['Ah.', 'I didn\'t allow for you.'],
  loose: 'He\'s gone. But the power isn\'t. It hangs over the edge of the cliff like weather, and it has just noticed you. "Well," says Hoid, very quietly. "This is the part that I warned you about."',
  ends: [
    { id: 'let', t: 'Let it go', name: 'Nobody\'s god', text: 'You open your hand. It\'s the hardest thing you have ever done, and it takes about a second. The power goes up like a flock of birds, in two colours, and keeps going. Somewhere on Roshar the storms stop, and people come out of their houses to see why. "You turned it down," says Hoid. "Do you know how many people have turned it down?" He counts on his fingers. He only needs the one hand. "Come. The drinks are mine," he says. "I will need to borrow the money."' },
    { id: 'take', t: 'Take it up', name: 'The next one', text: 'It fits. That\'s the frightening part. You can see every world at once, and all the people on them, small and bright and busy. You could fix it. You could fix all of it. "Oh, {n}," says Hoid. He takes off his hat. You try to tell him that it\'s still you, and every storm on Roshar says it with you. He nods. He\'s being very kind. He has already started working out where to hide the sword.' },
    { id: 'hoid', t: 'Offer it to Hoid', name: 'The oldest joke', text: '"Me?" He laughs. Then he sees that you mean it, and he stops. For a moment he looks every one of his years. "Somebody offered me this once before," he says. "I said no then as well. I\'ve spent ten thousand years wondering if I was right." He folds your fingers shut, gently, and the power gets bored and wanders off. "I was right," he says. "Ha! I was RIGHT." He\'s still saying it when you get back to the city.' }
  ] };
Story.keepers = {
  plant: ['The smith', 'You bring the Breaths, I\'ll put a proper edge on that thing. What\'ve you been doing with it, digging?', 'Bit of light in every blade. That\'s the secret. Don\'t tell the lad across the road.'],
  clinic: ['The ardent', 'Sit. Stop bleeding on that, it\'s new. You needn\'t believe in anything, I\'ll patch you up just the same.', 'Fewer holes than last time! I\'m choosing to call that a blessing.'],
  radio: ['The clockmaker', 'Set by the highstorms, this one. Wrong twice in forty years, and both times I blame the storm.', 'Everyone tells you to be quicker. I\'m the only one with it in stock.'],
  rink: ['The groom', 'You don\'t pick a Ryshadium, friend. It has a look at you, and then you find out.', 'She won\'t carry you in there. She\'s not daft. But you run alongside her a week, see how fast you get.'],
  arcade: ['The dealer', 'Breakneck! Nobody\'s broken anything yet. Night\'s young, though.', 'Didn\'t fancy what they offered you in there? For a price, I can make them offer again.'],
  lab: ['The apothecary', 'Tin, pewter, steel, weighed honest. If anyone tells you I scrape it off pipes, that was one time.', 'Fuller my shelves are, better the things you\'ll turn up out there. Don\'t ask me how. I just stack them.'],
  bank: ['The banker', 'Every Breath counted, every sphere. We\'re Thaylen. We\'d sooner lose a leg.', 'Leave a little with me and it grows. That\'s banking! That, and nicer chairs than you\'ve got.'],
  diner: ['The innkeeper', 'Sit where you like. The one muttering in the corner\'s Hoid. He pays in the end. Usually in somebody else\'s money.', 'Half this room\'s running from something. Buy one of them a drink, and they\'ll run at it for you.'],
  dish: ['The lighter', 'I do the lamps at dusk. You wouldn\'t believe what people drop in the dark. I\'ve got a whole box of teeth.', 'More light, less falling over. I don\'t know why it took you all so long.'],
  cell: ['The stormwarden', 'We hang the gems out before a highstorm, and drag them in after. Lost two apprentices that way. They\'re fine, they just moved.', 'More gems, more light. You could fill a palace with it. You could fill that horrible sword.'],
  hotel: ['The mourner', 'She died once, and came back because there was one thing left to do. She did it, too. Stubborn as anything.', 'I bring her flowers. They say it helps the dead. It doesn\'t half help me.']
};
// what the quiet rooms say when you stop in them. One list for each thing you can find
Story.quiet = [
  ['The head is on the floor, face down. Nobody has turned it over.', 'There was a name on the base. Hands have rubbed it smooth.', 'It is kneeling. You cannot tell what to.', 'The back is worn away. The side towards the storm always goes first.'],
  ['Somebody has hung things from the branches. One of them is a very small shoe.', 'It has no leaves. When you touch it, the bark is warm.', 'It has grown up through the floor, one long finger at a time.', 'It leans west. Everything old on Roshar leans west.'],
  ['The dates are all the same.', 'Fresh flowers. Somebody still comes.', 'There is one with no name. Somebody has left a bridgeman\'s vest on it, folded.', 'He has got the number of graves right. He would like you to know that he counted.'],
  ['The wheel is still turning, slowly.', 'It was carrying blankets, and food for a week.', 'The harness was cut, not broken.', 'The driver ran. You can see the footprints. You can see where they stop.'],
  ['A sphere, still lit. The chair is warm.', 'He remembers this room very well. He has not said why.', 'There is a second chair, pulled close, as if for a story.', 'The book on the table is blank after the first page. He must never have read the rest.']
];
// Hoid, talking. Each list is used up before it repeats. big = said even when he has been asked to be quiet
Story.hoid = {
  w0: ['Luthadel. I was an informant here, dressed as a beggar. One dresses for the role, and the role smelled.', 'A city where ash falls from the sky, and the people apologise for being underneath it. You may find that it needs you.', 'If you meet an Inquisitor, be civil. He has a spike through each eye. He has already had a worse day than you can offer him.'],
  w1: ['The Shattered Plains. I told a bridgeman a story here, and he had the gall to understand it.', 'Everything on Roshar has grown a shell. Consider what that tells you about the weather, and then about the company.', 'I was Wit to a king, not far from here. I insulted people so that he need not. I never felt that I was working.'],
  w2: ['T\'Telir, where they have a god for everything except restraint.', 'Nobody in this city wears grey. It isn\'t forbidden. It\'s only what is left of you afterwards.', 'I told a queen a story here, with two handfuls of dust. She asked better questions than her priests did. It ought to have worried the priests.'],
  w3: ['Elendel. They have trains here, so that people may be disappointed in more places, and sooner.', 'I drove a carriage in this city. No one looks at the driver. If you would know a great man, sit where he can\'t be bothered to see you.', 'Electric light. They have abolished the dark, and now they complain about what they can see.'],
  w4: ['Here, a thing is whatever it believes itself to be. I\'d advise against introspection.', 'This is where the hole in my memory begins. I feel perfectly well about it. You\'ll understand why that alarms me.', 'When you find it, tell me the truth. I\'ll very likely laugh. Tell me anyway.'],
  w5: ['The Ire. They\'re very old and very wise, and they have been agreeing with one another for centuries. It\'s a terrible thing to do to a mind.', 'They\'ll tell you that they are scholars. A thief with a library is still a thief. I should know. I have a library.', 'They mean to steal a god\'s power, and they have drawn a great many diagrams. I had intended to steal it without diagrams.'],
  w6: ['A sea of glass beads, and each one the soul of something. Don\'t fall in. It\'s rude to arrive in somebody\'s soul feet first.', 'Fear draws them, here. So be brave. If you can\'t be brave, be stupid. From a distance, no one has ever told the two apart.', 'The crew are made of light and honour, and they water the drink. I found that reassuring.'],
  w7: ['Three rules, and they are simple. Don\'t run. Don\'t kindle flame. Don\'t shed blood. I give it a minute.', 'The dead here are no trouble until somebody is rude. It needn\'t be you who is rude. I offer that as strategy.', 'Green eyes, and you may walk past. Red eyes, and you may not. It\'s refreshing, really. Most people don\'t warn you.'],
  w8: ['Rule one of the spore sea: stay dry. Rule two: if you\'re about to bleed, do it somewhere else.', 'Watch the rain. It comes in lines, like gossip, and everything it touches gets up.', 'Aethers don\'t care for steel, and they\'re fond of iron. I offer that without comment.'],
  boss: ['What\'s the difference between a hero and a monster? One of them lives to tell the story. Do try to be that one.', 'It\'s larger than you, stronger than you and angrier than you. I believe that you may have it at conversation.', 'Watch it. Anything with a temper has a rhythm, and anything with a rhythm can be interrupted. I have built a career on that.', 'I\'d help, if I could so much as bruise it. Instead I\'ll bear witness, which is what one calls hiding if one takes notes.', 'That\'s a fascinating creature. Not a pleasant one, admittedly, but fascinating. You go first.', 'I have been insulted by that one\'s mother. It runs in the family. So should you.'],
  won: ['I had composed something for your funeral. It was exquisite. I want you to know what you have cost me.', 'Well fought. I\'ll tell this one for years, and you\'ll grow taller each time.', 'And so it falls, as all great things do, on top of whatever was nicest.', 'They\'ll say that you were fearless. Let them. You and I saw your knees.', 'That memory is clear again. There was music that evening. I had forgotten that there was music. Thank you.', 'You were superb. I want you to remember that I said so, because I plan to deny it.'],
  low: ['You have one heart left. Most people manage an entire life with one, though I grant you that fewer things were biting them.', 'You appear to be losing. I say \'appear\' because I\'m a kind man, and because I say many things that aren\'t true.', 'This is the moment when the audience leans forward. I\'d be grateful if you didn\'t reward them.', 'Courage is a fine thing. So is standing behind that pillar.', 'No joke, this time. You\'re still here. That counts for more than you think.', 'Don\'t die here. It\'s a poor place for it. No one would hear the last line.', 'Breathe. You have been in worse than this, and you came out of it. I know, because I was the one describing it.'],
  power: ['You\'re now dangerous. It\'s a little like being handsome. The trick is to look as though no one has told you.', 'Somewhere, a scholar has spent forty years proving that you can\'t do that.', 'Use it well. Or use it badly, and I\'ll tell the story. They\'re both good stories, but only one of them is told to children as a warning.', 'I have one of those. I\'d tell you how I came by it, but the man who owned it may be listening.', 'Excellent. Now you may make the same mistakes as before, but over a wider area.'],
  bond: ['A spren has chosen you. They look into the heart, you know. I\'m sure that it was only a glance.', 'You\'ll never be alone again. People say that as a comfort. It\'s really more of a notice.', 'The words are only words. Say them and mean them, and see how quickly everything else has to move over.'],
  bane: ['A curse. You may know them by the way that nobody has stolen them.', 'I made that bargain once. The gift was exactly what was promised. So was the price. That\'s what I couldn\'t forgive.', 'You picked it up. I had prepared a warning, too. It was in three parts, with a gesture.', 'Everything worth having costs something. So do most things that are not. This is the difficulty with shopping.'],
  fuse: ['Ah. Now that is art. By which I mean that it wasn\'t necessary, and somebody will be upset.', 'Two things, each perfectly sensible alone. I have known marriages like that.', 'I didn\'t know that they did that. Tell no one that I said so. I have a reputation for not saying so.', 'Lock two good ideas in a room. In the morning you\'ll have a third, or you\'ll need another room.'],
  shop: ['An honest merchant. I met one once. He was so astonished by it that he charged extra.', 'He will name a price. Look wounded. He has seen you fight, so he knows that you can.', 'See how he has brightened. He has the look of a man whose horse has just come in, and I believe that you\'re the horse.', 'Half of that was stolen from me. I don\'t mind. I had stolen it first, and it\'s good to see it travel.'],
  ambush: ['It\'s a trap. I should like it known that I admire the workmanship.', 'You\'re surrounded. Look on it kindly. You may attack in any direction at all, and be right.', 'I had thought that the room was quiet. One forgets that quiet is also a thing that people do.', 'They were waiting for you. When was the last time that anybody waited for you?'],
  secret: ['A secret is a lonely thing. It spends its whole life hoping to meet somebody like you.', 'A wall is only a door without ambition. This one has been improving itself.', 'Why does a man hide a room? He\'s ashamed of it, or he is proud of it. It\'s the proud ones that you have to watch.', 'I built this place out of my own head, and I didn\'t know that was there. I find that I don\'t care for that.'],
  storm: ['A highstorm. It has been coming since before you were born, and it has never once asked who was in the way. Walk, please. Quickly.', 'Poets call the storm cleansing. Poets write indoors.', 'If you\'re bonded, it will fill you with light. If you\'re not, it will fill you with gravel. Do you recall which you are?', 'Come out of the weather. Yes, it\'s dramatic. I love drama. I love it through a window.'],
  puz: ['Blue lines. Every bit of metal has one, and every one leads to you.', 'Push it away or pull it close. That is all of Allomancy, and most of friendship.', 'It slides until something stops it. I had a cousin like that.'],
  hazard: ['The floor here has opinions. Let it finish before you step on it.', 'See the pattern. Wait. Now go. I have just taught you dancing, war and most of music.', 'Somebody designed this. Somebody sat at a desk with a hot drink, and thought tenderly about your feet.'],
  chain: ['It\'s chained. People chain what they fear and what they love, and they never think to label which. The key is on your map.', 'The key is marked on your map. I\'d have made you work for it, but I have seen you work.'],
  lock: ['Locked. There will be a key. In a story there always is, or nobody would have mentioned the door.', 'I could open it. And what would you have learned? That I\'m wonderful. You knew that.'],
  elite: ['That one has a name. It\'s a cruel thing to give a monster. They\'ll try to live up to it.', 'You may know a leader by how the others stand behind him. It\'s called loyalty. It\'s also called cover.', 'Importance is like perfume. The people who truly have it seldom need to fill the room.'],
  mimic: ['That wasn\'t a chest. I did wonder why it was so pleased to see you.', 'Let us learn from this. If a gift is breathing, allow it to introduce itself.'],
  hurt: ['You stopped that with your face. I\'d call it brave, but I don\'t think that your face was consulted.', 'Where the ground turns red, something is about to land. I mention it because you have been treating it as a carpet.', 'Dash late. Any fool can leave early. The art is in very nearly staying.', 'By all means, carry on. I\'m fascinated to learn how much worse this can become.', 'I felt that. I did not, of course. But I performed it beautifully.', 'You\'re very confident, for somebody who has so thoroughly misunderstood the situation.', 'One dodges with the whole body. You left most of yours behind.'],
  idle: ['Take your time. I have carried this memory for a good many years. It can hold still for you.', 'I\'m told that silence is golden. It must be. I have never been able to afford any.', 'What\'s a story for? I ask it in every city. The best answer I ever had was from a child. She said, \'So that it happened.\'', 'Everyone asks how it ends. No one has ever asked me how it middles. This is the private sorrow of my profession.', 'I once waited eleven years for a man to ask me the right question. He asked for directions.', 'People ask whether I always have something to say. Good heavens, no. Occasionally I sleep.', 'There was once a traveler who stood in a doorway for so long that somebody painted him. It was a poor likeness. The door was superb.', 'I collect silences. That one was a little short, but I admired the finish.'],
  streak: ['Stop it. I have several remarks prepared about how badly you were doing, and they won\'t keep.', 'I have insulted kings who deserved it less than you deserve this. Well done. There. It\'s out, and we need not speak of it again.', 'Superb. I\'d applaud, but people might think that I had expected it.', 'I don\'t think that I\'m clever. I know it. Thinking implies doubt. You, on the other hand, are beginning to give me some.', 'I taught you that. I did not, but I intend to say so, and I\'m the one telling it.'],
  gift: ['For you. One vial, lightly stolen. Drink it before you need it. Afterwards is generally too late.', 'Take this. There is no catch. I\'d say so if there were, so I do hope that you\'re comfortable with doubt.', 'A little metal. The man who had it wasn\'t using it. He wasn\'t using anything.'],
  saved: ['You stopped for them. They\'re only a memory of mine, and you stopped. Do you know how few people will do that for the real ones?', 'They lived. It didn\'t go that way, the first time. I find that I should like to keep yours.'],
  dead: ['You died. I have tried it. It\'s overpraised.', 'Stand up. The story isn\'t finished, and I won\'t have told it to nobody.', 'You fell. People make a great deal of that. It\'s the only part of climbing that everyone can do.', 'That was very nearly magnificent. It was also very nearly something else, and the something else won.', 'And what did we learn? That it was red, and that we were standing on it. Good. Again.', 'It\'s dark just now. I have sat in a good many darks. Not one of them was the end, whatever it said at the time.', 'I have a joke for this. I\'m not going to use it. Get your breath back. I\'ll wait.', 'Again? Good. The first telling is only how one finds out what the story is about.'],
  start: ['I have built you a memory. The light is right, and the teeth are sharp. I was always good at detail.', 'A minute of my life is somewhere in here. I\'d look for it myself, but I\'m not certain that I\'d tell me.', 'After you. I\'d go first, but I\'m unable to hurt anyone, and nobody in there shares the difficulty.', 'I could tell you to be careful. But no one has ever asked me for the story of somebody careful.', 'Every tale begins with a person leaving a perfectly good chair.', 'Are you ready? No one ever is. I only ask for the look on your faces.']
};

// ---- and a few he really did say, in the books, shown now and then when you die
Story.wit = [["Accept the pain, but don't accept that you deserved it.", 'Oathbringer'], ['Nonsense. Balderdash. Figgldygrak.', 'The Way of Kings']];
// Saving someone draws a spren. It asks why, and your answer decides who it is
Story.saved = ['They get up slowly. They look at you, and at what is on the floor, and they run.', 'It takes them a while to let go of your sleeve. Then they are gone, back the way you came.', 'They thank you. They do not ask your name. You realise you had not expected them to.'];
Story.fallen = 'It comes apart, and the thing behind it is only a person. They are breathing. You carry them clear of it.';
Story.watch = 'Something small and bright has been watching. It comes no closer. It wants to know why you did that.';
Story.words = ['Life before death.', 'Strength before weakness.', 'Journey before destination.'];
Story.why = {
  wind: 'Someone had to be standing there.', sky: 'It was wrong, and nobody else was going to stop it.', dust: 'I was angry.', edge: 'Nobody else would have remembered them.', truth: 'I saw it. I could not go on as if I had not.',
  light: 'I do not know. I am still shaking.', else: 'They might become something.', will: 'They were trapped.', stone: 'I said that I would be here.', bond: 'We are all that is left.'
};
Story.came = {
  wind: 'A ribbon of light turns once around your hand, and becomes somebody very small. She folds her arms, and looks pleased.', sky: 'A long tear opens in the air. There are stars in it. It says that you have been observed, and that your reason is acceptable.', dust: 'It crackles up through a gap in the stone. It says that anger is a tool, and asks whether you know which end to hold.', edge: 'A vine grows along the wall and becomes a face made of crystal and leaves. It says that it had been hoping for a gardener, and that it supposes you will have to do.',
  truth: 'The light on the wall moves, though the lamp has not. It says that most people look away.', light: 'The pattern on the wall comes loose and hums. "Mmmm," it says. "That was true. I like that one. Do you also have lies?"', else: 'A figure in oil and ink steps off your shadow, very upright, one hand behind his back. "You are thinking," he says. "It is good that this is."', will: 'A streak of light bounces off two walls and stops in front of your nose. It says that it could tell. It says that you should go somewhere, now, anywhere, and it hates doors.',
  stone: 'A crack in the stone glows like molten rock, and what you took for rubble stands up. It says that it will be here too, then.', bond: 'The air goes heavy. Far off, something the size of the sky turns part of its attention to you.'
};
// How each world gives you its magic
Story.gift = {
  luthadel: { title: 'Vials, and a bracelet', text: 'Vials of metal, set out on a table. A skaa woman steps back from them. "Take what you need, my lord."' },
  ttelir: { title: 'A man with too much colour', text: '"It was left to me, and I don\'t want it," he says. "You have to say yes. It can\'t be taken, only given."' },
  elendel: { title: 'Three metalminds', text: '"You go without, and the metal keeps it," says the Terriswoman. "Later, you draw it out."' },
  shadesmar: { title: 'What you might have been', text: 'The beads take the shape of a power you might have had. Pick it up, and it\'s yours.' },
  ire: { title: 'The orb', text: 'It makes a Connection where there was none. Nobody is watching it.' },
  sea: { title: 'A handful of beads', text: 'You reach over the rail, and the beads climb your arm. They would like to be told what to do.' },
  forest: { title: 'A pouch of silver dust', text: 'Poured in a circle, it is the only wall that the dead respect.' },
  spore: { title: 'A sprouter\'s box', text: 'Six little drawers, lined with silver, and a colour asleep in each.' }
};
// ---- people you may know. One for each world, met now and then in a room you have cleared
Story.guests = {
  ttelir: { name: 'Two gods, doing nothing', say: [
    ['There is a pavilion here that was not on the map, and silk cushions, and a great many grapes.', '"Oh good, a petitioner," says Lightsong, without opening his eyes. "Do be hopeless. If you\'re hopeless I can say no and go back to being useless. I\'m extremely gifted at it."', '"He has been practising all day," says Blushweaver. "Do sit down, dear. It\'s so rare that anybody interesting gets past the priests."'],
    ['"I dreamed about you," says Lightsong. "There was a city burning, and you were in it. Scoot wrote it down. He writes everything down. I had a dream about a lemon once, and it affected the price of grain."', '"It means that you ate too late, dear," says Blushweaver.', '"I\'m a god. My indigestion is prophecy. It\'s one of the few benefits."'],
    ['"Settle something for us," says Blushweaver. "Is it wrong to raise an army, if one is very charming about it?"', '"Don\'t answer," says Lightsong. "I didn\'t, and look at me. I\'ve got an army."']],
    pick: [['luck', 'Ask Lightsong for his advice', 'He says that it will be terrible. Your next upgrade is far better'], ['bet', 'Let Blushweaver talk you into something', 'Clear the next fight without being hit for a rare piece of gear'], ['wine', 'Accept a cup of wine', 'Heal 2 hearts']] },
  luthadel: { name: 'A Keeper, taking notes', say: [
    ['A tall Terrisman in good robes is sitting very straight on a broken wall. There are rings on all his fingers, and he is writing.', '"Forgive me," says Sazed. "I am recording this place, before it is forgotten. I could not help but notice that you do not seem to have a religion. I know of several hundred. One of them might suit you, I think."'],
    ['"You fight as though there will be nothing afterwards," says Sazed. "There are a great many opinions on that, and I have memorised most of them. I would not presume to tell you which is true."', 'He turns a page. "May I offer you one?"']],
    pick: [['map', 'Hear about Trell, who watched the stars', 'Its people drew maps of everything. The whole floor is shown'], ['larsta', 'Hear about Larsta, who thought beauty was holy', 'Your light burns brighter: +15% damage for this floor'], ['keep', 'Ask what he believes', 'He thinks about it for a long time. Heal 1 heart']] },
  plains: { name: 'Bridge Four\'s fire', say: [
    ['There is a pot over a low fire, and it smells far better than it should.', '"Ha! Is airsick lowlander," says Rock. "And too thin. Sit. You will eat. This thing, it is stew. The best things in it, you will not like to hear about."', '"He puts the shells in, gancho," says the Lopen. "Sure, on purpose! The Lopen has a cousin who eats only the shells. Very strong teeth. Very lonely man."']],
    pick: [['stew', 'Eat the stew', 'Heal fully. It is mostly shells'], ['lopen', 'Let the Lopen teach you something', '"Sure, it\'s all in the arm. I grew mine, you know." +12% attack speed for this floor'], ['salute', 'Salute them', 'They salute back. +1 reroll']] },
  elendel: { name: 'A man in a hat', say: [
    ['"Ain\'t stealin\', mate," says Wayne. "It\'s tradin\'. I got a thing, you got a thing, and one of us just ain\'t been told yet. I\'m bein\' real polite about it, too."', 'He has already got one hand in your pocket. He looks a bit disappointed in you for noticing.']],
    pick: [['swap', 'Trade him an upgrade', 'One of yours becomes a rare one. He picks'], ['hatk', 'Ask what he\'d take for the bendalloy', 'Pay 12 spheres for a bendalloy vial'], ['punch', 'Check your pockets', 'You find 25 spheres that weren\'t yours. He finds that very funny']] },
  ire: { name: 'A scholar with dark glasses', say: [
    ['"I should be careful of that spot," says Khriss. "The Connection to Sel is quite unstable there. Although," she says, and picks up a pencil, "I don\'t have any figures for it."', 'A man with a great many knives and a very neat moustache is guarding the door for her. He looks at your clothes, and says nothing, and it is somehow quite loud.']],
    pick: [['note', 'Let her measure you', 'Lose 1 heart. She writes down how. Two upgrades are waiting for you'], ['nazh', 'Give her companion a map', 'He nods. That is as warm as he gets. 25 spheres'], ['stepd', 'Step there', 'Anything could happen']] },
  sea: { name: 'The woman with the sword', say: [
    ['She is sitting on a coil of rope, with a silver Blade across her knees that she has not put away.', '"I\'m hunting a man," says Azure. "Unshaven, dressed like a beggar, about as polite as one kicked awake. He stole something of mine. There\'s a black sword as well, and that one talks. Colors, don\'t draw it. Whatever it says to you."']],
    pick: [['spar', 'Ask her to teach you', '+10% critical chance for this floor'], ['tell', 'Tell her that you\'re looking for it too', 'She gives you half of what she has: 150 Breaths'], ['crew', 'Offer to help on deck', '20 spheres, and 1 heart']] },
  forest: { name: 'The man who draws the maps', say: [
    ['Nazh is sitting on a root with a drawing board on his knee. He has put a circle of silver dust round himself, and round his ink.', '"I was born here," he says. "I left. I would like you to notice the order of those two things. She wants the paths drawn, so I am drawing the paths. Do walk away slowly when you go."']],
    pick: [['mapn', 'Ask to see the map', 'The whole floor shows'], ['silvn', 'Ask how you stop them', '+10% critical chance for this floor'], ['sitn', 'Sit inside the circle a while', 'Heal 2 hearts']] },
  spore: { name: 'The ship\'s surgeon', say: [
    ['Ulaam is sitting on a barrel in the middle of the sea with his bag on his knees. He is very neat, and very grey, and he is delighted to see you.', '"What marvellous feet," he says. "Are you using both of them? No, no, I only ask. Professional interest. Do sit down. You are leaking, and out here that is terribly rude."']],
    pick: [['ulheal', 'Let him have a look at you', 'Heal 2 hearts'], ['ulspor', 'Ask him what the spores really are', '+10% critical chance for this floor'], ['ulsell', 'Sell him a toenail', '22 spheres']] }
};
Story.guestsDone = { ulheal: 'It takes four minutes, and it doesn\'t hurt at all, and he hums. When you look down, one of your scars is on the other arm. "Tidier," says Ulaam.', ulspor: '"Hungry," says Ulaam. "Thirsty, to be exact. Give them water and they will be anything you like, for a moment. I know a great many people like that."', ulsell: 'He holds it up to the light. "Exquisite," he says. You leave quite quickly.', mapn: 'He turns the board round without a word. It is very good. Something has bitten one corner off it.', silvn: '"You don\'t stop them," says Nazh. "You stop. That is the whole trick. If you can\'t, then silver, and quickly."', sitn: 'Nobody speaks. Several of them drift up to the edge of the silver and look in. After a while they go away. "There," says Nazh. "Lovely spot."', luck: 'He frowns, and tells you something quite short. It is exactly what you needed. "That was an accident," he says. "Tell nobody. I\'ve a reputation."', bet: '"Marvellous," she says. "I do love it when somebody else is brave." Next fight, don\'t get hit.', wine: 'It is far too good for either of you. "It was for Scoot," says Lightsong. "He\'ll forgive me. It\'s his whole job."', map: '"They believed that the night was full of eyes, and that all of them were kind," he says. He draws you the floor from memory.', larsta: '"The Larstaists held that beauty comes nearest to the divine," he says. "They were speaking of poetry. But I have seen you fight, and I do not believe that they would mind."', keep: '"I believe in all of them, I think," he says at last. "It is a good deal of believing for one man. Do be careful, please."', stew: 'You eat all of it. "Is good," says Rock. "Now you are still airsick, but not so hungry."', lopen: 'He shows you twice, once with each arm. "See? Easy. I will tell my cousins that I taught you. Sure, they will tell everyone, so now you must be good."', salute: 'They cross their wrists. For a moment there is somewhere that you belong.', swap: '"Pleasure," says Wayne. There is now a button where your upgrade was, and it is, in fairness, a very nice button.', hatk: '"Fair price, that," he says. "I left a real nice pinecone for it, an\' I was fond of that pinecone."', punch: 'You count it twice. When you look up, he has gone, and so has your left bootlace.', note: '"Fascinating," she says, and it hurts exactly as much as you\'d think.', nazh: 'He folds it into a pocket that already has forty in it. "Badly drawn," he says. "Thank you."', spar: 'She knocks you down four times, kindly. The fifth time she doesn\'t manage it.', tell: 'She is quiet for a bit. "Then you\'d better not lose," she says. "My life to yours."', crew: 'You learn three knots, and that honorspren will thank you for your help in a way that makes you feel you have been marked out of ten.' };
Object.assign(Story.guests, {
  tensoon: { name: 'A very large wolfhound', say: [
    ['It has been following you for two rooms, and has not tried to hide it.', '"You walk loudly," says TenSoon. The voice is low, and more of a growl than he means it to be. "I have worn the bones of men who were quieter. They were dead at the time, and still."', 'He looks at the piece of dried meat in your hand. "I am not a dog," says TenSoon, and goes on looking at it.']],
    pick: [['map', 'Ask him to go ahead and look', 'He smells his way round. The whole floor is shown'], ['bone', 'Give him the meat', 'Heal 2 hearts. He walks beside you for a while'], ['contract', 'Offer him a Contract', '"You could not afford me." He respects that you asked. 10 spheres and +1 reroll']] },
  lift: { name: 'A girl eating somebody\'s dinner', say: [
    ['She has got a whole tray of flatbread, and she is sitting on a statue\'s head to eat it.', '"It ain\'t stealin\'," says Lift, with her mouth full. "They left it in a locked room, in a cupboard, behind a guard. That\'s basically throwin\' it out."', '"You look starvin\'," says Lift. "You gotta eat, or you can\'t be awesome. That\'s, like, the whole way it works."']],
    pick: [['share', 'Share her dinner', 'Heal 2 hearts'], ['slick', 'Ask how she slides like that', '"You just stop bein\' stuck to stuff." +12% speed for this floor'], ['rob', 'Boost her through a window', '30 spheres. She keeps the pie']] },
  denth: { name: 'Two mercenaries, off duty', say: [
    ['"Nobody ever likes the mercenary," says Denth. "You can run a man through for your king, and they\'ll put up a statue. Do it for a fair wage, and suddenly you\'re a bad person."', '"I\'d like a statue," says Tonk Fah. "Could I have one with a monkey?"', '"You killed the monkey, Tonks."', '"It was a very quiet monkey," says Tonk Fah. "I might not have noticed."']],
    pick: [['hire', 'Hire them', 'Pay 20 spheres. They leave you a rare piece of gear, and don\'t say whose it was'], ['joke', 'Tell them a mercenary joke', 'They have heard it. Heal 1 heart'], ['leave9', 'Ask what happened to the parrot', 'Nobody will meet your eye. +1 reroll']] },
  steris: { name: 'A woman with a list', say: [
    ['"I have prepared a list of the ways in which you might die today," says Steris. "It is forty-one pages. I kept to the likely ones. There is a supplement, if you have the time."', '"I\'m told that people find this upsetting," says Steris. "I have allowed eight minutes for it. You may begin when you like."']],
    pick: [['list', 'Read the list', 'You are ready for it. +12% damage for this floor'], ['spare', 'Ask if she packed anything spare', 'She packed two of everything. 22 spheres'], ['thank', 'Thank her. Properly', 'She writes that down too. Heal 2 hearts']] },
  shai: { name: 'A forger at work', say: [
    ['She does not look up. She is carving something the size of a thumbnail, and it matters.', '"A thing remembers what it is," says Shai. "All I do is offer it a better story. If the story\'s good enough, it agrees with me."', '"You, for instance," says Shai, "could very nearly have been somebody else."']],
    pick: [['forge', 'Let her stamp something of yours', 'Pay 25 spheres for a rare piece of gear. It has always been rare'], ['swap', 'Let her stamp you', 'One of your upgrades was always a rare one'], ['watch', 'Watch her work', 'It is very quiet, and very good. Heal 1 heart']] },
  dusk: { name: 'A trapper and his bird', say: [
    ['He puts a hand up for you to stop. You stop. Something enormous goes past in the dark, and does not see either of you.', 'The bird on his shoulder looks at the place where you were about to stand. Lying in it, just for a moment, is you.', '"Sak," says Dusk, and nods at the bird. He seems to feel that this covers it. After a while he adds, "Don\'t go that way."']],
    pick: [['map', 'Look where the bird looks', 'The whole floor is shown'], ['spar', 'Learn to see it coming', '+10% critical chance for this floor'], ['quiet', 'Walk with him, and don\'t talk', 'He approves. +1 reroll, and 1 heart']] }
});
Object.assign(Story.guestsDone, { bone: 'It is gone at once. "That was not for your benefit," says TenSoon.', contract: '"The last one I served was worth it," says TenSoon. "We shall see about you."', share: '"Don\'t get used to it," says Lift. She gives you the smaller half, and then after a moment the bigger one.', slick: 'You fall over nine times. The tenth time is awesome.', rob: 'There is a crash, a shout, and then a lot of running. "Worth it," says Lift.', hire: '"Pleasure doing business," says Denth, and you find that you very much hope you never do again.', joke: '"See, it\'s funny because we\'re awful," says Tonk Fah.', leave9: '"It was a very quiet parrot," says Tonk Fah.', list: '"You got to the end," says Steris. "Nobody gets to the end." She looks as if she might cry, and checks how long she has allowed for it.', spare: '"I did wonder whether you would turn up without one," says Steris.', thank: '"Oh," says Steris. "That wasn\'t on the list."', forge: 'She presses the stamp down. The thing thinks about it, and agrees.', watch: '"Most people want to talk," says Shai. "Thank you for not doing that."', quiet: 'You cover half a mile and do not say a word. It is the best conversation that you have had in days.' });
// who is talking, so that the right little picture can go beside it
Story.faces = { Hoid: 'hoid', Design: 'design', Khriss: 'khriss', Nazh: 'nazh', Ulaam: 'ulaam', Thaidakar: 'scars', Lightsong: 'lightsong', Blushweaver: 'blush', Sazed: 'sazed', Rock: 'rock', Lopen: 'lopen', Wayne: 'wayne', Azure: 'azure', Sevrin: 'sevrin', TenSoon: 'tensoon', Lift: 'lift', Denth: 'denth', 'Tonk Fah': 'denth', Steris: 'steris', Shai: 'shai', Dusk: 'dusk' };
// once in a long while, when you have almost nothing left
Story.lightsong = ['He is standing up. You had not thought of him as somebody who stood up.', '"I\'ve been asking everyone what I\'m for," says Lightsong. "Scoot always said I\'d know. I thought he was being annoying."', 'He puts a hand on your head, very gently, as if you were somebody small in the water. "I think I was rather good at this, once."', 'The colour goes out of the silk, and the grapes, and him. It all goes into you.', 'Blushweaver does not say anything clever.'];
// ---- a voice in a ball of light, who would like something done
Story.scars = {
  name: 'Thaidakar', meet: ['A ball of light the size of a fist is hovering where nobody left it. When you come close, it smiles. You are not sure how.', '"There you are," it says. "You\'ve walked in the front door of nearly everything here, and you were smiling when you did it. I like that. People always watch the smile. They call me Thaidakar. The Lord of Scars, if they\'re trying to frighten somebody. Me, I\'m only trying to hire you."'],
  again: ['"Still alive," says Thaidakar. "It\'s a good habit. It took me two tries."', '"I\'ve a job," says Thaidakar. "Hoid wouldn\'t like it. I hit him once, you know, and he let me think I\'d won. I still think about that. Shall we?"', '"I look after one world," says Thaidakar. "Mine. I won\'t pretend to you that the others come first. You\'d be surprised how few people will tell you that to your face."', '"Don\'t mention me to the Terrisman," says Thaidakar. "He\'s an old friend. He\'s also God now, and it\'s made him very hard to talk to."'],
  burned: ['The light is a different colour today. "I don\'t hold grudges," says Thaidakar. "I\'ve got people for that." He is still smiling. "One chance to make it up to me."'],
  done: ['"Neatly done," says a small voice by your ear. "I had a crew, once. You\'d have fitted in."', '"Lovely work," says Thaidakar. "Nobody saw. I saw."', '"There," says Thaidakar. "Now you\'re somebody I know."'], fail: ['"Ah well," says Thaidakar. "You\'ll be more use next time. You\'d better be."'],
  crossed: '"Oh," says Thaidakar, quite softly. "Oh, that\'s a pity. I was going to be so good to you." The light goes out. Somebody will be along.', hunter: 'Thaidakar sends his regards'
};
Story.jobs = {
  clean: ['Not a scratch', '"There\'s another room of them ahead. Clear it, and don\'t let one of them touch you. I\'ve a bet on."', 'Clear the next fight without being hit'],
  fast: ['In and out', '"The next lot won\'t be expecting anybody. You\'ve half a minute before they are."', 'Clear the next fight in 30 seconds'],
  steal: ['A small theft', '"The next trader has something of mine. He doesn\'t know that it\'s mine. Take whatever you like off the table, and don\'t pay."', 'Steal from the next trader you meet'],
  parcel: ['A sealed box', '"Carry this past whoever is in charge down there. Don\'t shake it, don\'t open it, and if it says anything, don\'t answer."', 'Beat the boss of this world with the box still shut'],
  mark: ['Somebody who talked', '"One of the people you\'re so fond of saving sold me out last week. Next one you find. Take every Breath they have, and tell them who sent you."', 'Take everything from the next person you find']
};
// A Hemalurgic spike lets something in
Story.ruin = ['Kill them. They would do it to you.', 'Hoid is not telling you everything.', 'Leave the spike where it is. It makes you strong.', 'You could stop fighting it, and only break things.', 'Can you hear me? Good.'];
// ---- the codex: what he has written down about everything he has met
const CODEX = { foe: {
  blob: 'It has no bones of its own, so it borrows them. Most of these came from a horse, and some of them did not.',
  spit: 'A priest of the Steel Ministry. He records what you do wrong, and then he does something about it.',
  sniper: 'A Misting who burns steel. Coins leave his hand and do not slow down until they reach somebody.',
  haze: 'Trained to kill Allomancers. He carries wood and leather, and no metal anywhere on him.',
  tank: 'It started small. The skin does not grow with the rest of it.',
  warden: 'A Misting who burns copper. While he stands near the others, nobody can feel them coming.',
  crab: 'It will be the size of a tavern one day. This one is still learning about its claws.',
  lancer: 'A singer in warform. The armour grows out of the skin, and it does not come off.',
  storm: 'A singer who took a new form from the Everstorm. Red lightning follows the hands about.',
  worm: 'It lives under stone, and comes up where it feels footsteps.',
  bomb: 'Somebody fed a small spren a very large fire.',
  guard: 'He was told to hold the line. There is no line here any more, but nobody has told him that.',
  cube: 'He died a soldier. A Command and a single Breath put him back on duty. He feels nothing about it.',
  mini: 'Only the hand was worth the Breath.',
  dart: 'The ropes were Awakened, not the sword. Steel hardly ever listens.',
  swarm: 'Curtains, mostly. One of them was a very good coat.',
  ring: 'Bones of the D\'Denir, set in stone long ago and never quite finished with.',
  awak: 'She pays in Breath and in colour. Look at the ground round her feet, where it has all gone grey.',
  thug: 'He came to the Roughs for the quiet. It did not last.',
  gun: 'Quick, and knows it. He counts his own shots, and hopes that you do not.',
  rifle: 'The Set pays him by the hour. He would rather be a long way off.',
  mend: 'He hands out goldminds that belong to nobody, so anybody can use them. That should not be possible.',
  kblood: 'One of his parents was a koloss. He has a job, a good coat, and very little patience.',
  ghost: 'Do not run, do not spill blood, and do not light a fire after dark. You have already done two of those.',
  ireg: 'A soldier of the Ire. He was old when most cities were a camp.',
  irep: 'She drills every morning, and has done for longer than there have been mornings to speak of.',
  irew: 'He stands at the gate. The gate has never needed to be shut.',
  irex: 'Aluminium in the bolts, and no conversation at all.',
  ires: 'He draws the air a line at a time. If the line is right, the air does what it says.',
  irel: 'One of the eldest. He keeps the others standing, and disapproves of them while he does it.',
  pain: 'On the other side they are the size of a dog, and they come running when somebody is hurt.',
  anger: 'It heard you from a long way off. Try to be calmer. It is probably too late.',
  fear: 'All those legs, and it uses every one of them to come towards the thing that frightens it.',
  tide: 'The beads remember being a wave.',
  fused: 'A very old soul in a borrowed body. Killing it is an inconvenience to it.',
  voids: 'A spren that belongs to Odium. It can wear whatever shape worries you most.',
  outl: 'People come to the Forests because nobody follows them in. He is why.',
  bowm: 'She knows your name, your price, and which boot you favour.',
  fire: 'He carries fire in a forest where fire brings the dead. He has run out of other ideas.',
  brut: 'The forts pay him in food and a door that locks.',
  lurch: 'He Pulls. You arrive. His friends do the rest.',
  sarch: 'She shoots at the sky and lets it decide. The sky has a good eye.',
  straw: 'Somebody asked it to fetch things. Nobody told it to stop.',
  puls: 'The Set pays him by the hour. He makes them long ones.',
  deye: 'It means no harm. Please don\'t wake it.',
  aond: 'He draws beautifully. Admire it from over there.',
  magn: 'Most of him is shell. The rest is in a bad temper.',
  snar: 'He lives alone, and he makes sure of it.',
  zeph: 'She sells weather by the jar.',
  mDuel: 'He sends flowers to the families. The florist has asked him to stop.',
  mPair: 'They always fight in twos. She still leaves room for the other.',
  mGod: 'His god died on a Tuesday. Nobody has told him who to pray to now.',
  mLate: 'He is slow all week, and saves it up for you.',
  mSand: 'She came to look round, some time ago. The sand came with her.',
  mDakh: 'They locked the door from the outside. That was for everybody else\'s sake.',
  mDeep: 'It has not needed a door for a long time.',
  mWith: 'He lived. It is not the same as getting away.',
  mIron: 'It was told to keep people out. She has not been back to say otherwise.',
  pira: 'He signed on for a season. It has been nine years.',
  cann: 'She can put a ball through a porthole in a high sea. You are bigger than a porthole.',
  spro: 'He keeps spores in his sleeves, and a water flask in his other hand.',
  midn: 'Somebody woke black spores with water. It has their thirst now, and it wants more.',
  mate: 'The captain gives the orders. This is who you argue with about them.',
  mimic: 'It is not a chest. It has never been a chest.',
  mAss: 'Coins from both hands, and no footsteps. Somebody paid a great deal for her.',
  mPlate: 'Full Plate, and a Blade to go with it. He has not taken a step back in years.',
  mLife: 'He still gives orders. The others still follow them.',
  mKol: 'He is quite polite until he starts.',
  mSelf: 'It remembers how you fight, because it used to be how it fought.',
  mGate: 'Nobody gets past her. She keeps a list of everybody who has tried.',
  mPack: 'She has brought the whole family.',
  mHunt: 'There is money on you, and he has read the small print.',
  mCap: 'Her crew are more afraid of her than of the sea.',
  nKred: 'He puts lights out. That was always the job.',
  nPits: 'They sent him down for a year. Nobody counted.',
  nUrit: 'Nobody ever told him that he could go home.',
  nKhol: 'The guards let him in. They do not remember why.',
  nDock: 'She has never once been asked to stop.',
  nCryp: 'Forty thousand of them down there, and he is the only one who moved.',
  nRoug: 'She had already started counting.',
  nBilm: 'He has carried worse than you across, in smaller pieces.',
  nWall: 'He wrote the rule that says you cannot be here.',
  nCele: 'Undefeated, mostly because of the swimming.',
  nInte: 'Which way is down is up to him.',
  nHome: 'The forest took the farm. He came to an arrangement.',
  nCrim: 'He has stopped wearing the mask. That is not a good sign.',
  nMidn: 'It has been copying people for so long that it has got quite good.'
}, boss: {
  static: 'Spikes where his eyes should be, and he sees you perfectly well. Every power he has was taken out of somebody else.',
  dial: 'The gemheart in its chest would buy a small city. A good many people have come down here to say so.',
  mother: 'Stone on the outside, bone underneath, and one very old Command holding the two together.',
  fuse: 'The Set put this together out of several things. Not all of them wanted to be one.',
  null: 'Black water with a memory. It has been practising your face.',
  alonoe: 'She has outlived her city, her gods and her patience.',
  shanay: 'One of the Fused who fly. She comes down when she chooses, and not before.',
  shade: 'It has forgotten its name, its killer and its reasons. It has not forgotten to be hungry.',
  eater: 'She let the spores in, and they stayed. She is mostly rose and red glass now.',
  retr: 'Two powers in one man, and he has made up his mind about you.'
}, place: {
  luthadel: 'Ash comes down like snow, and people sweep it into the river. The mists come out at night, and most people stay in.',
  kredik: 'A palace made of spires, with one room in the middle that nobody was meant to leave.',
  pits: 'Cracks in the rock, crystal at the bottom, and a very short working life. No storm reaches this far down.',
  plains: 'Broken stone as far as you can see, bridges between the pieces, and a storm on the way.',
  urith: 'A tower the size of a city, empty for a very long time. The lamps come back on by themselves.',
  khol: 'The capital of Alethkar. Something is wrong in the palace, and the sky has turned red to match.',
  ttelir: 'A garden court for gods who came back. The colours are brighter here than anything has a right to be.',
  docks: 'Dye, spice and silk, and pots of all three stacked on every step.',
  crypt: 'Long, dry, and very full. Nobody down here is asleep, exactly.',
  elendel: 'Under the finest city on Scadrial there is another one, which the maps leave out.',
  roughs: 'One street, one saloon, and a great many people who would rather not give a name.',
  bilm: 'A rival city on the coast, with fewer lamps than it needs and more secrets than it can pay for.',
  shadesmar: 'A minute went missing from a clock. This is where it went.',
  ire: 'White walls on the wrong side of the world, and people who have waited behind them for a very long time.',
  wall: 'Everything the Ire want to keep out gets this far.',
  sea: 'Every bead is a thing that somebody owns on the other side. Try not to stand on a house.',
  celeb: 'A port on the beads. They will sell you anything, as long as you do not ask where you are.',
  integ: 'The honorspren built it on its side, and then decided that everybody else was wrong.',
  forest: 'Three rules keep you alive here. Everybody you meet has a friend who broke one.',
  home9: 'A house, a fence of silver, and nobody left inside to polish it.',
  spore: 'A sea of green spores that a ship can sail across. Do not spill your drink.',
  crim: 'Red spores grow spines, and they grow them quickly. Most crews go the long way round.',
  midn9: 'Black spores make things that walk. No crew goes the long way round, because no crew comes at all.'
} };
Story.codex = CODEX;
root.Story = Story; if (typeof module !== 'undefined') module.exports = Story;
})(typeof window !== 'undefined' ? window : globalThis);

// Sitting with Hoid. Each thing you say has an answer, and most answers leave you something else to say
Story.back = [["Do I know you?","Everybody asks that, and nobody enjoys the answer. Yes. No. Intermittently."],["Why a stick?","I asked him that. He said that he'd taken everything of value. I thought it a little hurtful, on behalf of the stick."],["Which two do we have?","I'd rather you worked it out by yourself. You'll find it a journey."],["Is that wise?","Good heavens, no. If it were wise, somebody dull would have done it already."],["Do you ever stop talking?","Occasionally I sleep."]];
Story.chat = {
  open: ["Sit down. I was about to say something brilliant, and it's wasted on the soup.","Ah. Company. I'd begun to agree with myself, and it was getting ugly.","There you are. Order something. I'm told that I'm paying, though not by anyone who has met me.","You look like somebody with a question. I look like somebody with an answer. Let's see which of us is lying."],
  bye: ["Go on, then. I'll be here, being right about things.","Leaving? You'll miss the end. There isn't one, but you'll miss it.","Mind the step. There's no step. But now you'll look, and you'll walk better for it."],
  ask: [
    ["Do you always have something to say?","Good heavens, no. Occasionally I sleep.",["You know what I mean.","I suspect that I do. I simply find your question less interesting than the alternatives.",["You're insufferable.","And yet here you are. One does wonder what that says about you."]]],
    ["Do you ever give a straight answer?","Of course. Frequently. Usually when the question deserves one.",["And mine doesn't?","Oh, it does. But some people ask because they want an answer, and some because they want to hear what they've already decided.",["Which am I?","Both, I think. It's rather ambitious, for somebody who hasn't yet managed either."]]],
    ["Do you ever take anything seriously?","Constantly. It's a terrible habit. I recommend avoiding it.",["You're not helping.","If I were helping, you'd know. There'd be considerably less suffering, and considerably more applause."]],
    ["You think you're clever.","No, I know I'm clever. Thinking implies doubt.",["And modesty?","I was magnificent at it. Nobody noticed, so I gave it up."]],
    ["Who are you, really?","A man in a borrowed coat, drinking on borrowed money. I do try to be consistent.",["That isn't an answer.","It's two. You may keep whichever you like.",["What's your real name?","I gave it to somebody once. She took very good care of it. I've not liked to ask for it back."]]],
    ["How old are you?","Older than this chair. Older than the tavern. Older than the word for tavern, though I did attend the argument.",["Does it get easier?","No.",["That's all?","You asked it kindly. I didn't want to spoil it by being entertaining."]]],
    ["Are you afraid of him?","Yes.",["I expected a joke.","So did I. I went to fetch one, and there was nothing there.",["We'll beat him.","You say that as though it were obvious. Do you know, I'd forgotten what that sounds like? Say it again later. I may need it."]]],
    ["Tell me a story.","A man sold lamps to the blind. Everybody laughed at him. The blind bought them gladly, and held them up at night, and people stopped walking into them.",["What does it mean?","What do you think it means?",["That he was clever.","Interesting. I always thought it was about the people who'd kept walking into them."]]],
    ["I keep losing.","You keep starting, too. People only ever count the one.",["What if I can't do it?","Then I'll have been wrong about somebody. I thought that I had been, once. I was mistaken.",["Is that a joke?","It's built like one. Knock on it. You'll find that there's somebody home."]]],
    ["What do you think of my cloak?","It's very brave.",["Thank you.","There, you see? That's what is so dangerous about bravery. It never waits for the end of the sentence."]],
    ["Why me?","I asked for somebody wise, and somebody strong, and somebody with a sense of direction. You were the one who came.",["So I was the last choice.","You were the only one who turned up. I've known kings who couldn't manage that, and they had carriages."]],
    ["Do you know everything?","Only the interesting parts. For the rest I have a scholar, and she is dreadfully thorough.",["What don't you know?","How this ends. It's delightful. It's also why I've had three of these."]],
    ["Who was Sevrin?","Somebody who used to laugh at my jokes.",["What happened?","They stopped, and I didn't notice.",["You notice now.","I do. It's a poor sort of talent, noticing now."]],"riv"]
  ]
};
