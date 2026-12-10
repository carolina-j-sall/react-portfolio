import maskedCoverImg from "../assets/masked-omslag-w500xh300.png"
import pingCoverImg from "../assets/ping-omslag-w500xh300.png";
import ssiCoverImg from "../assets/ssi-omslag-w500xh300.png";

// Add one project by adding one object to this list. This is the syntax of the objects:
//     id: "A unique ID, will be used as a key",
//     title: "Project title",
//     screenshot: The imported cover img,
//     tech: [Coding language, API, tool, server, etc],
//     summary: A shorter summary of the project,
//     role: My role in this project,
//     link: URL to the project, if on Github,
//     solution: A longer explanation about the project to embellish the summary,
//     challenges: Challenges solved by the project,
//     learned: Learnings from this project,

const Database = [
  {
    id: "masked-singer",
    title: "Masked Singer",
    screenshot: maskedCoverImg,
    tech: ["PHP", "Tailwind", "46elks API"],
    summary: "Ever wondered what goes on behind the scenes when you vote in a TV show? The production company FremantleMedia, behind the hit TV show Masked Singer, uses SMS to collect votes in their program.",
    role: "Product designer",
    link: "#",
    solution: "Our goal was to create an accessible, scalable, and reliable way to collect hundreds of votes—in just a few minutes, under the time pressure of filming. Since Masked Singer is a show divided into different rounds, there isn’t just one voting session per episode, but two. The first part can be prepared, but the second part is more time-sensitive. Here’s how it works: The audience coordinator in the production can prepare a question during the first part of the episode. All they have to do is to go in to the SMS voting platform and create their SMS question before it needs to go out to the panel. This is what it will look like when you enter the SMS platform, you’ll get asked to create a SMS campaign straight away.",
    challenges: "Challenge 1, Challenge 2, Challenge 3",
    learned: "The voting functioned smoothly throughout the remainder of the 2024 season and was used in several episodes. Fremantle was so satisfied with our assistance that they reached out for a follow-up the following year, where we received another assignment from them to further develop the service together. That’s when Eja Höglund joined as a developer and was able to give the solution a facelift in the form of a more thoughtful UI and UX.",
  },
  {
    id: "ping",
    title: "Ping Communication",
    screenshot: pingCoverImg,
    tech: ["Figma", "Notion"],
    summary: "How can one create a new, independent business branch within communication, targeting an entirely new audience? That was the central question behind Ping Communication – a product concept we developed.",
    role: "Product designer",
    link: "#",
    solution: "The audience coordinator in the production can prepare a question ...",
    challenges: "Challenge 1, Challenge 2, Challenge 3",
    learned: "The voting functioned smoothly throughout ...",
  },
  {
    id: "ssi",
    title: "Shared SMS inbox",
    screenshot: ssiCoverImg,
    tech: ["HTML", "Tailwind", "CSS", "Javascript"],
    summary: "How do you create an overview and efficient communication with customers via SMS when multiple team members need to read, respond to, and manage incoming messages? Let's take a look.",
    role: "Product designer",
    link: "#",
    solution: "The audience coordinator in the production can prepare a question ...",
    challenges: "Challenge 1, Challenge 2, Challenge 3",
    learned: "The voting functioned smoothly throughout ...",
  },
];

export default Database;
