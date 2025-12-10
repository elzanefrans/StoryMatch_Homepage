// === MOOD SELECTION FUNCTION ===
function selectMood(mood) {
  localStorage.setItem('userMood', mood);
  window.location.href = 'stories.html';
}

// === LOAD STORIES BASED ON MOOD ===
function loadStories() {
  const mood = localStorage.getItem('userMood') || 'neutral';

  const moodTitle = document.getElementById('mood-title');
  const moodMessage = document.getElementById('mood-message');
  const storyList = document.getElementById('story-list');
const storyData = {
  hopeful: {
    title: "You're feeling Hopeful ❤️",
    message: "Here are some uplifting stories to keep that light shining.",
    stories: [
      { 
        title: "The Day She Found Her Voice", 
        author: "Lerato M.", 
        length: "8 min read",
        text: `Zinhle had spent years swallowing her words. At work, she nodded. At home, she stayed quiet. Even at book club, she listened while others spoke — always smiling, never interrupting.\n\nBut on a rainy Tuesday, something changed.\n\nThe facilitator asked, “What did you think of the ending?”\n\nSilence.\n\nThen, from the back: “I hated it.”\n\nHeads turned. It was her.\n\n“It felt forced,” she said, heart pounding. “Like the heroine gave up too easily. She deserved better.”\n\nNo one laughed. No one rolled their eyes.\n\nInstead, Maya leaned forward. “You’re right. She did deserve better.”\n\nThat night, Zinhle wrote her first short story — about a woman who walked away from a toxic relationship and started a bakery where every cake came with a handwritten note: “You are enough.”\n\nShe shared it online. Three people messaged her: “This was me.”\n\nBy next week, she wasn’t just attending book club — she was leading the discussion.\n\nAnd when a publisher reached out? She didn’t hesitate.\n\nThis time, she answered.\n\nNow, her debut novel sits on shelves across the country. And every copy includes a post-it note in her handwriting:\n\n“Thank you for listening.”\n\nBecause sometimes, all it takes is one voice to remind the world that silence doesn’t mean consent — it means waiting for courage.` 
      },
      { 
        title: "Love in the Time of Rainbows", 
        author: "Jamal K.", 
        length: "12 min read",
        text: `After the storm, the sky split open with colour.\n\nThabo stood frozen on his porch, paintbrush still in hand. He hadn’t painted in months — not since the gallery rejected his work with a single line: “Too emotional. Not commercial.”\n\nBut today, the rainbow stretched across the city like an invitation.\n\nHe mixed red and gold, then blue and violet, and painted all afternoon — not on canvas, but on the side of his garage. A mural of hands reaching toward the sky, each finger tipped with a different hue.\n\nAt sunset, a woman knocked on his door.\n\n“I saw your painting from across the street,” she said. “It made me cry.”\n\nHe blinked. “Why?”\n\n“Because I forgot beauty could exist after pain.”\n\nShe handed him a flyer: “Community Art Project: Healing Through Colour.”\n\nHe went. Every week, he painted with survivors of loss, illness, heartbreak. One man painted a tree growing through cracked concrete. A child drew stars falling into a cup of tea.\n\nA year later, the city commissioned him to paint the library wall.\n\nOn opening day, the mayor asked, “What inspired this?”\n\nThabo pointed to the rainbow fading above them.\n\n“The moment I remembered that art isn’t about selling. It’s about seeing — and being seen.”\n\nAnd for the first time in a long time, he believed in love — and art — again.\n\nNot because they were perfect. But because they were real.` 
      }
    ]
  },
  adventurous: {
    title: "You're feeling Adventurous 🌍",
    message: "Time for a wild ride through fantasy, mystery, and beyond.",
    stories: [
      { 
        title: "The Dragon Rider of Table Mountain", 
        author: "Thandi N.", 
        length: "15 min read",
        text: `They said no one could tame the wind dragon.\n\nBut Sipho wasn’t just anyone.\n\nHe’d studied its flight patterns for months, leaving offerings of firefruit at the mountain’s peak — not to impress it, but to understand it.\n\nOne dawn, he climbed with only a rope and a dream.\n\nThe dragon landed, wings wide, eyes glowing like embers.\n\n“You’re brave,” it rumbled. “Or foolish.”\n\n“I’m both,” Sipho said. “And I need your help.”\n\nA storm was coming — not rain, but smoke. The Corporation had begun burning forests to clear land for towers.\n\nThe dragon exhaled flame. “Then let us fly.”\n\nTogether, they soared above Cape Town, chasing storms and saving ships lost at sea. Sipho learned the dragon’s language — not words, but wind patterns, wing flares, tail flicks.\n\nChildren began leaving drawings at the summit: “Take me with you!”\n\nOne night, a girl appeared — twelve years old, barefoot, holding a flute carved from bone.\n\n“I hear him too,” she said.\n\nThe dragon bowed.\n\nNow, there are three riders.\n\nAnd when the wind howls through the peaks, locals whisper:\n\n“There go the Dragon Riders.”\n\nGuardians of the wild. Protectors of the forgotten.\n\nBecause adventure isn’t just about escaping — it’s about returning with a mission.` 
      },
      { 
        title: "Neon City Escape", 
        author: "Dylan P.", 
        length: "10 min read",
        text: `The city pulsed in electric blues and hot pinks.\n\nKira moved like a shadow through the crowds, data chip burning in her pocket.\n\nThey were hunting her — the Corporation that owned every thought, every breath.\n\nShe ducked into an alley, pressed her palm to a hidden panel.\n\nA door slid open.\n\nInside, a rebel poet smiled. “We’ve been waiting for you.”\n\nOn the wall, a single line glowed:\n\n“Freedom is a story no one can erase.”\n\nKira exhaled.\n\nShe wasn’t running anymore.\n\nShe was writing the next chapter.\n\nFor weeks, she’d embedded herself in the Corporation’s archives, copying forbidden texts — poems, songs, diaries — onto microchips.\n\nNow, the rebels would broadcast them across the city’s network.\n\nAt midnight, the screens flickered.\n\nInstead of ads, a voice recited:\n\n“I remember trees. I remember birdsong. I remember love that wasn’t monitored.”\n\nPeople stopped. Looked up. Wept.\n\nBy morning, graffiti bloomed: “We are more than data.”\n\nKira stood on a rooftop, watching the sunrise.\n\nThe poet joined her.\n\n“What now?”\n\nShe smiled. “Now we write the future.”\n\nBecause freedom isn’t just escape.\n\nIt’s the courage to tell your story — even when someone tries to delete it.` 
      }
    ]
  },
  melancholy: {
    title: "You're feeling Melancholy 🌧️",
    message: "These quiet, heartfelt stories meet you where you are.",
    stories: [
      { 
        title: "Letters to My Younger Self", 
        author: "Amina S.", 
        length: "14 min read",
        text: `Dear 16-Year-Old Me,\n\nI see you sitting on the bathroom floor, knees pulled to your chest, crying because he said you were “too much.”\n\nYou are not too much.\n\nYou are fire. You are feeling. You are love that hasn’t learned how to breathe yet.\n\nOne day, you’ll write a poem so honest it makes a stranger cry. You’ll speak at an event and have three people thank you for helping them feel seen.\n\nYou won’t marry him. You’ll meet someone who says, “Your depth is why I stay.”\n\nYou’ll still cry — but not on bathroom floors. In gardens. Under stars. With joy.\n\nKeep writing. Keep feeling. Don’t shrink.\n\nYou’re not broken. You’re becoming.\n\nLove,\n32-Year-Old You\n\n---\n\nP.S. I know you don’t believe in therapy. Try it anyway.\n\nP.P.S. That journal you hide under your bed? Someone will read it one day — and say, “This saved my life.”\n\nP.P.P.S. You’re going to publish a book. It will be called “The Quiet Fire.” And on launch day, you’ll stand in front of a crowd and finally say what you’ve always wanted to:\n\n“I am not too much. I am exactly enough.”\n\nAnd when you say it, your voice won’t shake.\n\nBecause healing isn’t about forgetting the pain.\n\nIt’s about thanking it for teaching you how to speak.` 
      },
      { 
        title: "The Last Train Home", 
        author: "Ben C.", 
        length: "11 min read",
        text: `It was the last train of the night.\n\nLerato sat by the window, rain blurring the city lights.\n\nAcross from her, an old man opened a worn notebook.\n\nHe began to write, lips moving silently.\n\nCurious, she finally asked: “What are you writing?”\n\n“A letter to my wife,” he said. “She passed last year. But I still have things to say.”\n\nLerato’s throat tightened.\n\nHer mother had died six months ago.\n\nThe next stop, the man got off — and left the notebook behind.\n\nOn the first page:\n\n“For whoever needs to remember.”\n\nLerato took it home.\n\nThat night, she wrote her first letter too.\n\n“Mom,\n\nI wore your red scarf today. The one you said made me look fearless. I felt brave.\n\nI wish you could’ve met James. He laughs at my terrible jokes. You would’ve loved him.\n\nI still cry when I pass your favourite café. But today, I ordered your usual — rooibos tea with honey — and drank it slowly.\n\nI miss you. But I’m learning to carry you with me.\n\nLove,\nLerato”\n\nShe kept writing. Every Sunday. Letters about promotions, breakups, small joys.\n\nOne day, she found the notebook empty.\n\nSo she bought a new one.\n\nAnd on the first page, she wrote:\n\n“For whoever needs to remember.”\n\nBecause grief isn’t a wall.\n\nIt’s a bridge.\n\nAnd sometimes, the other side is filled with love that never left.` 
      }
    ]
  },
  curious: {
    title: "You're feeling Curious 🔍",
    message: "Dive into clever, thought-provoking tales that spark wonder.",
    stories: [
      { 
        title: "Why the Moon Smiles", 
        author: "Zara L.", 
        length: "9 min read",
        text: `Lwazi asked the sky every night:\n\n“Why does the moon smile?”\n\nHis mother said, “Because it sees the world.”\nHis teacher said, “Because it’s made of light.”\nBut neither answer felt true.\n\nSo he built a paper rocket, filled it with questions, and launched it on the wind.\n\nIt never left the yard.\n\nBut that night, the moon seemed brighter.\n\nYears later, as a scientist charting distant galaxies, Lwazi received a message:\n\n“To the boy who asked: the moon smiles because someone once looked up and wondered. Thank you.”\n\nHe sat outside that night, notebook in hand.\n\nAnd for the first time, he smiled back.\n\nBecause curiosity isn’t just asking questions.\n\nIt’s believing someone — or something — is listening.\n\nAnd maybe, just maybe, wondering back.` 
      },
      { 
        title: "The Philosopher's Coffee Shop", 
        author: "Kai M.", 
        length: "13 min read",
        text: `No one knew the coffee shop existed unless they were meant to find it.\n\nIt appeared only on foggy mornings, tucked between forgotten buildings.\n\nInside, an old barista served espresso and questions.\n\n“What do you believe without proof?” she asked.\n\nA student said, “That kindness matters.”\nA writer said, “That stories heal.”\nWhen a soldier whispered, “That I can forgive myself,” the room fell silent.\n\nThe barista poured him a cup.\n\n“This one’s on the house,” she said. “Everyone who answers truthfully drinks free.”\n\nNo one ever found the shop twice.\n\nBut everyone who left… carried its warmth forever.\n\nSome said it was a dream.\nOthers said it was magic.\n\nBut those who returned home and wrote poetry, forgave enemies, or simply hugged their children longer — they knew.\n\nTruth isn’t always loud.\n\nSometimes, it’s a quiet question in a hidden place.\n\nAnd the answer?\n\nAlready inside you.` 
      }
    ]
  }
};

  const data = storyData[mood] || { 
    title: "Stories for You", 
    message: "Here’s what we found just for you.", 
    stories: [{ 
      title: "The First Story", 
      author: "A New Writer", 
      length: "5 min read",
      text: "Welcome to StoryMatch. This is just the beginning of a beautiful storytelling journey."
    }] 
  };

  moodTitle.textContent = data.title;
  moodMessage.textContent = data.message;

  storyList.innerHTML = '';

  data.stories.forEach((story) => {
    const storyCard = document.createElement('div');
    storyCard.className = 'genre-card';
    storyCard.style.cursor = 'pointer';
    storyCard.onclick = function() {
      localStorage.setItem('selectedStory', JSON.stringify(story));
      window.location.href = 'story.html';
    };
    storyCard.innerHTML = `
      <div class="genre-image" style="background-image: url('book-bg.jpg');"></div>
      <div class="genre-content">
        <h3>${story.title}</h3>
        <p>By ${story.author} • ${story.length}</p>
      </div>
    `;
    storyList.appendChild(storyCard);
  });
}

