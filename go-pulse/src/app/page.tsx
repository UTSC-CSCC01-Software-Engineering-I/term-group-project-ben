import PostButton from './components/PostButton';
import pool from './db/database';
import dotenv from 'dotenv';

dotenv.config();

// For more on server actions, see:
// https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations
async function addNote() {
  'use server';

  try {
    await pool.query("INSERT INTO note (content) VALUES ('hello, world')");
  } catch (e) {
    console.log('addNote', e);
  }
}

export default function Home() {
  return (
    <main className="p-20">
      <PostButton postAction={addNote} />
    </main>
  );
}
