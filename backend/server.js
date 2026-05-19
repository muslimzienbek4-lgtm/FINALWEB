
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// 🔥 ДАННЫЕ (один раз объявляем)
const cars = [
  {
    id: 'tesla-model-3',
    name: 'Tesla Model 3',
    type: 'electric',
    typeLabel: 'Electric',
    year: 2022,
    km: '25,000 km',
    price: '31,900',
    image: 'img/tesla3.webp'
  },
  {
    id: 'teslay',
    name: 'Tesla Model Y',
    type: 'electric',
    typeLabel: 'SUV',
    year: 2021,
    km: '45,000 km',
    price: '25,500',
    image: 'img/teslay.webp'
  },
  {
    id: 'taycan',
    name: 'Porche Taycan',
    type: 'electric',
    typeLabel: 'Sedan',
    year: 2019,
    km: '75,000 km',
    price: '19,900',
    image: 'img/taycan.webp'
  },
  {
    id: 'gle',
    name: 'Mercedes-Benz GLE',
    type: 'suv',
    typeLabel: 'SUV',
    year: 2021,
    km: '45,000 km',
    price: '25,500',
    image: 'img/gle.jpg'
  },
  {
    id: 'x5',
    name: 'BMW X5',
    type: 'suv',
    typeLabel: 'SUV',
    year: 2021,
    km: '45,000 km',
    price: '25,500',
    image: 'img/x5.webp'
  },
  {
    id: 'q7',
    name: 'Audi Q7',
    type: 'suv',
    typeLabel: 'SUV',
    year: 2021,
    km: '45,000 km',
    price: '25,500',
    image: 'img/q7.webp'
  },
  {
    id: 'gt',
    name: 'Mercedes-Benz AMG GT',
    type: 'sedan',
    typeLabel: 'Sedan',
    year: 2021,
    km: '45,000 km',
    price: '25,500',
    image: 'img/amggt.webp'
  },
  {
    id: 'm5',
    name: 'BMW M5',
    type: 'sedan',
    typeLabel: 'Sedan',
    year: 2021,
    km: '45,000 km',
    price: '25,500',
    image: 'img/m5.webp'
  },
  {
    id: 'camry',
    name: 'Toyota Camry',
    type: 'sedan',
    typeLabel: 'Sedan',
    year: 2021,
    km: '45,000 km',
    price: '25,500',
    image: 'img/camry.webp'
  }
];

// 🟢 ROOT
app.get('/', (req, res) => {
  res.send('Backend is running');
});

// 🟢 ВСЕ МАШИНЫ
app.get('/api/cars', (req, res) => {
  res.json(cars);
});

// 🟢 ОДНА МАШИНА (для details)
app.get('/api/cars/:id', (req, res) => {
  const car = cars.find(c => c.id === req.params.id);

  if (!car) {
    return res.status(404).json({ message: 'Car not found' });
  }

  res.json(car);
});

// 🚀 ЗАПУСК
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});