import emailjs from '@emailjs/browser';
import type { Player } from '../types/player';

const SERVICE_ID = 'service_9x6kbyo';
const TEMPLATE_ID = 'template_04jq8jk';
const PUBLIC_KEY = '-N1db2ih0g_2Qr7Iz';

export const sendEmails = async (players: Player[], code: string) => {
  for (const player of players) {
    const templateParams = {
      pseudo: player.pseudo,
      email: player.email,
      code,
      role: player.role?.nom ?? "—", // évite undefined
      description: player.role?.description ?? "—",
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      console.log(`✅ Mail envoyé à ${player.email}`);
      console.log("📩 Email envoyé à", player.email);
      console.log("🧾 Données envoyées :", {
        pseudo: player.pseudo,
        email: player.email,
        role: player.role?.nom,
        description: player.role?.description,
        code,
      });

    } catch (error) {
      console.error(`❌ Erreur envoi à ${player.email}`, error);
    }
  }
};



