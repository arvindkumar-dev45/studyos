import { Goal } from "../../types/goal";

export const goals: Goal[] = [
  {
    id: "1",
    title: "Java Developer",
    description: "Become a Java Developer",

    isPrimary: true,

    progress: 35,

    createdAt: new Date(),
  },

  {
    id: "2",
    title: "English Speaking",
    description: "Improve communication skills",

    isPrimary: false,

    progress: 60,

    createdAt: new Date(),
  },

  {
    id: "3",
    title: "Gym",
    description: "Fitness and health",

    isPrimary: false,

    progress: 20,

    createdAt: new Date(),
  },
];