// === Load Story Page ===
function loadStoryPage() {
  const savedStory = localStorage.getItem('selectedStory');
  if (savedStory) {
    const story = JSON.parse(savedStory);
    document.getElementById('story-title').textContent = story.title;
    document.getElementById('story-author').textContent = story.author;
    document.getElementById('story-length').textContent = story.length;
    document.getElementById('story-text').innerHTML = story.text.replace(/\n/g, '<br><br>');
  } else {
    document.getElementById('story-text').textContent = "No story selected.";
  }
}

// Run on correct pages
document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes('stories.html')) {
    loadStories();
  }
  if (window.location.pathname.includes('story.html')) {
    loadStoryPage();
  }
});

function saveApplication(event) {
  event.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    genre: document.getElementById('genre').value,
    bio: document.getElementById('bio').value,
    status: "Applied",
    submittedAt: new Date().toLocaleString()
  };

  localStorage.setItem('writerApplication', JSON.stringify(formData));

  // Show success message
  alert("Thank you, " + formData.name.split(" ")[0] + "! Your application has been received.");

  // Then go to dashboard
  window.location.href = 'writer-dashboard.html';
}

// Download Earnings Report
function downloadReport() {
  alert("Earnings report downloaded as CSV.\nIncludes: Story titles, reads, earnings, dates.");
  // In future: generate actual file
}