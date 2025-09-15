import { Camera, Layers, Star,  MessageCircle, Book, Mic, Compass, BookOpen, Mail, Users, Sun, HelpCircle, Home,Calendar } from 'lucide-react'

export const sidebarItems = [
  {
    href: "/admin/dashboard",
    icon: Home,
    label: "Accueil",
    title: "Accueil",
    description: ""
  },
  {
    href: "/admin/dashboard/photos",
    icon: Camera,
    label: "Photos",
    title: "Photos",
    description: "Gérez vos galeries photos"
  },
  {
    href: "/admin/dashboard/categorie",
    icon: Layers,
    label: "Catégorie",
    title: "Catégorie",
    description: "Organisez votre contenu"
  },
  {
    href: "/admin/dashboard/chretient-qui-fait-exploits",
    icon: Star,
    label: "Chrétiens qui font exploits",
    title: "Chrétiens qui font exploits",
    description: "Histoires inspirantes"
  },
  {
    href: "/admin/dashboard/conversation",
    icon: MessageCircle,
    label: "Conversation",
    title: "Conversation",
    description: "Gérez les discussions"
  },
  {
    href: "/admin/dashboard/biographie",
    icon: Book,
    label: "Biographie",
    title: "Biographie",
    description: "Histoires de vie"
  },
  {
    href: "/admin/dashboard/podcast",
    icon: Mic,
    label: "Podcast",
    title: "Podcast",
    description: "Gérez vos émissions audio"
  },
  {
    href: "/admin/dashboard/a-decouvivre",
    icon: Compass,
    label: "À découvrir",
    title: "À découvrir",
    description: "Nouveau contenu à explorer"
  },
  {
    href: "/admin/dashboard/enseignement",
    icon: BookOpen,
    label: "Enseignement",
    title: "Enseignement",
    description: "Ressources éducatives"
  },
  {
    href: "/admin/dashboard/newLetter",
    icon: Mail,
    label: "Newsletter",
    title: "Newsletter",
    description: "Gestion des abonnements"
  },
  {
    href: "/admin/dashboard/utilisateur",
    icon: Users,
    label: "Utilisateur",
    title: "Utilisateur",
    description: "Gestion des comptes"
  },
  {
    href: "/admin/dashboard/evenement",
    icon: Calendar,
    label: "Événement",
    title: "Événement",
    description: "Gestion des évènement"
  },
  {
    href: "/admin/dashboard/parole-du-jour",
    icon: Sun,
    label: "Parole du jour",
    title: "Parole du jour",
    description: "Citations inspirantes"
  },
  {
    href: "/admin/dashboard/support",
    icon: HelpCircle,
    label: "Support",
    title: "Support",
    description: "Assistance aux utilisateurs"
  }
]