export type User = {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
};

export const users: User[] = [
  {
    id: "1",
    name: "Ada Lovelace",
    role: "Mathematician",
    imageUrl: "/images/ada.webp",
  },
  {
    id: "2",
    name: "Alan Turing",
    role: "Cryptanalyst",
    imageUrl: "/images/alan.webp",
  },
  {
    id: "3",
    name: "Grace Hopper",
    role: "Rear Admiral",
    imageUrl: "/images/grace.webp",
  },
  {
    id: "4",
    name: "Linus Torvalds",
    role: "Kernel Wizard",
    imageUrl: "/images/linus.webp",
  },
  {
    id: "5",
    name: "Margaret Hamilton",
    role: "Apollo Engineer",
    imageUrl: "/images/margaret.webp",
  },
  {
    id: "6",
    name: "Dennis Ritchie",
    role: "C / Unix",
    imageUrl: "/images/dennis.webp",
  },
];
