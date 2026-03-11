"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type Lang = "fr" | "en";

const translations = {
  fr: {
    nav: {
      shop: "Boutique",
      collections: "Collections",
      about: "À propos",
      journal: "Journal",
      login: "Connexion",
      register: "S'inscrire",
      account: "Mon compte",
      admin: "Administration",
      logout: "Se déconnecter",
      cart: "Panier",
    },
    cart: {
      title: "Panier",
      empty: "Panier vide",
      emptyDesc: "Ajoutez des produits pour commencer",
      continueShopping: "Continuer les achats →",
      subtotal: "Sous-total",
      checkout: "Commander",
      shippingNote: "Livraison et taxes calculées à la commande",
      clear: "Vider",
      addToCart: "Ajouter au panier",
      added: "Ajouté ✓",
      add: "Ajouter",
    },
    hero: {
      label: "Nouvelle Collection Printemps 2026",
      line1: "PUR.",
      line2: "BRUT.",
      line3: "ARTISAN.",
      subtitle:
        "Des bocaux en verre remplis de miel brut, confitures biologiques et pâtes artisanales — chaque pot raconte une histoire d'authenticité.",
      cta: "Découvrir la Collection",
      secondary: "Notre Histoire",
    },
    products: {
      collection: "Collection 2026",
      heading: "Nouveautés",
      viewAll: "Voir tous les produits",
      addToCart: "Ajouter au panier",
      added: "Ajouté ✓",
    },
    account: {
      dashboard: "Tableau de bord",
      orders: "Mes commandes",
      stats: "Statistiques",
      profile: "Mon profil",
      settings: "Paramètres",
      welcome: "Bienvenue",
      totalOrders: "Commandes",
      delivered: "Livrées",
      totalSpent: "Total dépensé",
      recentOrders: "Commandes récentes",
      viewAll: "Tout voir",
      noOrders: "Aucune commande pour le moment",
      discoverProducts: "Découvrir nos produits →",
      quickLinksOrders: "Mes commandes",
      quickLinksOrdersDesc: "Suivre et gérer vos achats",
      quickLinksSettings: "Paramètres",
      quickLinksSettingsDesc: "Adresse, sécurité, préférences",
      admin: "Administration",
    },
    orders: {
      title: "Mes commandes",
      subtitle: "commande",
      subtitlePlural: "commandes",
      all: "Toutes",
      pending: "En attente",
      processing: "En traitement",
      shipped: "Expédiée",
      delivered: "Livrée",
      cancelled: "Annulée",
      noOrders: "Aucune commande trouvée",
      shippingAddress: "Adresse de livraison",
      orderTotal: "Total commande",
      article: "article",
      articles: "articles",
      order: "Commande",
    },
    profile: {
      title: "Mon profil",
      subtitle: "Gérez vos informations personnelles",
      fullName: "Nom complet",
      email: "Adresse email",
      save: "Sauvegarder",
      saving: "Sauvegarde…",
      saved: "Sauvegardé",
      changePassword: "Changer de mot de passe",
      changePasswordDesc:
        "Uniquement pour les comptes avec email/mot de passe",
      currentPassword: "Mot de passe actuel",
      newPassword: "Nouveau mot de passe",
      update: "Mettre à jour",
      updating: "Mise à jour…",
      uploadAvatar: "Changer de photo",
      uploading: "Téléchargement…",
      namePlaceholder: "Votre nom",
      minChars: "Min. 8 caractères",
    },
    settings: {
      title: "Paramètres",
      subtitle: "Gérez vos préférences et votre compte",
      notifications: "Notifications",
      notificationsDesc: "Choisissez comment être informé",
      emailNotif: "Emails de compte",
      emailNotifDesc: "Confirmations, mises à jour importantes",
      orderNotif: "Suivi de commande",
      orderNotifDesc: "Statut et livraison de vos commandes",
      promoNotif: "Offres & promotions",
      promoNotifDesc: "Nouveautés, soldes et offres exclusives",
      language: "Langue",
      languageDesc: "Langue de l'interface",
      appearance: "Apparence",
      appearanceDesc: "Thème de l'interface",
      light: "☀️ Clair",
      dark: "🌙 Sombre",
      system: "🌓 Système",
      french: "🇫🇷 Français",
      english: "🇬🇧 English",
      save: "Sauvegarder les préférences",
      saved: "Sauvegardé",
      dangerZone: "Zone dangereuse",
      dangerZoneDesc: "Actions irréversibles",
      deleteAccount: "Supprimer mon compte",
      deleteDesc:
        "Toutes vos données seront définitivement supprimées",
      delete: "Supprimer",
      confirm: "Confirmer",
      cancel: "Annuler",
    },
    stats: {
      title: "Mes statistiques",
      subtitle: "Aperçu de votre activité d'achat",
      totalOrders: "Total commandes",
      delivered: "Livrées",
      inProgress: "En cours",
      totalSpent: "Total dépensé",
      monthlySpend: "Dépenses mensuelles",
      statusBreakdown: "Répartition par statut",
      avgOrder: "Panier moyen",
      noData: "Pas encore de données",
      noOrders: "Aucune commande",
    },
  },
  en: {
    nav: {
      shop: "Shop",
      collections: "Collections",
      about: "About",
      journal: "Journal",
      login: "Login",
      register: "Sign up",
      account: "My Account",
      admin: "Administration",
      logout: "Sign out",
      cart: "Cart",
    },
    cart: {
      title: "Cart",
      empty: "Empty cart",
      emptyDesc: "Add products to get started",
      continueShopping: "Continue shopping →",
      subtotal: "Subtotal",
      checkout: "Checkout",
      shippingNote: "Shipping and taxes calculated at checkout",
      clear: "Clear",
      addToCart: "Add to cart",
      added: "Added ✓",
      add: "Add",
    },
    hero: {
      label: "New Collection Spring 2026",
      line1: "PURE.",
      line2: "RAW.",
      line3: "ARTISAN.",
      subtitle:
        "Glass jars filled with wild honey, organic jams and artisan spreads — every jar tells a story of authenticity.",
      cta: "Discover the Collection",
      secondary: "Our Story",
    },
    products: {
      collection: "Collection 2026",
      heading: "New Arrivals",
      viewAll: "View all products",
      addToCart: "Add to cart",
      added: "Added ✓",
    },
    account: {
      dashboard: "Dashboard",
      orders: "My Orders",
      stats: "Statistics",
      profile: "My Profile",
      settings: "Settings",
      welcome: "Welcome",
      totalOrders: "Orders",
      delivered: "Delivered",
      totalSpent: "Total spent",
      recentOrders: "Recent orders",
      viewAll: "View all",
      noOrders: "No orders yet",
      discoverProducts: "Discover our products →",
      quickLinksOrders: "My Orders",
      quickLinksOrdersDesc: "Track and manage your purchases",
      quickLinksSettings: "Settings",
      quickLinksSettingsDesc: "Address, security, preferences",
      admin: "Administration",
    },
    orders: {
      title: "My Orders",
      subtitle: "order",
      subtitlePlural: "orders",
      all: "All",
      pending: "Pending",
      processing: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
      noOrders: "No orders found",
      shippingAddress: "Shipping address",
      orderTotal: "Order total",
      article: "item",
      articles: "items",
      order: "Order",
    },
    profile: {
      title: "My Profile",
      subtitle: "Manage your personal information",
      fullName: "Full name",
      email: "Email address",
      save: "Save",
      saving: "Saving…",
      saved: "Saved",
      changePassword: "Change password",
      changePasswordDesc: "Only for accounts with email/password",
      currentPassword: "Current password",
      newPassword: "New password",
      update: "Update",
      updating: "Updating…",
      uploadAvatar: "Change photo",
      uploading: "Uploading…",
      namePlaceholder: "Your name",
      minChars: "Min. 8 characters",
    },
    settings: {
      title: "Settings",
      subtitle: "Manage your preferences and account",
      notifications: "Notifications",
      notificationsDesc: "Choose how to be notified",
      emailNotif: "Account emails",
      emailNotifDesc: "Confirmations, important updates",
      orderNotif: "Order tracking",
      orderNotifDesc: "Order status and delivery",
      promoNotif: "Offers & promotions",
      promoNotifDesc: "New items, sales and exclusive offers",
      language: "Language",
      languageDesc: "Interface language",
      appearance: "Appearance",
      appearanceDesc: "Interface theme",
      light: "☀️ Light",
      dark: "🌙 Dark",
      system: "🌓 System",
      french: "🇫🇷 Français",
      english: "🇬🇧 English",
      save: "Save preferences",
      saved: "Saved",
      dangerZone: "Danger zone",
      dangerZoneDesc: "Irreversible actions",
      deleteAccount: "Delete my account",
      deleteDesc: "All your data will be permanently deleted",
      delete: "Delete",
      confirm: "Confirm",
      cancel: "Cancel",
    },
    stats: {
      title: "My Statistics",
      subtitle: "Overview of your shopping activity",
      totalOrders: "Total orders",
      delivered: "Delivered",
      inProgress: "In progress",
      totalSpent: "Total spent",
      monthlySpend: "Monthly spending",
      statusBreakdown: "Status breakdown",
      avgOrder: "Average order",
      noData: "No data yet",
      noOrders: "No orders",
    },
  },
} as const;

type Translations = typeof translations.fr;
type I18nCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
};

const I18nContext = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "fr";
    try {
      const stored = localStorage.getItem("monovida-lang") as Lang | null;
      if (stored === "fr" || stored === "en") return stored;
    } catch {}
    return "fr";
  });

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("monovida-lang", l);
    } catch {}
  }, []);

  const t = translations[lang] as Translations;

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
