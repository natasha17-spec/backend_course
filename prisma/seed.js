/** @format */

// Load environment variables first so DATABASE_URL is available to Prisma
import 'dotenv/config';
import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const { PrismaClient } = pkg;

const connectionString = process.env.DATABASE_URL;
if (typeof connectionString !== 'string' || connectionString.trim() === '') {
  console.error('Missing DATABASE_URL in environment. Set DATABASE_URL before running the seed.');
  process.exit(1);
}

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

const creatorId = '4a435245-ffb7-4eed-9543-f0cc59aaf0a1';
const movies = [
  {
    title: 'The Matrix',
    overview:
      'A computer hacker learns about the true nature of reality and his role in the war against its controllers.',
    releaseYear: 1999,
    genres: ['Action', 'Sci-Fi'],
    runtime: 136,
    posterUrl: 'https://example.com/matrix.jpg',
    createdBy: creatorId,
  },
  {
    title: 'Inception',
    overview:
      'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.',
    releaseYear: 2010,
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    runtime: 148,
    posterUrl: 'https://example.com/inception.jpg',
    createdBy: creatorId,
  },
  {
    title: 'Fight Club',
    overview:
      'An insomniac office worker and a soap maker form an underground fight club that evolves into something much more.',
    releaseYear: 1999,
    genres: ['Drama'],
    runtime: 139,
    posterUrl: 'https://example.com/fightclub.jpg',
    createdBy: creatorId,
  },
  {
    title: 'The Shawshank Redemption',
    overview:
      'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of decency.',
    releaseYear: 1994,
    genres: ['Drama'],
    runtime: 142,
    posterUrl: 'https://example.com/shawshank.jpg',
    createdBy: creatorId,
  },
  {
    title: 'The Godfather',
    overview:
      'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    releaseYear: 1972,
    genres: ['Crime', 'Drama'],
    runtime: 175,
    posterUrl: 'https://example.com/godfather.jpg',
    createdBy: creatorId,
  },
  {
    title: 'Pulp Fiction',
    overview:
      'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
    releaseYear: 1994,
    genres: ['Crime', 'Drama'],
    runtime: 154,
    posterUrl: 'https://example.com/pulpfiction.jpg',
    createdBy: creatorId,
  },
  {
    title: 'Interstellar',
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    releaseYear: 2014,
    genres: ['Adventure', 'Drama', 'Sci-Fi'],
    runtime: 169,
    posterUrl: 'https://example.com/interstellar.jpg',
    createdBy: creatorId,
  },
  {
    title: 'The Dark Knight',
    overview:
      'When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest psychological and physical tests.',
    releaseYear: 2008,
    genres: ['Action', 'Crime', 'Drama'],
    runtime: 152,
    posterUrl: 'https://example.com/darkknight.jpg',
    createdBy: creatorId,
  },
  {
    title: 'Forrest Gump',
    overview:
      'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold through the perspective of an Alabama man.',
    releaseYear: 1994,
    genres: ['Drama', 'Romance'],
    runtime: 142,
    posterUrl: 'https://example.com/forrestgump.jpg',
    createdBy: creatorId,
  },
  {
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    overview:
      'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the One Ring.',
    releaseYear: 2001,
    genres: ['Adventure', 'Fantasy'],
    runtime: 178,
    posterUrl: 'https://example.com/lotr1.jpg',
    createdBy: creatorId,
  },
];

const main = async () => {
  try {
    for (const movie of movies) {
      const { createdBy, ...rest } = movie;
      await prisma.movie.create({ data: { ...rest, creator: { connect: { id: createdBy } } } });
    }
    console.log('Movies seeded successfully');
  } catch (error) {
    console.error('Error seeding movies:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

main();
