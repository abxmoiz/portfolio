export interface Photo {
  src: string;
  alt: string;
  caption: string;
}

export interface Place {
  id: string;
  country: string;
  /** Country name as used in the map data */
  mapName: string;
  role: string;
  line: string;
  photos: Photo[];
}

const p = (name: string, caption: string, alt: string): Photo => ({ src: `/life/${name}.webp`, caption, alt });

export const PLACES: Place[] = [
  {
    id: "pakistan",
    country: "Pakistan",
    mapName: "Pakistan",
    role: "Where it started",
    line: "Born and raised here. I started freelancing at 17 and completed my B.S. in Computer Science in Islamabad.",
    photos: [p("pakistan-mountains", "Up in the mountains", "Abdul resting on a rock above a green mountain valley")],
  },
  {
    id: "germany",
    country: "Germany",
    mapName: "Germany",
    role: "Home now",
    line: "M.Sc. Computer Science at the University of Bonn, and software engineering at Premergency.",
    photos: [
      p("bonn", "University of Bonn", "Abdul on the lawn in front of the University of Bonn main building"),
      p("cologne", "Cologne Cathedral by night", "Abdul in front of Cologne Cathedral at night"),
      p("rhine", "On the Rhine", "Abdul on a boat on the Rhine with a wooded hill behind"),
      p("frankfurt", "Frankfurt skyline", "Abdul on a balcony with the Frankfurt high-rises behind"),
    ],
  },
  {
    id: "france",
    country: "France",
    mapName: "France",
    role: "Visited",
    line: "City lights in Paris and cold water on the coast.",
    photos: [
      p("paris", "Paris, from the Seine", "Abdul on a boat with the lit Eiffel Tower behind"),
      p("french-coast", "On the coast", "Abdul standing in the sea"),
    ],
  },
  {
    id: "netherlands",
    country: "Netherlands",
    mapName: "Netherlands",
    role: "Visited",
    line: "Canals, bridges and very good stroopwafels.",
    photos: [
      p("amsterdam", "Dam Square, Amsterdam", "Abdul on Dam Square in front of the Royal Palace"),
      p("rotterdam", "Erasmus Bridge, Rotterdam", "Abdul sitting by the river facing the Erasmus Bridge"),
    ],
  },
  {
    id: "belgium",
    country: "Belgium",
    mapName: "Belgium",
    role: "Visited",
    line: "An afternoon on the Grand-Place.",
    photos: [p("brussels", "Grand-Place, Brussels", "Abdul in front of the Brussels Town Hall")],
  },
  {
    id: "luxembourg",
    country: "Luxembourg",
    mapName: "Luxembourg",
    role: "Visited",
    line: "Old stone in the city, waterfalls in the forest.",
    photos: [
      p("luxembourg-waterfall", "Forest waterfall", "Abdul sitting by a waterfall under a stone bridge"),
      p("luxembourg-city", "Luxembourg City", "Abdul in front of a historic building with a clock tower"),
    ],
  },
  {
    id: "poland",
    country: "Poland",
    mapName: "Poland",
    role: "Visited",
    line: "Hilltop views and a lot of sky.",
    photos: [
      p("poland-flag", "At the summit", "Abdul with open arms on a hilltop next to the Polish flag"),
      p("poland-view", "Looking further", "Abdul looking through a viewing telescope over forested hills"),
    ],
  },
  {
    id: "sweden",
    country: "Sweden",
    mapName: "Sweden",
    role: "Visited",
    line: "Up north.",
    photos: [],
  },
];
