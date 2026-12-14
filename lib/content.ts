/**
 * Everything the site says lives here: the navigation, the home-page directory and each page's
 * sections. Pages are rendered from this data by app/[slug]/page.tsx.
 */

export type LcarsColor = "orange" | "peach" | "tan" | "lilac" | "violet" | "blue" | "sky" | "red" | "gold";

export const bg: Record<LcarsColor, string> = {
  orange: "bg-lcars-orange",
  peach: "bg-lcars-peach",
  tan: "bg-lcars-tan",
  lilac: "bg-lcars-lilac",
  violet: "bg-lcars-violet",
  blue: "bg-lcars-blue",
  sky: "bg-lcars-sky",
  red: "bg-lcars-red",
  gold: "bg-lcars-gold",
};

export const text: Record<LcarsColor, string> = {
  orange: "text-lcars-orange",
  peach: "text-lcars-peach",
  tan: "text-lcars-tan",
  lilac: "text-lcars-lilac",
  violet: "text-lcars-violet",
  blue: "text-lcars-blue",
  sky: "text-lcars-sky",
  red: "text-lcars-red",
  gold: "text-lcars-gold",
};

export interface Link {
  label: string;
  href: string;
}

export interface Image {
  src: string;
  alt: string;
}

export interface Section {
  title: string;
  /** Paragraphs. */
  body: string[];
  images?: Image[];
  /** YouTube embed URL. */
  video?: string;
  buttons?: Link[];
}

export interface Entry {
  slug: string;
  /** Full title, used on cards and page headers. */
  label: string;
  /** Short label for the sidebar. */
  short: string;
  summary: string;
  /** LCARS panel number shown beside the entry. */
  code: string;
  color: LcarsColor;
  image: string;
  /** Set for entries that leave the site. */
  external?: string;
  sections?: Section[];
}

export const SITE_URL = "https://www.allensnow.com";

