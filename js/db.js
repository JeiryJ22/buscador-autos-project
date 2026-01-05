//Simula ser una base de datos
const autos = [
	{
		marca: 'BMW',
		modelo: 'Serie 3',
		year: 2020,
		precio: 30000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{ 
        marca: 'Audi', 
        modelo: 'A4', 
        year: 2020, 
        precio: 40000, 
        puertas: 4, 
        color: 'Negro', 
        transmision: 'automatico' 
    },
	{
		marca: 'Ford',
		modelo: 'Mustang',
		year: 2015,
		precio: 20000,
		puertas: 2,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{ 
        marca: 'Audi', 
        modelo: 'A6', 
        year: 2020, 
        precio: 35000, 
        puertas: 4, 
        color: 'Negro', 
        transmision: 'automatico' 
    },
	{
		marca: 'BMW',
		modelo: 'Serie 5',
		year: 2016,
		precio: 70000,
		puertas: 4,
		color: 'Rojo',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'Clase C',
		year: 2015,
		precio: 25000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{
		marca: 'Chevrolet',
		modelo: 'Camaro',
		year: 2018,
		precio: 60000,
		puertas: 2,
		color: 'Rojo',
		transmision: 'manual'
	},
	{ 
        marca: 'Ford', 
        modelo: 'Mustang', 
        year: 2019, 
        precio: 80000, 
        puertas: 2, 
        color: 'Rojo', 
        transmision: 'manual' 
    },
	{
		marca: 'Dodge',
		modelo: 'Challenger',
		year: 2020,
		precio: 40000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{ 
        marca: 'Audi', 
        modelo: 'A3', 
        year: 2017, 
        precio: 55000, 
        puertas: 2, 
        color: 'Negro', 
        transmision: 'manual' 
    },
	{
		marca: 'Dodge',
		modelo: 'Challenger',
		year: 2020,
		precio: 25000,
		puertas: 2,
		color: 'Rojo',
		transmision: 'manual'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'Clase C',
		year: 2018,
		precio: 45000,
		puertas: 4,
		color: 'Azul',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'Serie 5',
		year: 2019,
		precio: 90000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{ 
        marca: 'Ford', 
        modelo: 'Mustang', 
        year: 2017, 
        precio: 60000, 
        puertas: 2, 
        color: 'Negro', 
        transmision: 'manual' 
    },
	{
		marca: 'Dodge',
		modelo: 'Challenger',
		year: 2015,
		precio: 35000,
		puertas: 2,
		color: 'Azul',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'Serie 3',
		year: 2018,
		precio: 50000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'Serie 5',
		year: 2017,
		precio: 80000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'Clase C',
		year: 2018,
		precio: 40000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{ 
        marca: 'Audi', 
        modelo: 'A4', 
        year: 2016, 
        precio: 30000, 
        puertas: 4, 
        color: 'Azul', 
        transmision: 'automatico' 
    },
	{
		marca: 'Tesla',
		modelo: 'Model 3',
		year: 2021,
		precio: 45000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'Serie 3',
		year: 2021,
		precio: 48000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'Audi',
		modelo: 'A4',
		year: 2021,
		precio: 52000,
		puertas: 4,
		color: 'Gris',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'Clase C',
		year: 2021,
		precio: 55000,
		puertas: 4,
		color: 'Azul',
		transmision: 'automatico'
	},
	{
		marca: 'Ford',
		modelo: 'Mustang Mach-E',
		year: 2021,
		precio: 43000,
		puertas: 4,
		color: 'Rojo',
		transmision: 'automatico'
	},
	{
		marca: 'Tesla',
		modelo: 'Model Y',
		year: 2022,
		precio: 58000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'iX',
		year: 2022,
		precio: 85000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'Audi',
		modelo: 'e-tron GT',
		year: 2022,
		precio: 105000,
		puertas: 4,
		color: 'Gris',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'EQS',
		year: 2022,
		precio: 110000,
		puertas: 4,
		color: 'Plata',
		transmision: 'automatico'
	},
	{
		marca: 'Porsche',
		modelo: 'Taycan',
		year: 2022,
		precio: 87000,
		puertas: 4,
		color: 'Azul',
		transmision: 'automatico'
	},
	{
		marca: 'Chevrolet',
		modelo: 'Corvette C8',
		year: 2022,
		precio: 65000,
		puertas: 2,
		color: 'Rojo',
		transmision: 'automatico'
	},
	{
		marca: 'Tesla',
		modelo: 'Model S Plaid',
		year: 2023,
		precio: 135000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'M3',
		year: 2023,
		precio: 75000,
		puertas: 4,
		color: 'Azul',
		transmision: 'manual'
	},
	{
		marca: 'Audi',
		modelo: 'RS6 Avant',
		year: 2023,
		precio: 120000,
		puertas: 4,
		color: 'Gris',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'AMG GT',
		year: 2023,
		precio: 140000,
		puertas: 2,
		color: 'Amarillo',
		transmision: 'automatico'
	},
	{
		marca: 'Porsche',
		modelo: '911 Turbo',
		year: 2023,
		precio: 180000,
		puertas: 2,
		color: 'Rojo',
		transmision: 'automatico'
	},
	{
		marca: 'Ford',
		modelo: 'Bronco',
		year: 2023,
		precio: 38000,
		puertas: 4,
		color: 'Verde',
		transmision: 'automatico'
	},
	{
		marca: 'Dodge',
		modelo: 'Charger SRT',
		year: 2023,
		precio: 72000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'Tesla',
		modelo: 'Cybertruck',
		year: 2024,
		precio: 80000,
		puertas: 4,
		color: 'Plata',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'i4 M50',
		year: 2024,
		precio: 68000,
		puertas: 4,
		color: 'Azul',
		transmision: 'automatico'
	},
	{
		marca: 'Audi',
		modelo: 'Q8 e-tron',
		year: 2024,
		precio: 78000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'EQE SUV',
		year: 2024,
		precio: 82000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'Porsche',
		modelo: 'Macan EV',
		year: 2024,
		precio: 85000,
		puertas: 4,
		color: 'Rojo',
		transmision: 'automatico'
	},
	{
		marca: 'Chevrolet',
		modelo: 'Blazer EV',
		year: 2024,
		precio: 48000,
		puertas: 4,
		color: 'Azul',
		transmision: 'automatico'
	},
	{
		marca: 'Ford',
		modelo: 'F-150 Lightning',
		year: 2024,
		precio: 55000,
		puertas: 4,
		color: 'Gris',
		transmision: 'automatico'
	},
	{
		marca: 'Tesla',
		modelo: 'Roadster',
		year: 2025,
		precio: 200000,
		puertas: 2,
		color: 'Rojo',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'iX M60',
		year: 2025,
		precio: 112000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'Audi',
		modelo: 'A6 e-tron',
		year: 2025,
		precio: 75000,
		puertas: 4,
		color: 'Plata',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'EQG',
		year: 2025,
		precio: 125000,
		puertas: 4,
		color: 'Verde',
		transmision: 'automatico'
	},
	{
		marca: 'Porsche',
		modelo: 'Cayenne Turbo E-Hybrid',
		year: 2025,
		precio: 145000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{
		marca: 'Lamborghini',
		modelo: 'Revuelto',
		year: 2025,
		precio: 600000,
		puertas: 2,
		color: 'Amarillo',
		transmision: 'automatico'
	},
	{
		marca: 'Tesla',
		modelo: 'Model 2',
		year: 2026,
		precio: 25000,
		puertas: 4,
		color: 'Blanco',
		transmision: 'automatico'
	},
	{
		marca: 'BMW',
		modelo: 'i7 M70',
		year: 2026,
		precio: 145000,
		puertas: 4,
		color: 'Azul',
		transmision: 'automatico'
	},
	{
		marca: 'Audi',
		modelo: 'Q6 e-tron',
		year: 2026,
		precio: 72000,
		puertas: 4,
		color: 'Gris',
		transmision: 'automatico'
	},
	{
		marca: 'Mercedes Benz',
		modelo: 'Vision EQXX',
		year: 2026,
		precio: 95000,
		puertas: 4,
		color: 'Plata',
		transmision: 'automatico'
	},
	{
		marca: 'Porsche',
		modelo: '718 EV',
		year: 2026,
		precio: 88000,
		puertas: 2,
		color: 'Negro',
		transmision: 'automatico'
	},
	{
		marca: 'Ferrari',
		modelo: 'Purosangue',
		year: 2026,
		precio: 400000,
		puertas: 4,
		color: 'Rojo',
		transmision: 'automatico'
	},
	{
		marca: 'Chevrolet',
		modelo: 'Silverado EV',
		year: 2026,
		precio: 42000,
		puertas: 4,
		color: 'Negro',
		transmision: 'automatico'
	}
];