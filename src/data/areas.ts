export type Area = {
  slug: string;
  name: string;
  tag: string;
  line: string;
  intro: string;
  justin?: boolean;
};

export const areas: Area[] = [
  {
    slug: 'kissimmee',
    name: 'Kissimmee',
    tag: 'Justin’s hometown',
    line: 'Where Justin grew up. Lakefront living and family neighborhoods.',
    intro: 'Justin was born here and went to school in Kissimmee and St. Cloud. Lakefront living on Lake Toho and established family neighborhoods.',
    justin: true,
  },
  {
    slug: 'st-cloud',
    name: 'St. Cloud',
    tag: 'East Lake Toho',
    line: 'Small-town feel on the shore of East Lake Toho.',
    intro: 'A small-town feel on the south shore of East Lake Toho. Justin went to school here too, and many of our clients’ homes are here.',
  },
  {
    slug: 'orlando',
    name: 'Orlando',
    tag: 'The city',
    line: 'City neighborhoods, parks and an easy airport run.',
    intro: 'City neighborhoods, lakes on every other block, parks, and an easy run to the airport.',
  },
  {
    slug: 'lake-nona',
    name: 'Lake Nona',
    tag: 'Newer communities',
    line: 'Newer master-planned communities by Medical City.',
    intro: 'Newer master-planned communities built around Medical City.',
  },
  {
    slug: 'winter-garden',
    name: 'Winter Garden',
    tag: 'Historic downtown',
    line: 'A walkable historic downtown on the West Orange Trail.',
    intro: 'A walkable historic downtown on the West Orange Trail, just south of Lake Apopka.',
  },
  {
    slug: 'clermont',
    name: 'Clermont',
    tag: 'Hills and lakes',
    line: 'Rolling hills and chain-of-lakes living.',
    intro: 'Rolling hills — rare in Florida — and chain-of-lakes living around Lake Minneola.',
  },
];
