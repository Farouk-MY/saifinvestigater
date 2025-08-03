export interface Role {
  nom: string;
  description: string;
  prioritaire: boolean;
  nomPersonnage: string;
  age: number;
  job: string;
  behavior: string;
  secretRole: string;
  objectif: string;
  background: string;
  info: string;
  privateSecret: string;
  instructions: string;
  forbidden: string;
  messageIntro: string;
}


export interface Player {
  pseudo: string;
  email: string;
  gender: string;
  role?: Role;
}
