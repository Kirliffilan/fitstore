import dumbbells from "../assets/products/dumbbells.jpg";
import barbell from "../assets/products/barbell.jpg";
import expander from "../assets/products/expander.jpg";
import mat from "../assets/products/mat.jpg";
import bench from "../assets/products/bench.jpg";
import kettlebell from "../assets/products/kettlebell.jpg";
import rope from "../assets/products/rope.jpg";
import gloves from "../assets/products/gloves.jpg";
import belt from "../assets/products/belt.jpg";
import roller from "../assets/products/roller.jpg";
import plates from "../assets/products/plates.jpg";
import treadmill from "../assets/products/treadmill.jpg";
import bike from "../assets/products/bike.jpg";
import pullup from "../assets/products/pullup.jpg";

import { categoryNames } from "./categories";

const products = [
  {
    id: 1,
    name: "Гантели, 3 кг",
    price: 3000,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness, categoryNames.crossfit],
    description:
      "Гантели для домашних тренировок и поддержания физической формы",
    image: dumbbells,
    specifications: [
      "Вес: 3 кг",
      "Количество: 2 шт.",
      "Материал: чугун",
      "Покрытие: неопрен",
      "Назначение: фитнес и домашние тренировки",
    ],
  },

  {
    id: 2,
    name: "Олимпийская штанга, 20 кг",
    price: 12000,
    mainCategory: categoryNames.weightlifting,
    categories: [categoryNames.weightlifting, categoryNames.powerlifting],
    description: "Профессиональная штанга для силовых тренировок",
    image: barbell,
    specifications: [
      "Вес грифа: 20 кг",
      "Количество: 1 шт.",
      "Длина: 220 см",
      "Материал: сталь",
      "Максимальная нагрузка: 300 кг",
    ],
  },

  {
    id: 3,
    name: "Коврик для фитнеса",
    price: 1500,
    mainCategory: categoryNames.yoga,
    categories: [categoryNames.yoga, categoryNames.fitness],
    description: "Нескользящий коврик для тренировок, растяжки и йоги",
    image: mat,
    specifications: [
      "Размер: 180 × 60 см",
      "Количество: 1 шт.",
      "Толщина: 8 мм",
      "Материал: EVA",
      "Поверхность: противоскользящая",
    ],
  },

  {
    id: 4,
    name: "Эспандер кистевой 25 кг",
    price: 700,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.fitness],
    description: "Тренажёр для развития силы кистей и предплечий",
    image: expander,
    specifications: [
      "Сопротивление: 25 кг",
      "Количество: 1 шт.",
      "Материал: силикон и пластик",
      "Размер: компактный",
      "Назначение: тренировка кистей",
    ],
  },

  {
    id: 5,
    name: "Гиря 16 кг",
    price: 2500,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.weightlifting],
    description: "Чугунная гиря для силовых и функциональных тренировок",
    image: kettlebell,
    specifications: [
      "Вес: 16 кг",
      "Количество: 1 шт.",
      "Материал: чугун",
      "Покрытие: порошковая краска",
      "Назначение: силовые тренировки",
    ],
  },

  {
    id: 6,
    name: "Скамья для жима",
    price: 8500,
    mainCategory: categoryNames.powerlifting,
    categories: [categoryNames.powerlifting, categoryNames.weightlifting],
    description: "Регулируемая скамья для жима и силовых тренировок",
    image: bench,
    specifications: [
      "Количество: 1 шт.",
      "Материал: стальная рама",
      "Регулировка угла наклона",
      "Максимальная нагрузка: 200 кг",
      "Назначение: силовые тренировки",
    ],
  },

  {
    id: 7,
    name: "Скакалка скоростная",
    price: 900,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.fitness],
    description: "Скоростная скакалка для кардио и функциональных тренировок",
    image: rope,
    specifications: [
      "Количество: 1 шт.",
      "Длина: 3 м",
      "Материал: стальной трос",
      "Ручки: пластиковые",
      "Назначение: кардио тренировки",
    ],
  },

  {
    id: 8,
    name: "Перчатки для тренировок",
    price: 1800,
    mainCategory: categoryNames.accessories,
    categories: [categoryNames.accessories, categoryNames.fitness],
    description: "Перчатки для защиты рук во время тренировок",
    image: gloves,
    specifications: [
      "Количество: 1 пара",
      "Материал: кожа и текстиль",
      "Размеры: S-XL",
      "Фиксация запястья",
      "Назначение: защита рук",
    ],
  },
  {
    id: 9,
    name: "Пояс атлетический",
    price: 3000,
    mainCategory: categoryNames.accessories,
    categories: [
      categoryNames.accessories,
      categoryNames.powerlifting,
      categoryNames.weightlifting,
    ],
    description: "Пояс для поддержки спины при больших нагрузках",
    image: belt,
    specifications: [
      "Количество: 1 шт.",
      "Материал: натуральная кожа",
      "Ширина: 10 см",
      "Регулируемая застёжка",
      "Назначение: силовые тренировки",
    ],
  },

  {
    id: 10,
    name: "Ролик для пресса",
    price: 1200,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness, categoryNames.crossfit],
    description: "Тренажёр для мышц пресса и корпуса",
    image: roller,
    specifications: [
      "Количество: 1 шт.",
      "Материал: пластик и резина",
      "Количество колёс: 2 шт.",
      "Ручки с противоскользящим покрытием",
      "Назначение: домашние тренировки",
    ],
  },

  {
    id: 11,
    name: "Блин для штанги 10 кг",
    price: 1800,
    mainCategory: categoryNames.weightlifting,
    categories: [categoryNames.weightlifting, categoryNames.powerlifting],
    description: "Чугунный Блин для тренировок со штангой",
    image: plates,
    specifications: [
      "Вес: 10 кг",
      "Количество: 1 шт.",
      "Материал: чугун",
      "Диаметр отверстия: 26 мм",
      "Подходит для стандартных грифов",
    ],
  },

  {
    id: 12,
    name: "Комплект Блинов для штанги 20 кг",
    price: 3500,
    mainCategory: categoryNames.powerlifting,
    categories: [categoryNames.powerlifting, categoryNames.weightlifting],
    description: "Набор блинов для силовых тренировок",
    image: plates,
    specifications: [
      "Вес комплекта: 20 кг",
      "Количество: 2 шт.",
      "Материал: сталь",
      "Диаметр отверстия: 50 мм",
      "Совместимость: олимпийский гриф",
    ],
  },

  {
    id: 13,
    name: "Беговая дорожка",
    price: 45000,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness],
    description: "Электрическая беговая дорожка для домашних тренировок",
    image: treadmill,
    specifications: [
      "Количество: 1 шт.",
      "Мощность двигателя: 2 л.с.",
      "Максимальная скорость: 16 км/ч",
      "Максимальный вес пользователя: 120 кг",
      "Дисплей: скорость, время, калории",
    ],
  },

  {
    id: 14,
    name: "Велотренажёр",
    price: 18000,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness],
    description: "Компактный кардиотренажёр для дома",
    image: bike,
    specifications: [
      "Количество: 1 шт.",
      "Тип нагрузки: магнитная",
      "Регулировка сопротивления",
      "Максимальный вес пользователя: 110 кг",
      "Регулировка сиденья",
    ],
  },

  {
    id: 15,
    name: "Турник настенный",
    price: 4000,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.fitness],
    description: "Настенный турник для домашних тренировок",
    image: pullup,
    specifications: [
      "Количество: 1 шт.",
      "Материал: сталь",
      "Максимальная нагрузка: 150 кг",
      "Тип крепления: настенное",
      "Количество хватов: несколько вариантов",
    ],
  },

  {
    id: 16,
    name: "Олимпийский Блин 15 кг",
    price: 2700,
    mainCategory: categoryNames.weightlifting,
    categories: [categoryNames.weightlifting, categoryNames.powerlifting],
    description: "Блин для тренировок со штангой",
    image: plates,
    specifications: [
      "Вес: 15 кг",
      "Количество: 1 шт.",
      "Материал: чугун",
      "Диаметр отверстия: 50 мм",
      "Совместимость: олимпийский гриф",
    ],
  },

  {
    id: 17,
    name: "Олимпийский гриф 15 кг",
    price: 9000,
    mainCategory: categoryNames.weightlifting,
    categories: [categoryNames.weightlifting, categoryNames.powerlifting],
    description: "Гриф для силовых тренировок и тяжёлой атлетики",
    image: barbell,
    specifications: [
      "Вес: 15 кг",
      "Количество: 1 шт.",
      "Материал: сталь",
      "Длина: 200 см",
      "Максимальная нагрузка: 200 кг",
    ],
  },

  {
    id: 18,
    name: "Регулируемая скамья",
    price: 10000,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness, categoryNames.powerlifting],
    description: "Универсальная скамья для домашних тренировок",
    image: bench,
    specifications: [
      "Количество: 1 шт.",
      "Материал: сталь",
      "Регулировка угла наклона",
      "Максимальная нагрузка: 250 кг",
      "Назначение: силовые тренировки",
    ],
  },

  {
    id: 19,
    name: "Гиря 24 кг",
    price: 4000,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.weightlifting],
    description: "Тяжёлая гиря для функциональных тренировок",
    image: kettlebell,
    specifications: [
      "Вес: 24 кг",
      "Количество: 1 шт.",
      "Материал: чугун",
      "Покрытие: порошковая краска",
      "Назначение: силовые тренировки",
    ],
  },

  {
    id: 20,
    name: "Эспандер силовой",
    price: 1200,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.fitness],
    description: "Эспандер для функциональных тренировок",
    image: expander,
    specifications: [
      "Сопротивление: 40 кг",
      "Количество: 1 шт.",
      "Материал: силикон",
      "Компактный размер",
      "Назначение: развитие силы",
    ],
  },

  {
    id: 21,
    name: "Набор гантелей",
    price: 6000,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness, categoryNames.crossfit],
    description: "Комплект гантелей для домашних тренировок",
    image: dumbbells,
    specifications: [
      "Количество: 2 шт.",
      "Вес комплекта: 10 кг",
      "Материал: чугун",
      "Покрытие: неопрен",
      "Назначение: домашний фитнес",
    ],
  },

  {
    id: 22,
    name: "Бинты для запястий",
    price: 800,
    mainCategory: categoryNames.accessories,
    categories: [categoryNames.accessories, categoryNames.powerlifting],
    description: "Аксессуар для поддержки запястий во время тренировок",
    image: gloves,
    specifications: [
      "Количество: 1 пара",
      "Материал: текстиль",
      "Размер: универсальный",
      "Фиксация запястья",
      "Назначение: силовые тренировки",
    ],
  },

  {
    id: 23,
    name: "Силовой пояс профессиональный",
    price: 4500,
    mainCategory: categoryNames.accessories,
    categories: [categoryNames.accessories, categoryNames.powerlifting],
    description: "Пояс для тяжёлых силовых нагрузок",
    image: belt,
    specifications: [
      "Количество: 1 шт.",
      "Материал: кожа",
      "Ширина: 10 см",
      "Регулировка размера",
      "Назначение: пауэрлифтинг",
    ],
  },

  {
    id: 24,
    name: "Турник многофункциональный",
    price: 5500,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.fitness],
    description: "Турник для домашних тренировок",
    image: pullup,
    specifications: [
      "Количество: 1 шт.",
      "Материал: сталь",
      "Максимальная нагрузка: 150 кг",
      "Несколько хватов",
      "Настенное крепление",
    ],
  },

  {
    id: 25,
    name: "Массажный ролик Pro",
    price: 1800,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness, categoryNames.yoga],
    description: "Массажный ролик для восстановления мышц после тренировок",
    image: roller,
    specifications: [
      "Количество: 1 шт.",
      "Материал: пластик и резина",
      "Размер: компактный",
      "Назначение: реабилитация и релакс",
      "Подходит для дома и зала",
    ],
  },

  {
    id: 26,
    name: "Набор эспандеров",
    price: 2400,
    mainCategory: categoryNames.crossfit,
    categories: [categoryNames.crossfit, categoryNames.fitness],
    description: "Комплект эспандеров для силовых и функциональных тренировок",
    image: expander,
    specifications: [
      "Количество: 3 шт.",
      "Сопротивление: до 30 кг",
      "Материал: латекс и пластик",
      "Компактный набор",
      "Назначение: силовые тренировки",
    ],
  },

  {
    id: 27,
    name: "Коврик для йоги Premium",
    price: 2200,
    mainCategory: categoryNames.yoga,
    categories: [categoryNames.yoga, categoryNames.fitness],
    description: "Удобный коврик для йоги, растяжки и медитации",
    image: mat,
    specifications: [
      "Размер: 185 × 65 см",
      "Количество: 1 шт.",
      "Толщина: 10 мм",
      "Материал: EVA",
      "Противоскользящая поверхность",
    ],
  },

  {
    id: 28,
    name: "Набор блинов 25 кг",
    price: 4200,
    mainCategory: categoryNames.weightlifting,
    categories: [categoryNames.weightlifting, categoryNames.powerlifting],
    description: "Набор блинов для силовых тренировок и пауэрлифтинга",
    image: plates,
    specifications: [
      "Вес комплекта: 25 кг",
      "Количество: 2 шт.",
      "Материал: чугун",
      "Диаметр отверстия: 50 мм",
      "Совместимость: олимпийский гриф",
    ],
  },

  {
    id: 29,
    name: "Набор гантелей 12 кг",
    price: 5200,
    mainCategory: categoryNames.fitness,
    categories: [categoryNames.fitness, categoryNames.crossfit],
    description: "Комплект гантелей для силовых и кардио тренировок",
    image: dumbbells,
    specifications: [
      "Вес комплекта: 12 кг",
      "Количество: 2 шт.",
      "Материал: чугун",
      "Покрытие: неопрен",
      "Назначение: тренировки дома и в зале",
    ],
  },

  {
    id: 30,
    name: "Пояс для приседаний",
    price: 3500,
    mainCategory: categoryNames.accessories,
    categories: [categoryNames.accessories, categoryNames.powerlifting],
    description: "Пояс для поддержки поясницы при тяжелых нагрузках",
    image: belt,
    specifications: [
      "Количество: 1 шт.",
      "Материал: натуральная кожа",
      "Ширина: 10 см",
      "Регулировка размера",
      "Назначение: пауэрлифтинг",
    ],
  },
];

export default products;
