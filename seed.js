require('dotenv').config();
const mongoose = require('mongoose');
const Variety = require('./models/Variety');

const data = [
  { name: 'Подолянка', crop: 'Пшениця озима', originator: 'МІП, Україна', registeredYear: 2005,
    description: 'Інтенсивний сорт, добра зимостійкість.',
    characteristics: { ripeningDays: 280, yieldTonsPerHa: 8.5, heightCm: 95, frostResistance: 4, droughtResistance: 3, diseaseResistance: ['іржа', 'борошниста роса'] },
    zones: ['Forest-Steppe', 'Polissya'] },
  { name: 'Лісова пісня', crop: 'Пшениця озима', originator: 'Селекційний центр', registeredYear: 2012,
    description: 'Високоякісне зерно, придатний для переробки.',
    characteristics: { ripeningDays: 285, yieldTonsPerHa: 9.0, heightCm: 90, frostResistance: 4, droughtResistance: 4, diseaseResistance: ['септоріоз'] },
    zones: ['Forest-Steppe', 'Steppe'] },
  { name: 'Дніпровський 178', crop: 'Кукурудза', originator: 'ІЗ НААН', registeredYear: 2010,
    description: 'Середньостиглий гібрид зернового напряму.',
    characteristics: { ripeningDays: 125, yieldTonsPerHa: 10.5, heightCm: 260, frostResistance: 2, droughtResistance: 4, diseaseResistance: ['пухирчаста сажка'] },
    zones: ['Steppe', 'South'] },
  { name: 'Слобожанський', crop: 'Соняшник', originator: 'ІР НААН', registeredYear: 2015,
    description: 'Висока олійність, стійкий до вовчка.',
    characteristics: { ripeningDays: 110, yieldTonsPerHa: 3.8, heightCm: 170, frostResistance: 2, droughtResistance: 5, diseaseResistance: ['вовчок', 'фомопсис'] },
    zones: ['Steppe', 'South', 'Forest-Steppe'] },
  { name: 'Кобза', crop: 'Томат', originator: 'ІО НААН', registeredYear: 2018,
    description: 'Детермінантний сорт для відкритого ґрунту.',
    characteristics: { ripeningDays: 100, yieldTonsPerHa: 60, heightCm: 70, frostResistance: 1, droughtResistance: 3, diseaseResistance: ['фітофтороз'] },
    zones: ['Forest-Steppe', 'South'] }
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/plant_varieties');
  await Variety.deleteMany({});
  await Variety.insertMany(data);
  console.log(`Додано ${data.length} сортів`);
  await mongoose.disconnect();
})();
