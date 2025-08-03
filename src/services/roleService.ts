import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { shuffle } from '../utils/shuffle';
import type { Player } from '../types/player';
import type { Role } from '../types/player';

export const fetchRoles = async (): Promise<Role[]> => {
  const q = query(collection(db, 'roles'), orderBy('prioritaire', 'desc')); // prioriser les rôles marqués comme prioritaires
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data() as Role);
};

const getUniqueRoles = (roles: Role[]): Role[] => {
  const seen = new Set();
  return roles.filter(role => {
    if (seen.has(role.nom)) return false;
    seen.add(role.nom);
    return true;
  });
};

export const assignRoles = async (players: Player[]): Promise<Player[]> => {
  const allRoles = await fetchRoles();

  const filteredRoles = players.length === 4
    ? allRoles.filter(r => r.prioritaire)
    : allRoles;

  const uniqueRoles = getUniqueRoles(filteredRoles);

  if (uniqueRoles.length < players.length) {
    throw new Error(`Pas assez de rôles uniques pour ${players.length} joueurs`);
  }

  const selectedRoles = shuffle(uniqueRoles).slice(0, players.length);

  return players.map((player, index) => ({
    ...player,
    role: selectedRoles[index],
  }));
};

