
const MIDLIFE_STATUS =
  "Turned 26 next year and found myself asking if this is it. Same routine, same commute, and a nagging feeling that I should have done more by now. But I'm learning that a midlife crisis isn't always a collapse. Sometimes it's a nudge to try something new. This year I started learning to code. Anyone else going through the same thing?";


export const posts = [
  {
    id: 1,
    author: "Adrea Enriquez",
    text: "Hello Pisces community, this is my dog Athena 🐕",
    image: "/images/athena.jpg",
    imageAlt: "Athena the dog lying on the couch",
    likes: 10,
    dislikes: 0,
    comments: [
        { id: 1, author: "Sarah Cahill", text: "Athena is adorable!" },
        { id: 2, author: "Sam Lee", text: "Great photo." },
        { id: 3, author: "Ana Cruz", text: "Welcome to the community." },
    ],
    feed:"following",
  },
  {
    id: 2,
    author: "Joe Bloggs",
    text: "Eyes on the sky 👀⭐, ready on the ground 🦶",
    image: null,
    likes: 6,
    dislikes: 0,
    comments: [],
    feed:"community",
  },
  {
  id: 3,
  author: "Ana Cruz",
  text: "Sunrise walk with the whole pack 🌅",
  image: null,
  likes: 11,
  dislikes: 0,
  feed: "following",
  comments: [
      {id: 1, author: "Jess Mccoy", text: "Omg! As if i missed out 😭"}
  ],
  },
  {
  id: 4,
  author: "David Seagal",
  text:"Some politicians sees being in a position as an opportunity to get richer.Imagine they spend millions on their campaigns and if you do the math they wouldn't even break, even on what they spent based on their average salaries as a government official. The worst part is they just keep winning since they know how to manipulate their constituents, someone has to step up and make voters education as an elective subject in school.",
  likes: 35,
  dislikes: 2,
  feed: "community",
  comments: [
        { id: 1, author: "Kirk Sayson", text: "You are so right about this!" },
        { id: 2, author: "Nelson Mandela", text: "Our hope for the future depends also on our resolution as a nation in dealing with the scourage of corruption. Success will require an acceptance that, in many respects, we are a sick society." },
  ],
  },
  {
    id: 5,
    author: "Dominique Enriquez",
    text: MIDLIFE_STATUS,
    image: null,
    likes: 20,
    dislikes: 1,
    comments: [
        { id: 1, author: "Justin Trooper", text: "I totally understand where you're coming from." },
        { id: 2, author: "Mark Swift", text: "I'm in the same boat." },
    ],
    feed: "following",
    type: "status",
  }

];

