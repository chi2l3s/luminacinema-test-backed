import * as dotenv from 'dotenv'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

import { categories } from './drizzle/schema/categories.schema'
import { movies } from './drizzle/schema/movies.schema'

const CATEGORIES = [
	{ title: 'Классика', slug: 'classic' },
	{ title: 'Комедия', slug: 'comedy' },
	{ title: 'Драма', slug: 'drama' },
	{ title: 'Боевик', slug: 'action' },
	{ title: 'Фантастика', slug: 'sci-fi' },
	{ title: 'Ужасы', slug: 'horror' },
	{ title: 'Романс', slug: 'romance' },
	{ title: 'Триллер', slug: 'thriller' },
	{ title: 'Анимация', slug: 'animation' },
	{ title: 'Приключения', slug: 'adventure' }
]

const MOVIES = [
	// Классика
	{
		title: 'Крёстный отец',
		slug: 'the-godfather',
		description:
			'Криминальная сага о нью‑йоркской сицилийской мафиозной семье Корлеоне в 1945–1955 годах и превращении Майкла Корлеоне из скромного сына в нового дона',
		poster: '/posters/the-godfather.webp',
		banner: '/banners/the-godfather.webp',
		duration: 175,
		releaseDate: null,
		releaseYear: 1972,
		ratingAge: 16,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Касабланка',
		slug: 'casablanca',
		description:
			'Голливудская романтическая драма о владельце ночного клуба, который в начале Второй мировой войны помогает бывшей возлюбленной и её мужу бежать от нацистов',
		poster: '/posters/casablanca.webp',
		banner: '/banners/casablanca.webp',
		duration: 102,
		releaseDate: null,
		releaseYear: 1942,
		ratingAge: 12,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Гражданин Кейн',
		slug: 'citizen-kane',
		description:
			'Драматический фильм, вольно основанный на судьбе медиа‑магната Чарльза Фостера Кейна и исследующий темы власти и одиночества',
		poster: '/posters/citizen-kane.webp',
		banner: '/banners/citizen-kane.webp',
		duration: 119,
		releaseDate: null,
		releaseYear: 1941,
		ratingAge: 12,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Унесённые ветром',
		slug: 'gone-with-the-wind',
		description:
			'Историческая мелодрама о судьбе Скарлетт О’Хары на фоне Гражданской войны в США и периода Реконструкции',
		poster: '/posters/gone-with-the-wind.webp',
		banner: '/banners/gone-with-the-wind.webp',
		duration: 238,
		releaseDate: null,
		releaseYear: 1939,
		ratingAge: 12,
		country: 'США',
		category: 'classic'
	},

	// Комедия
	{
		title: 'В джазе только девушки',
		slug: 'some-like-it-hot',
		description:
			'Музыкальная комедия о двух музыкантах времён сухого закона, которые переодеваются в женщин, чтобы скрыться от гангстеров',
		poster: '/posters/some-like-it-hot.webp',
		banner: '/banners/some-like-it-hot.webp',
		duration: 119,
		releaseDate: null,
		releaseYear: 1959,
		ratingAge: 12,
		country: 'США',
		category: 'comedy'
	},
	{
		title: 'Большой Лебовски',
		slug: 'the-big-lebowski',
		description:
			'Культовый фильм братьев Коэн о беззаботном "Чуваке", которого ошибочно принимают за однофамильца‑миллионера и втягивают в запутанную криминальную историю',
		poster: '/posters/the-big-lebowski.webp',
		banner: '/banners/the-big-lebowski.webp',
		duration: 117,
		releaseDate: null,
		releaseYear: 1998,
		ratingAge: 16,
		country: 'США',
		category: 'comedy'
	},
	{
		title: 'День сурка',
		slug: 'groundhog-day',
		description:
			'Фантастическая комедия о телеметеорологе, который бесконечно переживает одно и то же 2 февраля и должен измениться, чтобы разорвать временную петлю',
		poster: '/posters/groundhog-day.webp',
		banner: '/banners/groundhog-day.webp',
		duration: 101,
		releaseDate: null,
		releaseYear: 1993,
		ratingAge: 12,
		country: 'США',
		category: 'comedy'
	},
	{
		title: 'Назад в будущее',
		slug: 'back-to-the-future',
		description:
			'Научно‑фантастическая комедия об американском подростке Марти МакФлае, который попадает из 1985 года в 1955‑й и невольно вмешивается в знакомство собственных родителей',
		poster: '/posters/back-to-the-future.webp',
		banner: '/banners/back-to-the-future.webp',
		duration: 116,
		releaseDate: null,
		releaseYear: 1985,
		ratingAge: 12,
		country: 'США',
		category: 'comedy'
	},

	// Драма
	{
		title: 'Побег из Шоушенка',
		slug: 'the-shawshank-redemption',
		description:
			'История о банкире Энди Дюфрейне, приговорённом к пожизненному сроку в тюрьме Шоушенк, который дружит с заключённым Рэдом и постепенно готовит побег',
		poster: '/posters/the-shawshank-redemption.webp',
		banner: '/banners/the-shawshank-redemption.webp',
		duration: 142,
		releaseDate: null,
		releaseYear: 1994,
		ratingAge: 16,
		country: 'США',
		category: 'drama'
	},
	{
		title: 'Форрест Гамп',
		slug: 'forrest-gump',
		description:
			'Комедийно‑драматическая история о простом добродушном человеке, невольно становящемся участником ключевых событий в истории США',
		poster: '/posters/forrest-gump.webp',
		banner: '/banners/forrest-gump.webp',
		duration: 142,
		releaseDate: null,
		releaseYear: 1994,
		ratingAge: 12,
		country: 'США',
		category: 'drama'
	},
	{
		title: 'Бойцовский клуб',
		slug: 'fight-club',
		description:
			'Психологический триллер о безымянном клерке, который вместе с харизматичным Тайлером Дёрденом создаёт подпольный бойцовский клуб и бросает вызов потребительскому обществу',
		poster: '/posters/fight-club.webp',
		banner: '/banners/fight-club.webp',
		duration: 139,
		releaseDate: null,
		releaseYear: 1999,
		ratingAge: 18,
		country: 'США',
		category: 'drama'
	},
	{
		title: 'Красота по‑американски',
		slug: 'american-beauty',
		description:
			'Чёрная комедия о кризисе среднего возраста: рекламный менеджер Лестер Бернэм решает изменить свою жизнь и влюбляется в подругу дочери',
		poster: '/posters/american-beauty.webp',
		banner: '/banners/american-beauty.webp',
		duration: 122,
		releaseDate: null,
		releaseYear: 1999,
		ratingAge: 18,
		country: 'США',
		category: 'drama'
	},

	// Боевик
	{
		title: 'Крепкий орешек',
		slug: 'die-hard',
		description:
			'Боевик о нью‑йоркском полицейском Джоне МакКлейне, который во время рождественской вечеринки в Лос‑Анджелесе в одиночку противостоит террористам, захватившим небоскрёб',
		poster: '/posters/die-hard.webp',
		banner: '/banners/die-hard.webp',
		duration: 132,
		releaseDate: null,
		releaseYear: 1988,
		ratingAge: 16,
		country: 'США',
		category: 'action'
	},
	{
		title: 'Безумный Макс: Дорога ярости',
		slug: 'mad-max-fury-road',
		description:
			'Постапокалиптический боевик, где Макс и императрица Фуриоса спасают беглянок, уводя их через пустыню от тирана Бессмертного Джо',
		poster: '/posters/mad-max-fury-road.webp',
		banner: '/banners/mad-max-fury-road.webp',
		duration: 120,
		releaseDate: null,
		releaseYear: 2015,
		ratingAge: 16,
		country: 'Австралия, США',
		category: 'action'
	},
	{
		title: 'Терминатор 2: Судный день',
		slug: 'terminator-2-judgment-day',
		description:
			'Фантастический боевик, где Скайнет посылает терминатора, чтобы убить юного Джона Коннора, а сопротивление отправляет перепрограммированного робота на его защиту',
		poster: '/posters/terminator-2-judgment-day.webp',
		banner: '/banners/terminator-2-judgment-day.webp',
		duration: 137,
		releaseDate: null,
		releaseYear: 1991,
		ratingAge: 16,
		country: 'США',
		category: 'action'
	},
	{
		title: 'Тёмный рыцарь',
		slug: 'the-dark-knight',
		description:
			'Супергеройский фильм о Бэтмене, который вместе с комиссаром Гордоном и прокурором Харви Дентом пытается остановить преступность в Готэме, сталкиваясь с хаосом, сеянным Джокером',
		poster: '/posters/the-dark-knight.webp',
		banner: '/banners/the-dark-knight.webp',
		duration: 152,
		releaseDate: null,
		releaseYear: 2008,
		ratingAge: 16,
		country: 'США, Великобритания',
		category: 'action'
	},

	// Фантастика
	{
		title: 'Бегущий по лезвию',
		slug: 'blade-runner',
		description:
			'Нео‑нуарный научно‑фантастический фильм о полицейском Рике Декарде, который в Лос‑Анджелесе будущего охотится на беглых репликантов',
		poster: '/posters/blade-runner.webp',
		banner: '/banners/blade-runner.webp',
		duration: 117,
		releaseDate: null,
		releaseYear: 1982,
		ratingAge: 16,
		country: 'США, Гонконг',
		category: 'sci-fi'
	},
	{
		title: 'Звёздные войны: Эпизод IV — Новая надежда',
		slug: 'star-wars-episode-iv-a-new-hope',
		description:
			'Космическая опера о Люке Скайуокере, который присоединяется к повстанцам, чтобы спасти принцессу Лею и разрушить Звезду Смерти',
		poster: '/posters/star-wars-episode-iv-a-new-hope.webp',
		banner: '/banners/star-wars-episode-iv-a-new-hope.webp',
		duration: 121,
		releaseDate: null,
		releaseYear: 1977,
		ratingAge: 10,
		country: 'США',
		category: 'sci-fi'
	},
	{
		title: 'Матрица',
		slug: 'the-matrix',
		description:
			'Научно‑фантастический киберпанковский боевик о хакере Нео, который узнаёт, что реальность — это симуляция, созданная машинами, и вступает в борьбу против них',
		poster: '/posters/the-matrix.webp',
		banner: '/banners/the-matrix.webp',
		duration: 136,
		releaseDate: null,
		releaseYear: 1999,
		ratingAge: 16,
		country: 'США, Австралия',
		category: 'sci-fi'
	},
	{
		title: 'Начало',
		slug: 'inception',
		description:
			'Фантастический фильм‑ограбление: специалист по внедрению идей проникает в сны людей, чтобы внедрить мысль в сознание наследника корпорации в обмен на снятие обвинений',
		poster: '/posters/inception.webp',
		banner: '/banners/inception.webp',
		duration: 148,
		releaseDate: null,
		releaseYear: 2010,
		ratingAge: 16,
		country: 'США, Великобритания',
		category: 'sci-fi'
	},

	// Ужасы
	{
		title: 'Изгоняющий дьявола',
		slug: 'the-exorcist',
		description:
			'Супернатуральный фильм ужасов о девочке, одержимой демоном, и двух священниках, которые пытаются провести обряд изгнания',
		poster: '/posters/the-exorcist.webp',
		banner: '/banners/the-exorcist.webp',
		duration: 122,
		releaseDate: null,
		releaseYear: 1973,
		ratingAge: 18,
		country: 'США',
		category: 'horror'
	},
	{
		title: 'Сияние',
		slug: 'the-shining',
		description:
			'Психологический фильм ужасов по роману Стивена Кинга: писатель Джек Торранс становится зимним смотрителем гостиницы и постепенно сходит с ума под воздействием сверхъестественных сил',
		poster: '/posters/the-shining.webp',
		banner: '/banners/the-shining.webp',
		duration: 146,
		releaseDate: null,
		releaseYear: 1980,
		ratingAge: 18,
		country: 'Великобритания, США',
		category: 'horror'
	},
	{
		title: 'Чужой',
		slug: 'alien',
		description:
			'Научно‑фантастический фильм ужасов о экипаже космического корабля “Ностромо”, который становится жертвой агрессивного инопланетного существа',
		poster: '/posters/alien.webp',
		banner: '/banners/alien.webp',
		duration: 116,
		releaseDate: null,
		releaseYear: 1979,
		ratingAge: 16,
		country: 'США, Великобритания',
		category: 'horror'
	},
	{
		title: 'Прочь',
		slug: 'get-out',
		description:
			'Психологический фильм ужасов о темнокожем молодом человеке, который приезжает в семейное поместье своей девушки и сталкивается с зловещим заговором',
		poster: '/posters/get-out.webp',
		banner: '/banners/get-out.webp',
		duration: 103,
		releaseDate: null,
		releaseYear: 2017,
		ratingAge: 16,
		country: 'США, Япония',
		category: 'horror'
	},

	// Романс
	{
		title: 'Титаник',
		slug: 'titanic',
		description:
			'Эпическая романтическая драма о любви Розы и Джека на борту обречённого лайнера “Титаник”, на фоне грандиозной морской катастрофы',
		poster: '/posters/titanic.webp',
		banner: '/banners/titanic.webp',
		duration: 195,
		releaseDate: null,
		releaseYear: 1997,
		ratingAge: 12,
		country: 'США',
		category: 'romance'
	},
	{
		title: 'Дневник памяти',
		slug: 'the-notebook',
		description:
			'Романтическая драма о паре из 1940‑х годов, чья история любви читается пожилым человеком из тетради женщине в доме престарелых',
		poster: '/posters/the-notebook.webp',
		banner: '/banners/the-notebook.webp',
		duration: 123,
		releaseDate: null,
		releaseYear: 2004,
		ratingAge: 12,
		country: 'США',
		category: 'romance'
	},
	{
		title: 'Ла-Ла Ленд',
		slug: 'la-la-land',
		description:
			'Музыкальная романтическая комедия‑драма о джазовом пианисте и актрисе, стремящихся к успеху и любви в современном Лос‑Анджелесе',
		poster: '/posters/la-la-land.webp',
		banner: '/banners/la-la-land.webp',
		duration: 128,
		releaseDate: null,
		releaseYear: 2016,
		ratingAge: 12,
		country: 'США',
		category: 'romance'
	},
	{
		title: 'Гордость и предубеждение',
		slug: 'pride-and-prejudice',
		description:
			'Историческая романтическая драма по роману Джейн Остин о пяти сёстрах Беннет и отношениях между Элизабет Беннет и мистером Дарси',
		poster: '/posters/pride-and-prejudice.webp',
		banner: '/banners/pride-and-prejudice.webp',
		duration: 127,
		releaseDate: null,
		releaseYear: 2005,
		ratingAge: 10,
		country: 'Великобритания, США, Франция',
		category: 'romance'
	},

	// Триллер
	{
		title: 'Семь',
		slug: 'se7en',
		description:
			'Неонуарный триллер, где два детектива расследуют серию жестоких убийств, связанных с семью смертными грехами',
		poster: '/posters/se7en.webp',
		banner: '/banners/se7en.webp',
		duration: 127,
		releaseDate: null,
		releaseYear: 1995,
		ratingAge: 18,
		country: 'США',
		category: 'thriller'
	},
	{
		title: 'Психо',
		slug: 'psycho',
		description:
			'Психологический хоррор‑триллер Альфреда Хичкока о беглой секретарше, которая останавливается в придорожном мотеле, где её встречает загадочный Норман Бейтс',
		poster: '/posters/psycho.webp',
		banner: '/banners/psycho.webp',
		duration: 109,
		releaseDate: null,
		releaseYear: 1960,
		ratingAge: 18,
		country: 'США',
		category: 'thriller'
	},
	{
		title: 'Молчание ягнят',
		slug: 'the-silence-of-the-lambs',
		description:
			'Психологический триллер, в котором молодая агентка ФБР обращается за помощью к заключённому психиатру‑каннибалу Ганнибалу Лектеру, чтобы поймать серийного убийцу',
		poster: '/posters/the-silence-of-the-lambs.webp',
		banner: '/banners/the-silence-of-the-lambs.webp',
		duration: 118,
		releaseDate: null,
		releaseYear: 1991,
		ratingAge: 18,
		country: 'США',
		category: 'thriller'
	},
	{
		title: 'Олдбой',
		slug: 'oldboy',
		description:
			'Южнокорейский триллер о мужчине, похищенном и заключённом на 15 лет без объяснения причин, который после освобождения пытается найти своих похитителей',
		poster: '/posters/oldboy.webp',
		banner: '/banners/oldboy.webp',
		duration: 116,
		releaseDate: null,
		releaseYear: 2003,
		ratingAge: 18,
		country: 'Южная Корея, Япония',
		category: 'thriller'
	},

	// Анимация
	{
		title: 'Унесённые призраками',
		slug: 'spirited-away',
		description:
			'Аниме‑фильм Хаяо Миядзаки о девочке Тихиро, которая попадает в мир духов, где её родители превращены в свиней, и работает в бане Юбабы, чтобы вернуть свою семью',
		poster: '/posters/spirited-away.webp',
		banner: '/banners/spirited-away.webp',
		duration: 124,
		releaseDate: null,
		releaseYear: 2001,
		ratingAge: 6,
		country: 'Япония',
		category: 'animation'
	},
	{
		title: 'История игрушек',
		slug: 'toy-story',
		description:
			'Первая полнометражная компьютерная анимация Pixar: старый ковбой Вуди ревнует к новому космическому герою Баззу, но затем они становятся друзьями',
		poster: '/posters/toy-story.webp',
		banner: '/banners/toy-story.webp',
		duration: 81,
		releaseDate: null,
		releaseYear: 1995,
		ratingAge: 6,
		country: 'США',
		category: 'animation'
	},
	{
		title: 'Король Лев',
		slug: 'the-lion-king',
		description:
			'Анимационный мюзикл о львёнке Симбе, который должен принять своё законное место короля и победить узурпатора Шрама',
		poster: '/posters/the-lion-king.webp',
		banner: '/banners/the-lion-king.webp',
		duration: 88,
		releaseDate: null,
		releaseYear: 1994,
		ratingAge: 6,
		country: 'США',
		category: 'animation'
	},
	{
		title: 'Мой сосед Тоторо',
		slug: 'my-neighbor-totoro',
		description:
			'Трогательный аниме‑фильм о двух сёстрах, переезжающих в деревню и знакомящихся с духом леса Тоторо и другими удивительными существами',
		poster: '/posters/my-neighbor-totoro.webp',
		banner: '/banners/my-neighbor-totoro.webp',
		duration: 88,
		releaseDate: null,
		releaseYear: 1988,
		ratingAge: 6,
		country: 'Япония',
		category: 'animation'
	},

	// Приключения
	{
		title: 'Индиана Джонс: В поисках утраченного ковчега',
		slug: 'raiders-of-the-lost-ark',
		description:
			'Приключенческий фильм о профессоре‑археологе Индиане Джонсе, который по поручению военной разведки США ищет Ковчег Завета, стараясь опередить нацистов',
		poster: '/posters/raiders-of-the-lost-ark.webp',
		banner: '/banners/raiders-of-the-lost-ark.webp',
		duration: 115,
		releaseDate: null,
		releaseYear: 1981,
		ratingAge: 12,
		country: 'США',
		category: 'adventure'
	},
	{
		title: 'Пираты Карибского моря: Проклятие Чёрной жемчужины',
		slug: 'pirates-of-the-caribbean-the-curse-of-the-black-pearl',
		description:
			'Приключенческий фэнтези о капитане Джеке Воробье и кузнеце Уилле Тёрнере, которые стремятся снять проклятие с команды “Чёрной жемчужины” в Карибском море XVIII века',
		poster: '/posters/pirates-of-the-caribbean-the-curse-of-the-black-pearl.webp',
		banner: '/banners/pirates-of-the-caribbean-the-curse-of-the-black-pearl.webp',
		duration: 143,
		releaseDate: null,
		releaseYear: 2003,
		ratingAge: 12,
		country: 'США',
		category: 'adventure'
	},
	{
		title: 'Властелин колец: Братство Кольца',
		slug: 'the-lord-of-the-rings-the-fellowship-of-the-ring',
		description:
			'Эпическое фэнтези, где хоббит Фродо Бэггинс и его спутники образуют Братство, чтобы уничтожить Кольцо Всевластья и помешать Тёмному Властелину Саурону',
		poster: '/posters/the-lord-of-the-rings-the-fellowship-of-the-ring.webp',
		banner: '/banners/the-lord-of-the-rings-the-fellowship-of-the-ring.webp',
		duration: 178,
		releaseDate: null,
		releaseYear: 2001,
		ratingAge: 12,
		country: 'Новая Зеландия, США',
		category: 'adventure'
	},
	{
		title: 'Парк юрского периода',
		slug: 'jurassic-park',
		description:
			'Научно‑фантастический приключенческий фильм о миллиардере Джоне Хаммонде, который создаёт парк с клонированными динозаврами; после саботажа обитатели вырываются на свободу',
		poster: '/posters/jurassic-park.webp',
		banner: '/banners/jurassic-park.webp',
		duration: 127,
		releaseDate: null,
		releaseYear: 1993,
		ratingAge: 12,
		country: 'США',
		category: 'adventure'
	}
]

dotenv.config()

const pool = new Pool({
	host: process.env.DATABASE_HOST,
	port: Number(process.env.DATABASE_PORT),
	user: process.env.DATABASE_USERNAME,
	password: process.env.DATABASE_PASSWORD,
	database: process.env.DATABASE_NAME
})

async function main() {
	const client = await pool.connect()

	const db = drizzle(client)

	console.log('Seeding categories...')

	await db
		.insert(categories)
		.values([...CATEGORIES])
		.onConflictDoNothing()

	const dbCategories = db.select().from(categories)

	const categoryMap = new Map((await dbCategories).map(c => [c.slug, c.id]))

	console.log('Seeding movies...')

	await db
		.insert(movies)
		.values(
			MOVIES.map(movie => ({
				...movie,
				categoryId: movie.category
					? (categoryMap.get(movie.category) ?? null)
					: null
			}))
		)
		.onConflictDoNothing()

    console.log('Seed completed!')

	client.release()
	process.exit(0)
}

main()
