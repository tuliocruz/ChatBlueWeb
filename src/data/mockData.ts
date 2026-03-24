import { Contact, Conversation, Message, User } from '@/types';

export const mockUser: User = {
  id: 'me',
  name: 'Você',
  phone: '+55 11 99999-0000',
  about: 'Disponível',
  isOnline: true,
};

export const mockContacts: Contact[] = [
  { id: '1', name: 'Ana Lima', phone: '+55 11 98765-4321', about: 'Trabalhando 💼', isOnline: true, lastSeen: 'online' },
  { id: '2', name: 'Carlos Souza', phone: '+55 21 97654-3210', about: 'Só chame no zap', isOnline: false, lastSeen: 'hoje às 14:32' },
  { id: '3', name: 'Beatriz Mendes', phone: '+55 31 96543-2109', about: '📚 Estudando sempre', isOnline: true, lastSeen: 'online' },
  { id: '4', name: 'Diego Ferreira', phone: '+55 41 95432-1098', about: 'No gym 🏋️', isOnline: false, lastSeen: 'hoje às 11:20' },
  { id: '5', name: 'Fernanda Costa', phone: '+55 11 94321-0987', about: 'Paz e amor ✌️', isOnline: false, lastSeen: 'ontem às 23:47' },
  { id: '6', name: 'Gabriel Rocha', phone: '+55 51 93210-9876', about: 'Dev full stack 🧑‍💻', isOnline: true, lastSeen: 'online' },
  { id: '7', name: 'Helena Martins', phone: '+55 61 92109-8765', about: '☕ Café e código', isOnline: false, lastSeen: 'ontem às 18:55' },
  { id: '8', name: 'Igor Alves', phone: '+55 71 91098-7654', about: '🏄 Surfista nato', isOnline: true, lastSeen: 'online' },
  { id: '9', name: 'Juliana Torres', phone: '+55 81 90987-6543', about: 'Viajando sempre 🌍', isOnline: false, lastSeen: 'há 3 dias' },
  { id: '10', name: 'Kevin Oliveira', phone: '+55 11 89876-5432', about: 'Music is life 🎵', isOnline: false, lastSeen: 'hoje às 09:12' },
  { id: '11', name: 'Larissa Pereira', phone: '+55 21 88765-4321', about: 'Designer criativa ✨', isOnline: true, lastSeen: 'online' },
  { id: '12', name: 'Marcos Ribeiro', phone: '+55 31 87654-3210', about: 'Entrepreneur 🚀', isOnline: false, lastSeen: 'hoje às 16:00' },
];

