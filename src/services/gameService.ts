import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import type { Player } from '../types/player';

export const createGame = async (playersWithRoles: Player[]) => {
  const gameId = Date.now().toString();
  const gameCode = generateGameCode();

  const docRef = await addDoc(collection(db, 'parties'), {
    createdAt: Timestamp.now(),
    startedAt: Timestamp.now(),
    gameCode,
    players: playersWithRoles,
    roles: playersWithRoles.map((p) => p.role.nom),
    gameId,
  });

  return {
    id: docRef.id,
    gameCode,
  };
};

function generateGameCode(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