export const social: Link[] = [
  { label: "GitHub", href: "https://github.com/asnow003" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/allensnow/" },
  { label: "Instagram", href: "https://www.instagram.com/allen.snow/" },
];

export const entries: Entry[] = [
  {
    slug: "about",
    label: "About Me",
    short: "About",
    summary: "General information about me and my background.",
    code: "01-4712",
    color: "peach",
    image: "/images/home/home_about.jpg",
    sections: [
      {
        title: "What to know about me",
        body: [
          "It's really hard to describe something here. I have a lot of interests and hobbies but in general love my family, technology, and learning new things. More to come here one day but for now...this is it.",
        ],
      },
    ],
  },
  {
    slug: "resume",
    label: "Resume (CV)",
    short: "Resume",
    summary:
      "Highly technical and hands-on manager with a wide range of experience over multiple platforms and technologies. Skilled in all facets of product development life cycle from requirements gathering, analysis and conceptual design through architecture, program management, implementation, and ongoing support.",
    code: "02-2365",
    color: "lilac",
    image: "/images/home/home_resume.png",
    sections: [
      {
        title: "Document Version",
        body: ["View a copy of my latest resume with the option to download and print it."],
        buttons: [{ label: "Open", href: "/media/resume.pdf" }],
      },
    ],
  },
  {
    slug: "wagglebum",
    label: "Wagglebum Studios",
    short: "Wagglebum",
    summary:
      "Wagglebum Studios is a small game development company that I started to help me learn more about game development and 3D modeling. I have a few projects in the works but nothing is ready for release yet.",
    code: "03-1138",
    color: "gold",
    image: "/images/home/home_wagglebum.png",
    external: "http://wagglebum.com",
  },
  {
    slug: "shuttlerun",
    label: "Unity Shuttle Run Game",
    short: "Shuttle Run",
    summary:
      "Created this project to help me learn 3D modeling and game development. I made the game content/models using Blender and then used those in developing a game in Unity for mobile and desktop.",
    code: "04-7743",
    color: "sky",
    image: "/images/home/home_shuttle.png",
    sections: [
      {
        title: "Shuttle Reference Images",
        body: ["I used reference images from the internet to help me create the Star Trek shuttle model."],
        images: [
          { src: "/images/shuttle/shuttle_design1.png", alt: "Shuttle reference image, view 1" },
          { src: "/images/shuttle/shuttle_design2.png", alt: "Shuttle reference image, view 2" },
          { src: "/images/shuttle/shuttle_design3.png", alt: "Shuttle reference image, view 3" },
        ],
      },
      {
        title: "Blender 3D Modeling",
        body: [
          "Using Blender I created one of the main assets of the game...the shuttle. I picked one of the simple shuttles from Star Trek: The Next Generation since I was just learning how to use Blender and didn't want to go too crazy. I did the modeling, texturing, and rigging (animate the doors opening).",
        ],
        images: [
          { src: "/images/shuttle/shuttle_wire.png", alt: "Shuttle wireframe in Blender" },
          { src: "/images/shuttle/shuttle_render1.png", alt: "Rendered shuttle, view 1" },
          { src: "/images/shuttle/shuttle_render2.png", alt: "Rendered shuttle, view 2" },
        ],
      },
      {
        title: "Rendered Test Video of Shuttle",
        body: [
          "I created a test video of the shuttle to see how it would look in a scene. I used Blender to animate and render the video.",
        ],
        video: "https://www.youtube.com/embed/Pa4gcnyEMMQ",
      },
      {
        title: "Unity 3D Shuttle Run Game",
        body: [
          "Using the shuttle model and a few other small ones I created along with a few free items from the Unity store I was able to create a game using Unity 3D. This is not intended for sale or wide distribution...it was only created as a learning project. All of the Star Trek names and sounds are copyright of Paramount.",
        ],
        video: "https://www.youtube.com/embed/ZGbVJypNpuY",
      },
      {
        title: "Game Play Instructions",
        body: [
          "Use the arrow keys or WASD keys to steer. Once you start the game you will need to click on the thrust (Q or E keys also) to go forward and exit the shuttle bay. Search the asteroid field for asteroids that contain dilithium...which will look like blue crystals on the rocks. Once you get close enough the shuttle will automatically mine the crystals for you. When you have the dilithium bar full at the bottom of the screen you will need to return to the shuttle bay to win!",
        ],
        buttons: [{ label: "Try it out!", href: "https://asnow003.github.io/shuttle" }],
        images: [{ src: "/images/shuttle/shuttle_game.png", alt: "Shuttle Run gameplay" }],
      },
    ],
  },
  {
    slug: "solitaire",
    label: "Solitaire Game + Custom Engine",
    short: "Solitaire",
    summary:
      "Experimental project to try and build a game engine using the HTML canvas. Built the basics for the game engine and this sample game to test all the areas like the gaming loop, collisions, and other game events.",
    code: "05-0221",
    color: "violet",
    image: "/images/home/home_solitaire.png",
    sections: [
      {
        title: "About the Game",
        body: [
          "One of the main goals was to try and create a light-weight web based game engine that could easily be used to create basic 2D games that would work in Microsoft Teams.",
        ],
        buttons: [
          { label: "Try it out!", href: "https://asnow003.github.io/teams-solitaire/" },
          { label: "Source code", href: "https://github.com/asnow003/teams-solitaire" },
        ],
        images: [{ src: "/images/solitaire/solitaire_preview.png", alt: "Solitaire game preview" }],
      },
    ],
  },
  {
    slug: "klusters",
    label: "Klusters iOS App",
    short: "Klusters",
    summary:
      "This is a free iOS application for both iPhone and iPad that I use as a learning tool to keep me up to date with developing Apple apps.",
    code: "06-5590",
    color: "blue",
    image: "/images/home/home_klusters.png",
    sections: [
      {
        title: "About the App",
        body: [
          "Trying to keep up to date but you know...distractions of other projects. Create lists of items, tasks, collections, or whatever you can think of to help organize the world around you. Use the kluSters application to build a customized list of items with whatever data values you would like for each item by using the form-like builder. Include values like text, numbers, tags, images, colors, multiple selection, barcodes, and more. It's very dynamic giving you the ability to create a list of items with all the right information you would like to use to describe each item the way you want.",
          "Lists can be searched, grouped, filtered, synced, and exported. Search, sort, and filter within each of your custom collections to find and organize items the way you would like to see them. Using your Dropbox account, you can synchronize your data between devices. Export your items and images to Dropbox or iTunes in CSV format to be used in your favorite spreadsheet application or whatever you may choose. This has been a pet project of mine for a few years which started as an app I wanted to catalog some collectables of mine but couldn't find something that was customizable enough. Finally, getting it out there and hope you like it.",
        ],
        buttons: [{ label: "iOS App Store", href: "https://itunes.apple.com/us/app/klusters/id1244555430?mt=8" }],
        images: [
          { src: "/images/klusters/klusters.png", alt: "Klusters app screenshot 1" },
          { src: "/images/klusters/klusters1.png", alt: "Klusters app screenshot 2" },
          { src: "/images/klusters/klusters2.png", alt: "Klusters app screenshot 3" },
        ],
      },
    ],
  },
];

/** Entries that have a page on this site. */
export const pages = entries.filter((e) => !e.external);

export function entryHref(e: Entry) {
  return e.external ?? `/${e.slug}`;
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href) || href.endsWith(".pdf");
}