const makeMsg = (
  id: string,
  content: string,
  fromMe: boolean,
  minutesAgo: number,
  status: Message['status'] = 'read',
  type: Message['type'] = 'text',
  extra?: Partial<Message>
): Message => ({
  id,
  content,
  type,
  timestamp: new Date(Date.now() - minutesAgo * 60 * 1000),
  fromMe,
  status,
  ...extra,
});

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    contact: mockContacts[0],
    unreadCount: 3,
    isPinned: true,
    messages: [
      makeMsg('m1', 'Oi! Tudo bem? 😊', false, 120),
      makeMsg('m2', 'Oi Ana! Tudo ótimo e você?', true, 115),
      makeMsg('m3', 'Tudo bem também! Você viu o relatório que mandei?', false, 110),
      makeMsg('m4', 'Ainda não, vou dar uma olhada agora!', true, 108),
      makeMsg('m5', 'Perfeito! Me diz o que achar 📄', false, 105, 'read', 'document', {
        fileName: 'relatorio_q3_2024.pdf',
        fileSize: '2.4 MB',
        fileType: 'PDF',
      }),
      makeMsg('m6', 'Boa tarde! Reunião confirmada para amanhã às 10h?', false, 30, 'read'),
      makeMsg('m7', 'Sim! Confirmado ✅', true, 28, 'read'),
      makeMsg('m8', 'Ótimo! Vejo você lá então 😊', false, 25, 'read'),
      makeMsg('m9', 'Lembrou de trazer os documentos?', false, 10, 'read'),
      makeMsg('m10', 'Ei, vi aqui que você não respondeu ainda...', false, 5, 'delivered'),
      makeMsg('m11', 'Você pode confirmar de novo?', false, 3, 'delivered'),
      makeMsg('m12', 'Urgente!!! 🚨', false, 1, 'delivered'),
    ],
  },
  {
    id: 'c2',
    contact: mockContacts[1],
    unreadCount: 0,
    messages: [
      makeMsg('m20', 'E aí cara, como foi o projeto?', false, 240),
      makeMsg('m21', 'Foi muito bem! Aprovado com louvor 🎉', true, 235),
      makeMsg('m22', 'Sério?! Parabéns mano! Comemorou?', false, 230),
      makeMsg('m23', 'Claro! Jantar ontem com a galera', true, 225),
      makeMsg('m24', 'Manda foto quando pintar a próxima!', false, 220, 'read'),
      makeMsg('m25', 'Com certeza! Valeu 🙌', true, 90, 'read'),
    ],
  },
  {
    id: 'c3',
    contact: mockContacts[2],
    unreadCount: 1,
    isMuted: true,
    messages: [
      makeMsg('m30', 'Oi Bia! O material do curso chegou?', true, 300),
      makeMsg('m31', 'Chegou sim! Estou estudando agora mesmo', false, 295),
      makeMsg('m32', 'Que massa! Qual módulo você está?', true, 290),
      makeMsg('m33', 'No módulo 4 - React avançado! Super interessante 🔥', false, 285, 'read'),
      makeMsg('m34', 'Você viu o capítulo sobre hooks customizados?', false, 20, 'delivered'),
    ],
  },
  {
    id: 'c4',
    contact: mockContacts[3],
    unreadCount: 0,
    messages: [
      makeMsg('m40', 'Diego! Vai no treino hoje?', true, 480),
      makeMsg('m41', 'Sim! Às 18h na academia', false, 470),
      makeMsg('m42', 'Show! Te vejo lá 💪', true, 465),
      makeMsg('m43', 'Bora!', false, 460, 'read'),
    ],
  },
  {
    id: 'c5',
    contact: mockContacts[4],
    unreadCount: 0,
    messages: [
      makeMsg('m50', 'Fernanda, conseguiu o ingresso?', true, 1440),
      makeMsg('m51', 'Consegui! Dois ingressos pista premium 🎶', false, 1430),
      makeMsg('m52', 'Perfeito!! Que horas a gente se encontra?', true, 1420),
      makeMsg('m53', 'Que tal 19h na entrada principal?', false, 1415, 'read'),
      makeMsg('m54', 'Combinado! 🙌', true, 1410, 'read'),
    ],
  },
  {
    id: 'c6',
    contact: mockContacts[5],
    unreadCount: 7,
    isPinned: true,
    messages: [
      makeMsg('m60', 'Ei! Tive uma ideia incrível para o app', false, 60),
      makeMsg('m61', 'Me conta!', true, 55),
      makeMsg('m62', 'E se a gente usar IA para gerar os layouts automaticamente?', false, 50),
      makeMsg('m63', 'Cara... isso seria épico demais 🤯', true, 45),
      makeMsg('m64', 'Exatamente! Já tenho o protótipo funcionando', false, 40),
      makeMsg('m65', 'Sério?! Manda ver!', true, 38),
      makeMsg('m66', 'Olha esse print', false, 35, 'read', 'image', {
        mediaUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
        caption: 'Interface gerada pela IA!',
      }),
      makeMsg('m67', 'Incrível!! Como você fez isso?', true, 30),
      makeMsg('m68', 'Vou te explicar tudo amanhã', false, 25, 'delivered'),
      makeMsg('m69', 'Mas é basicamente um modelo treinado com os nossos designs', false, 20, 'delivered'),
      makeMsg('m70', 'Já fiz uns 20 testes e os resultados são impressionantes', false, 15, 'delivered'),
      makeMsg('m71', 'Posso te ligar agora?', false, 10, 'delivered'),
      makeMsg('m72', 'Ou amanhã de manhã talvez?', false, 8, 'delivered'),
      makeMsg('m73', 'Fica no seu tempo!', false, 5, 'delivered'),
      makeMsg('m74', 'Mas é URGENTE haha', false, 2, 'delivered'),
    ],
  },
  {
    id: 'c7',
    contact: mockContacts[6],
    unreadCount: 0,
    messages: [
      makeMsg('m80', 'Olá Hele! Aquele logo ficou lindo 😍', true, 2880),
      makeMsg('m81', 'Obrigada!! Fiz com muito carinho ✨', false, 2870),
      makeMsg('m82', 'Vou usar no meu portfólio se não se importar', true, 2860),
      makeMsg('m83', 'Claro! Fico feliz com isso', false, 2855, 'read'),
    ],
  },
  {
    id: 'c8',
    contact: mockContacts[7],
    unreadCount: 2,
    messages: [
      makeMsg('m90', 'Igor! O surf como foi hoje?', true, 180),
      makeMsg('m91', 'Épico! Ondas de 2 metros 🏄‍♂️', false, 175),
      makeMsg('m92', 'Que inveja! Me chama na próxima', true, 170),
      makeMsg('m93', 'Com certeza! Vai ser neste fim de semana', false, 40, 'read'),
      makeMsg('m94', 'Você topa ir?', false, 35, 'delivered'),
    ],
  },
];
