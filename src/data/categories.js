import fitness from "../assets/categories/fitness.jpg";
import crossfit from "../assets/categories/crossfit.jpg";
import powerlifting from "../assets/categories/powerlifting.jpg";
import weightlifting from "../assets/categories/weightlifting.jpg";
import yoga from "../assets/categories/yoga.jpg";
import accessories from "../assets/categories/accessories.jpg";

export const categoryNames = {
  fitness: "Фитнес",
  crossfit: "Кроссфит",
  powerlifting: "Пауэрлифтинг",
  weightlifting: "Тяжёлая атлетика",
  yoga: "Йога",
  accessories: "Аксессуары",
};

const categories = [
  {
    name: categoryNames.fitness,
    image: fitness,
  },
  {
    name: categoryNames.crossfit,
    image: crossfit,
  },
  {
    name: categoryNames.powerlifting,
    image: powerlifting,
  },
  {
    name: categoryNames.weightlifting,
    image: weightlifting,
  },
  {
    name: categoryNames.yoga,
    image: yoga,
  },
  {
    name: categoryNames.accessories,
    image: accessories,
  },
];

export default categories;
