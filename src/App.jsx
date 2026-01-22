import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  ShoppingBag, 
  Utensils, 
  User, 
  LogOut, 
  Heart, 
  ExternalLink,
  Calculator,
  Download,
  X,
  Sparkles,
  Send,
  Loader,
  Dumbbell,
  Target,
  Droplets,
  Zap,
  CheckCircle2,
  Bell,
  Play,
  Ruler,
  Globe,
  Video,
  Users,
  Award,
  TrendingUp,
  CheckSquare,
  Square,
  Plus,
  Minus,
  AlarmClock,
  PartyPopper
} from 'lucide-react';

// ==========================================
// --- CONFIGURAZIONE E COSTANTI GLOBALI ---
// ==========================================

const MY_SHOP_LINK = "https://goactive.shop/fr";
const MY_WHATSAPP = "https://wa.me/393895635710"; 
const LOGO_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Herbalife_Nutrition_logo_2016.svg/800px-Herbalife_Nutrition_logo_2016.svg.png"; 
const GEMINI_API_KEY = ""; 
const ACTIVE_USERS_COUNT = 1542; // Contatore utenti attivi simulato

// --- VIDEO YOUTUBE (Canale Ufficiale) ---
const WORKOUT_VIDEOS = [
  { id: 'v1', title: 'H24 - Allenamento Funzionale', youtubeId: 'J9j8gJ2_Xk0' }, 
  { id: 'v2', title: 'Recupero Muscolare con CR7', youtubeId: '2Jj8gJ2_Xk0' },
  { id: 'v3', title: 'Stretching e Benessere', youtubeId: '3Jj8gJ2_Xk0' }
];

// --- DATI NOTIFICHE ---
const NOTIFICATIONS_DATA = [
  { id: 1, type: 'promo', title: 'Ambassador Program', text: 'Diventa Ambassador e ottieni il 50% di sconto!', date: 'Adesso', icon: Award, color: 'text-yellow-600 bg-yellow-50' },
  { id: 2, type: 'recipe', title: 'Nuova Ricetta!', text: 'Prova i Pancake Proteici al Cocco.', date: '2 ore fa', icon: Utensils, color: 'text-orange-500 bg-orange-50' },
  { id: 3, type: 'video', title: 'Nuovo Video H24', text: 'Guarda i benefici di Rebuild Strength.', date: 'Ieri', icon: Video, color: 'text-blue-500 bg-blue-50' },
  { id: 4, type: 'tip', title: 'Consiglio Acquisto', text: 'Hai finito le scorte? Ordina ora.', date: '2 giorni fa', icon: ShoppingBag, color: 'text-green-500 bg-green-50' }
];

// --- TRADUZIONI ---
const LANGUAGE_ORDER = ['fr', 'nl', 'en', 'it'];

const LANGUAGES = {
  fr: { label: 'Français', flag: '🇫🇷' },
  nl: { label: 'Nederlands', flag: '🇳🇱' },
  en: { label: 'English', flag: '🇬🇧' },
  it: { label: 'Italiano', flag: '🇮🇹' }
};

const TRANSLATIONS = {
  fr: {
    nav: { home: 'Accueil', programs: 'Plans', fitness: 'Sport', coach: 'Coach IA', profile: 'Profil' },
    home: { 
      hello: 'Salut', ready: 'Prêt à être actif aujourd\'hui ?', hydration: 'Hydratation', shop: 'BOUTIQUE OFFICIELLE', buy: 'Commander les produits', recipes: 'Recettes', featured: 'En vedette', ambassador_card: 'Programme Ambassadeur', ambassador_desc: 'Devenez distributeur & économisez', active_users: 'Membres Actifs',
      hydr_goal: 'Objectif : 2.5L', hydr_add: 'Ajouter 250ml', hydr_remind: 'Rappel', hydr_congrats: 'Félicitations ! Objectif atteint ! 🎉', hydr_remind_on: 'Rappel activé (1h)'
    },
    login: { welcome: 'Bienvenue !', join: 'Rejoignez Go Active', name: 'Nom complet', email: 'E-mail', pass: 'Mot de passe', login: 'Connexion', register: 'S\'inscrire', switch_login: 'Déjà un compte ? Connexion', switch_reg: 'Nouveau client ? S\'inscrire', distributor: 'Distributeur Indépendant', remember_me: 'Se souvenir de moi' },
    coach: { title: 'Coach Business & Bien-être', subtitle: 'Produits, Communauté & Revenus', intro: 'Je suis là pour vous aider avec les produits, la communauté et pour gagner un revenu supplémentaire.', processing: 'Traitement...', placeholder: 'Question sur produits ou business...' },
    fitness: { title: 'Fitness IA', generate: 'Générer Entraînement', goal: 'Objectif', level: 'Niveau', create: 'Créer Programme', loading: 'Génération...', buy_h24: 'Acheter gamme H24', body_check: 'Analyse Corporelle', measures: 'Vos Mesures', calculate: 'Calculer Analyse IA', videos: 'Tutoriels Vidéo', step1: 'Étape 1', step2: 'Étape 2', basic_data: 'Données de base', config: 'Configuration' },
    programs: { title: 'Vos Plans', subtitle: 'Nutrition', daily: 'Plan Journalier', guidelines: 'Lignes Directrices', supplements: 'Suppléments Recommandés' },
    profile: { title: 'Votre Profil', member: 'Membre Go Active', bmi: 'Calculateur IMC', weight: 'Poids (kg)', height: 'Taille (cm)', calc_now: 'Calculer', install: 'Installer Go Active', install_sub: 'Ajouter à l\'écran d\'accueil', show_how: 'Montrer comment', contact: 'Contacter le Coach', help_plan: 'Besoin d\'aide ?', logout: 'Déconnexion', change_lang: 'Changer la langue' },
    notif: { title: 'Notifications', empty: 'Pas de nouvelles notifications' },
    ambassador: { title: 'Programme Ambassadeur', subtitle: 'Opportunité Business', invite: 'Invitez un ami ou un proche', benefit1: 'Achetez 2 kits de 21 jours', benefit2: 'Activez le Code de Réduction Officiel', benefit3: 'Jusqu\'à 50% de remise évolutive', call_to_action: 'Devenir Ambassadeur', desc: 'Créez votre groupe de clients fidèles et commencez votre activité.' }
  },
  nl: {
    nav: { home: 'Home', programs: 'Plannen', fitness: 'Sport', coach: 'Coach AI', profile: 'Profiel' },
    home: { 
      hello: 'Hallo', ready: 'Klaar om actief te zijn?', hydration: 'Hydratatie', shop: 'OFFICIËLE WINKEL', buy: 'Bestel producten', recipes: 'Recepten', featured: 'Uitgelicht', ambassador_card: 'Ambassadeur Programma', ambassador_desc: 'Word distributeur & bespaar', active_users: 'Actieve Leden',
      hydr_goal: 'Doel: 2.5L', hydr_add: 'Voeg 250ml toe', hydr_remind: 'Herinnering', hydr_congrats: 'Gefeliciteerd! Doel bereikt! 🎉', hydr_remind_on: 'Herinnering aan (1u)'
    },
    login: { welcome: 'Welkom!', join: 'Word lid van Go Active', name: 'Volledige naam', email: 'E-mail', pass: 'Wachtwoord', login: 'Inloggen', register: 'Registreren', switch_login: 'Al een account? Inloggen', switch_reg: 'Nieuwe klant? Registreer hier', distributor: 'Onafhankelijk Distributeur', remember_me: 'Onthoud mij' },
    coach: { title: 'Business & Wellness Coach', subtitle: 'Producten, Community & Verdiensten', intro: 'Ik ben hier om te helpen met producten, de community en om extra inkomsten te genereren.', processing: 'Verwerken...', placeholder: 'Vraag over producten of business...' },
    fitness: { title: 'Fitness AI', generate: 'Workout Genereren', goal: 'Doel', level: 'Niveau', create: 'Maak Schema', loading: 'Genereren...', buy_h24: 'Koop H24 Serie', body_check: 'Lichaamsanalyse', measures: 'Uw Maten', calculate: 'Bereken AI Analyse', videos: 'Video Tutorials', step1: 'Stap 1', step2: 'Stap 2', basic_data: 'Basisgegevens', config: 'Configuratie' },
    programs: { title: 'Uw Plannen', subtitle: 'Voeding', daily: 'Dagelijks Plan', guidelines: 'Richtlijnen', supplements: 'Aanbevolen Supplementen' },
    profile: { title: 'Uw Profiel', member: 'Go Active Lid', bmi: 'BMI Calculator', weight: 'Gewicht (kg)', height: 'Lengte (cm)', calc_now: 'Bereken Nu', install: 'Installeer Go Active', install_sub: 'Toevoegen aan startscherm', show_how: 'Toon hoe', contact: 'Contacteer Coach', help_plan: 'Hulp nodig?', logout: 'Uitloggen', change_lang: 'Taal wijzigen' },
    notif: { title: 'Meldingen', empty: 'Geen nieuwe meldingen' },
    ambassador: { title: 'Ambassadeur Programma', subtitle: 'Business Mogelijkheid', invite: 'Nodig een vriend of familielid uit', benefit1: 'Koop 2 kits van 21 dagen', benefit2: 'Activeer de Officiële Kortingscode', benefit3: 'Tot 50% oplopende korting', call_to_action: 'Word Ambassadeur', desc: 'Creëer uw groep van loyale klanten en start uw bedrijf.' }
  },
  en: {
    nav: { home: 'Home', programs: 'Plans', fitness: 'Sport', coach: 'Coach AI', profile: 'Profile' },
    home: { 
      hello: 'Hello', ready: 'Ready to be active today?', hydration: 'Hydration', shop: 'OFFICIAL SHOP', buy: 'Order products', recipes: 'Recipes', featured: 'Featured', ambassador_card: 'Ambassador Program', ambassador_desc: 'Become a distributor & save', active_users: 'Active Members',
      hydr_goal: 'Goal: 2.5L', hydr_add: 'Add 250ml', hydr_remind: 'Reminder', hydr_congrats: 'Congrats! Goal reached! 🎉', hydr_remind_on: 'Reminder ON (1h)'
    },
    login: { welcome: 'Welcome!', join: 'Join Go Active', name: 'Full Name', email: 'Email', pass: 'Password', login: 'Login', register: 'Register', switch_login: 'Already have an account? Login', switch_reg: 'New customer? Register here', distributor: 'Independent Distributor', remember_me: 'Remember me' },
    coach: { title: 'Business & Wellness Coach', subtitle: 'Products, Community & Earnings', intro: 'I am here to help with products, join the community and show you how to earn extra income.', processing: 'Processing...', placeholder: 'Ask about products or business...' },
    fitness: { title: 'Fitness AI', generate: 'Generate Workout', goal: 'Goal', level: 'Level', create: 'Create Plan', loading: 'Generating...', buy_h24: 'Buy H24 Series', body_check: 'Body Analysis', measures: 'Your Measures', calculate: 'Calculate AI Analysis', videos: 'Video Tutorials', step1: 'Step 1', step2: 'Step 2', basic_data: 'Basic Data', config: 'Configuration' },
    programs: { title: 'Your Plans', subtitle: 'Nutrition', daily: 'Daily Plan', guidelines: 'Guidelines', supplements: 'Recommended Supplements' },
    profile: { title: 'Your Profile', member: 'Go Active Member', bmi: 'BMI Calculator', weight: 'Weight (kg)', height: 'Height (cm)', calc_now: 'Calculate Now', install: 'Install Go Active', install_sub: 'Add to home screen', show_how: 'Show me how', contact: 'Contact Coach', help_plan: 'Need help?', logout: 'Logout', change_lang: 'Change Language' },
    notif: { title: 'Notifications', empty: 'No new notifications' },
    ambassador: { title: 'Ambassador Program', subtitle: 'Business Opportunity', invite: 'Invite a friend or family member', benefit1: 'Buy 2x 21-day kits', benefit2: 'Activate Official Discount Code', benefit3: 'Up to 50% scalable discount', call_to_action: 'Become an Ambassador', desc: 'Create your loyal customer group and start your business.' }
  },
  it: {
    nav: { home: 'Home', programs: 'Piani', fitness: 'Sport', coach: 'Coach AI', profile: 'Profilo' },
    home: { 
      hello: 'Ciao', ready: 'Pronto per essere attivo oggi?', hydration: 'Idratazione', shop: 'SHOP UFFICIALE', buy: 'Ordina i prodotti', recipes: 'Ricettario', featured: 'In evidenza', ambassador_card: 'Programma Ambassador', ambassador_desc: 'Diventa distributore & risparmia', active_users: 'Membri Attivi',
      hydr_goal: 'Obiettivo: 2.5L', hydr_add: 'Aggiungi 250ml', hydr_remind: 'Promemoria', hydr_congrats: 'Complimenti! Obiettivo raggiunto! 🎉', hydr_remind_on: 'Promemoria Attivo (1h)'
    },
    login: { welcome: 'Benvenuto!', join: 'Unisciti a Go Active', name: 'Nome Completo', email: 'Email', pass: 'Password', login: 'Accedi', register: 'Registrati', switch_login: 'Hai già un account? Accedi', switch_reg: 'Nuovo cliente? Registrati qui', distributor: 'Distributore Indipendente', remember_me: 'Ricordami' },
    coach: { title: 'Coach Business & Wellness', subtitle: 'Prodotti, Community e Guadagni', intro: 'Sono qui per aiutarti coi prodotti, integrarti nella community e mostrarti come guadagnare un extra.', processing: 'Sto elaborando...', placeholder: 'Chiedi su prodotti o business...' },
    fitness: { title: 'Fitness AI', generate: 'Genera Allenamento', goal: 'Obiettivo', level: 'Livello', create: 'Crea Scheda', loading: 'Generazione...', buy_h24: 'Acquista linea H24', body_check: 'Analisi Corporea', measures: 'Le tue Misure', calculate: 'Calcola Analisi AI', videos: 'Video Tutorial', step1: 'Step 1', step2: 'Step 2', basic_data: 'Dati Base', config: 'Configurazione' },
    programs: { title: 'I Tuoi Piani', subtitle: 'Nutrizione', daily: 'Piano Giornaliero', guidelines: 'Linee Guida', supplements: 'Integrazione Consigliata' },
    profile: { title: 'Il Tuo Profilo', member: 'Membro Go Active', bmi: 'Calcolatore BMI', weight: 'Peso (kg)', height: 'Altezza (cm)', calc_now: 'Calcola Ora', install: 'Installa Go Active', install_sub: 'Aggiungi alla home', show_how: 'Mostra come fare', contact: 'Contatta il Coach', help_plan: 'Hai bisogno di aiuto?', logout: 'Disconnetti', change_lang: 'Cambia Lingua' },
    notif: { title: 'Notifiche', empty: 'Nessuna nuova notifica' },
    ambassador: { title: 'Programma Ambassador', subtitle: 'Opportunità Business', invite: 'Invita un amico o familiare', benefit1: 'Acquista 2 kit da 21 giorni', benefit2: 'Attiva il Codice Sconto Ufficiale', benefit3: 'Sconti scalabili fino al 50%', call_to_action: 'Diventa Ambassador', desc: 'Crea il tuo gruppo di consumatori fidelizzati e avvia la tua attività.' }
  }
};

// --- DATI PIANI NUTRIZIONALI ---
const NUTRITION_PLANS_DATA = {
  wellness: {
    id: 'wellness',
    icon: Heart,
    color: 'bg-green-100 text-green-700',
    content: {
      it: { title: 'Benessere', description: 'Energia e vitalità.', schedule: [{ time: 'Colazione', action: 'Shake F1 + PDM + Aloe + Tè' }, { time: 'Pranzo', action: 'Pasto Equilibrato' }, { time: 'Cena', action: 'Pasto Leggero' }] },
      en: { title: 'Wellness', description: 'Energy and vitality.', schedule: [{ time: 'Breakfast', action: 'Shake F1 + PDM + Aloe + Tea' }, { time: 'Lunch', action: 'Balanced Meal' }, { time: 'Dinner', action: 'Light Meal' }] },
      fr: { title: 'Bien-être', description: 'Énergie et vitalité.', schedule: [{ time: 'Pt. Déj', action: 'Shake F1 + PDM + Aloé + Thé' }, { time: 'Déjeuner', action: 'Repas Équilibré' }, { time: 'Dîner', action: 'Repas Léger' }] },
      nl: { title: 'Welzijn', description: 'Energie en vitaliteit.', schedule: [{ time: 'Ontbijt', action: 'Shake F1 + PDM + Aloë + Thee' }, { time: 'Lunch', action: 'Evenwichtige Maaltijd' }, { time: 'Diner', action: 'Lichte Maaltijd' }] }
    },
    supplements: ['Formula 2', 'Herbalifeline Max', 'RoseGuard']
  },
  weightloss: {
    id: 'weightloss',
    icon: Target,
    color: 'bg-orange-100 text-orange-700',
    content: {
      it: { title: 'Perdita Peso', description: 'Ritrova la tua forma.', schedule: [{ time: 'Colazione', action: 'Shake F1 + PDM' }, { time: 'Pranzo', action: 'Shake F1 O Pasto Sano' }, { time: 'Cena', action: 'Pasto Sano O Shake F1' }] },
      en: { title: 'Weight Loss', description: 'Get back in shape.', schedule: [{ time: 'Breakfast', action: 'Shake F1 + PDM' }, { time: 'Lunch', action: 'Shake F1 OR Healthy Meal' }, { time: 'Dinner', action: 'Healthy Meal OR Shake F1' }] },
      fr: { title: 'Perte de Poids', description: 'Retrouvez la forme.', schedule: [{ time: 'Pt. Déj', action: 'Shake F1 + PDM' }, { time: 'Déjeuner', action: 'Shake F1 OU Repas Sain' }, { time: 'Dîner', action: 'Repas Sain OU Shake F1' }] },
      nl: { title: 'Gewichtsverlies', description: 'Kom weer in vorm.', schedule: [{ time: 'Ontbijt', action: 'Shake F1 + PDM' }, { time: 'Lunch', action: 'Shake F1 OF Gezonde Maaltijd' }, { time: 'Diner', action: 'Gezonde Maaltijd OF Shake F1' }] }
    },
    supplements: ['Thermo Complete', 'Multi-fibre', 'Phyto Complete']
  },
  muscle: {
    id: 'muscle',
    icon: Dumbbell,
    color: 'bg-blue-100 text-blue-700',
    content: {
      it: { title: 'Massa Muscolare', description: 'Forza e volume.', schedule: [{ time: 'Colazione', action: 'Pasto + Shake F1' }, { time: 'Pranzo', action: 'Pasto + Shake F1' }, { time: 'Cena', action: 'Pasto + Shake F1' }] },
      en: { title: 'Muscle Mass', description: 'Strength and volume.', schedule: [{ time: 'Breakfast', action: 'Meal + Shake F1' }, { time: 'Lunch', action: 'Meal + Shake F1' }, { time: 'Dinner', action: 'Meal + Shake F1' }] },
      fr: { title: 'Masse Musculaire', description: 'Force et volume.', schedule: [{ time: 'Pt. Déj', action: 'Repas + Shake F1' }, { time: 'Déjeuner', action: 'Repas + Shake F1' }, { time: 'Dîner', action: 'Repas + Shake F1' }] },
      nl: { title: 'Spiermassa', description: 'Kracht en volume.', schedule: [{ time: 'Ontbijt', action: 'Maaltijd + Shake F1' }, { time: 'Lunch', action: 'Maaltijd + Shake F1' }, { time: 'Diner', action: 'Maaltijd + Shake F1' }] }
    },
    supplements: ['H24 Rebuild Strength', 'H24 CR7 Drive', 'Formula 1 Sport']
  }
};

// --- RICETTE ---
const RECIPES = [
  {
    id: 1,
    title: "Frullato Ciocco-Banana Power",
    category: "Frullati",
    calories: 200,
    protein: "28g",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&q=80&w=300",
    ingredients: ["2 misurini Formula 1 Cacao", "2 misurini Protein Drink Mix", "300ml acqua", "1/2 banana", "Ghiaccio"],
    description: "Perfetto per il recupero post-allenamento."
  },
  {
    id: 2,
    title: "Delizia ai Frutti Rossi",
    category: "Frullati",
    calories: 205,
    protein: "24g",
    image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?auto=format&fit=crop&q=80&w=300",
    ingredients: ["2 misurini F1 Vaniglia", "2 misurini Protein Drink Mix", "300ml acqua", "Frutti di bosco"],
    description: "Fresco, leggero e ricco di antiossidanti."
  },
];

// ==========================================
// --- COMPONENTI UI (MODALI E SCHERMATE) ---
// ==========================================

const InstallModal = ({ isOpen, onClose, t }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        <div className="flex flex-col items-center text-center">
          <img src={LOGO_URL} alt="Logo" className="h-16 mb-4 object-contain" />
          <h3 className="text-xl font-bold text-gray-800 mb-1">{t.profile.install}</h3>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-4">{t.login.distributor}</p>
          <button onClick={onClose} className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors">OK</button>
        </div>
      </div>
    </div>
  );
};

const AmbassadorModal = ({ isOpen, onClose, t }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-sm rounded-3xl p-0 shadow-2xl relative overflow-hidden">
        
        {/* Header con gradiente */}
        <div className="bg-gradient-to-r from-yellow-500 to-amber-600 p-6 text-white text-center relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white">
            <X size={24} />
          </button>
          <Award size={48} className="mx-auto mb-2 text-white/90" />
          <h2 className="text-2xl font-bold">{t.ambassador.title}</h2>
          <p className="text-yellow-100 text-xs font-medium uppercase tracking-widest">{t.ambassador.subtitle}</p>
        </div>

        <div className="p-6">
          <p className="text-center text-gray-600 text-sm mb-6">
             {t.ambassador.desc}
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
              <div className="bg-white p-2 rounded-full shadow-sm text-yellow-600 font-bold">1</div>
              <div>
                <h4 className="font-bold text-gray-800 text-sm">{t.ambassador.invite}</h4>
                <p className="text-xs text-gray-500">{t.ambassador.benefit1}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
              <div className="bg-white p-2 rounded-full shadow-sm text-yellow-600 font-bold">2</div>
              <div>
                <h4 className="font-bold text-gray-800 text-sm">{t.ambassador.benefit2}</h4>
                <p className="text-xs text-gray-500">Codice ID Herbalife</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
              <div className="bg-white p-2 rounded-full shadow-sm text-yellow-600 font-bold">3</div>
              <div>
                <h4 className="font-bold text-gray-800 text-sm">{t.ambassador.benefit3}</h4>
                <p className="text-xs text-gray-500">25% - 35% - 42% - 50%</p>
              </div>
            </div>
          </div>

          <button onClick={() => window.open(MY_WHATSAPP, '_blank')} className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-xl">
             <Users size={18} /> {t.ambassador.call_to_action}
          </button>
        </div>
      </div>
    </div>
  );
};

const Navigation = ({ activeTab, setActiveTab, t }: any) => {
  const tabs = [
    { id: 'home', icon: Leaf, label: t.nav.home },
    { id: 'programs', icon: CheckCircle2, label: t.nav.programs },
    { id: 'fitness', icon: Dumbbell, label: t.nav.fitness },
    { id: 'coach', icon: Sparkles, label: t.nav.coach },
    { id: 'profile', icon: User, label: t.nav.profile },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-3 flex justify-around items-center z-50 pb-safe shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1 transition-colors duration-200 w-16 ${
            activeTab === tab.id ? 'text-green-600' : 'text-gray-400 hover:text-green-500'
          }`}
        >
          <tab.icon size={22} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          <span className="text-[9px] font-medium truncate w-full text-center">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

const LoginScreen = ({ onLogin, language, setLanguage }: any) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [rememberMe, setRememberMe] = useState(true); 
  const [imgError, setImgError] = useState(false);
  const t = TRANSLATIONS[language as keyof typeof TRANSLATIONS];

  const handleSubmit = (e: any) => {
    e.preventDefault();
    onLogin(isRegister ? formData.name : 'Stefano Esposti', rememberMe);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        {LANGUAGE_ORDER.map(lang => (
           <button 
             key={lang} 
             onClick={() => setLanguage(lang)}
             className={`w-8 h-8 rounded-full flex items-center justify-center text-lg border ${language === lang ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'}`}
           >
             {LANGUAGES[lang as keyof typeof LANGUAGES].flag}
           </button>
        ))}
      </div>

      <div className="w-full max-w-md z-10">
        <div className="flex flex-col items-center mb-10">
          {!imgError && (
            <img 
              src={LOGO_URL} 
              alt="Herbalife Nutrition" 
              className="h-28 mb-4 object-contain drop-shadow-sm" 
              onError={(e: any) => { 
                e.target.style.display = 'none'; 
                setImgError(true); 
              }} 
            />
          )}
          
          {imgError && (
             <div className="mb-6 text-center animate-in zoom-in duration-300">
                <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400 tracking-tight" style={{ fontFamily: 'sans-serif' }}>Go Active</h1>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-1 block">Wellness Community</span>
             </div>
          )}

          <div className="px-3 py-1 bg-gray-100 rounded-full border border-gray-200 mt-2">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">{t.login.distributor}</p>
          </div>
        </div>
        
        <div className="bg-white p-2 rounded-3xl">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
            {isRegister ? t.login.join : t.login.welcome}
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            {isRegister && (
              <input 
                type="text" placeholder={t.login.name} required 
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            )}
            <input 
              type="email" placeholder={t.login.email} required 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" 
            />
            <input 
              type="password" placeholder={t.login.pass} required 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" 
            />
            
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setRememberMe(!rememberMe)}>
              {rememberMe ? <CheckSquare size={20} className="text-green-600" /> : <Square size={20} className="text-gray-400" />}
              <span className="text-sm text-gray-600 select-none">{t.login.remember_me}</span>
            </div>

            <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 shadow-lg shadow-green-200">
              {isRegister ? t.login.register : t.login.login}
            </button>
          </form>
          <div className="mt-6 text-center">
            <button onClick={() => setIsRegister(!isRegister)} className="text-green-600 font-medium hover:underline text-sm">
              {isRegister ? t.login.switch_login : t.login.switch_reg}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProgramsScreen = ({ language }: any) => {
  const [selectedPlan, setSelectedPlan] = useState('wellness');
  const t = TRANSLATIONS[language as keyof typeof TRANSLATIONS];
  const plan = NUTRITION_PLANS_DATA[selectedPlan as keyof typeof NUTRITION_PLANS_DATA];
  // @ts-ignore
  const content = plan.content[language];

  return (
    <div className="pb-24 pt-6 px-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{t.programs.title}</h2>
        <span className="text-[10px] text-gray-400 font-bold uppercase border border-gray-200 px-2 py-1 rounded">{t.programs.subtitle}</span>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
        {Object.values(NUTRITION_PLANS_DATA).map((p: any) => (
          <button
            key={p.id}
            onClick={() => setSelectedPlan(p.id)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
              selectedPlan === p.id ? `${p.color} shadow-md border-2 border-white` : 'bg-white text-gray-500 border border-gray-100'
            }`}
          >
            <p.icon size={18} /> {p.content[language].title}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{content.title}</h3>
        <p className="text-gray-500 text-sm mb-6">{content.description}</p>

        <h4 className="font-bold text-gray-800 text-sm uppercase mb-3 flex items-center gap-2">
          <Utensils size={16} className="text-green-600" /> {t.programs.daily}
        </h4>
        <div className="space-y-4 mb-8">
          {content.schedule.map((item: any, i: number) => (
            <div key={i} className="flex gap-4">
              <div className="w-20 text-xs font-bold text-gray-400 py-1">{item.time}</div>
              <div className="flex-1 pb-4 border-b border-gray-50 last:border-0">
                <div className="font-bold text-gray-800 text-sm">{item.action}</div>
              </div>
            </div>
          ))}
        </div>

        <h4 className="font-bold text-gray-800 text-sm uppercase mb-3 flex items-center gap-2">
          <Zap size={16} className="text-purple-600" /> {t.programs.supplements}
        </h4>
        <div className="grid grid-cols-1 gap-2">
          {plan.supplements.map((supp: string, i: number) => (
            <div key={i} className="bg-gray-50 px-4 py-3 rounded-xl text-sm text-gray-700 font-medium flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> {supp}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FitnessScreen = ({ language }: any) => {
  const [activeTab, setActiveTab] = useState('workout');
  const [goal, setGoal] = useState('Tonificazione');
  const [level, setLevel] = useState('Principiante');
  const [workout, setWorkout] = useState<string | null>(null);
  const [stats, setStats] = useState({ 
    age: '', height: '', weight: '', activity: 'Sedentario',
    shoulders: '', chest: '', arm: '', waist: '', belly: '', hip: '', thigh: ''
  });
  const [bodyAnalysis, setBodyAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const t = TRANSLATIONS[language as keyof typeof TRANSLATIONS];

  const generateWorkout = async () => {
    if (!GEMINI_API_KEY) { setWorkout("⚠️ API Key missing."); return; }
    setLoading(true); setWorkout(null);

    const prompt = `Act as an Herbalife Personal Trainer. Create a short workout.
    Language: ${LANGUAGES[language as keyof typeof LANGUAGES].label}.
    Goal: ${goal}, Level: ${level}.
    Rules: Include Herbalife H24 products (CR7 Drive, Rebuild Strength). Use emojis.`;

    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await res.json();
      setWorkout(data.candidates?.[0]?.content?.parts?.[0]?.text);
    } catch (e) { setWorkout("Error."); } finally { setLoading(false); }
  };

  const analyzeBody = async () => {
     if (!GEMINI_API_KEY) return;
    setLoading(true); setBodyAnalysis(null);

    const prompt = `Wellness Coach Analysis. Language: ${LANGUAGES[language as keyof typeof LANGUAGES].label}.
    Data: Age ${stats.age}, Height ${stats.height}cm, Weight ${stats.weight}kg, Activity ${stats.activity}.
    Measures: Shoulders ${stats.shoulders}cm, Chest ${stats.chest}cm, Arms ${stats.arm}cm, Waist ${stats.waist}cm, Belly/Abdomen ${stats.belly}cm, Hips ${stats.hip}cm, Thighs ${stats.thigh}cm.
    Provide detailed body composition estimate, specific nutritional advice (Herbalife products), and workout tip based on body type.`;

    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await res.json();
      setBodyAnalysis(data.candidates?.[0]?.content?.parts?.[0]?.text);
    } catch (e) { setBodyAnalysis("Error."); } finally { setLoading(false); }
  };

  return (
    <div className="pb-24 pt-6 px-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{t.fitness.title}</h2>
        <span className="text-[10px] text-gray-400 font-bold uppercase border border-gray-200 px-2 py-1 rounded">H24 Series</span>
      </div>

      <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
        <button onClick={() => setActiveTab('workout')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'workout' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>Workout AI</button>
        <button onClick={() => setActiveTab('bodycheck')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'bodycheck' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>{t.fitness.body_check}</button>
        <button onClick={() => setActiveTab('videos')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'videos' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>{t.fitness.videos}</button>
      </div>

      {activeTab === 'workout' && (
        <div className="bg-gray-900 rounded-3xl p-6 text-white mb-6 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-bold text-gray-300 uppercase mb-3 flex items-center gap-2 border-b border-gray-700 pb-2">
                <span className="w-5 h-5 rounded-full bg-green-500 text-gray-900 flex items-center justify-center text-[10px]">1</span> 
                {t.fitness.step1}: {t.fitness.config}
            </h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-xs text-gray-400 uppercase font-bold mb-1 block">{t.fitness.goal}</label>
                <select onChange={e => setGoal(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none">
                  <option>Tonification</option>
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase font-bold mb-1 block">{t.fitness.level}</label>
                <select onChange={e => setLevel(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
            <button onClick={generateWorkout} disabled={loading} className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
              {loading ? <Loader className="animate-spin" size={20} /> : <Dumbbell size={20} />}
              {loading ? t.fitness.loading : t.fitness.create}
            </button>
          </div>
          {workout && (
            <div className="mt-6 pt-6 border-t border-gray-700 prose prose-invert prose-sm">
               <div className="whitespace-pre-line">{workout}</div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'bodycheck' && (
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Ruler className="text-green-600"/> {t.fitness.measures}
          </h3>
          <p className="text-xs text-gray-500 mb-6">Inserisci i dati per un'analisi precisa con AI.</p>
          
          <h4 className="text-xs font-bold text-gray-400 uppercase mb-3 flex items-center gap-2 border-b border-gray-100 pb-1 mt-4">
             <span className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[10px]">1</span> 
             {t.fitness.step1}: {t.fitness.basic_data}
          </h4>
          <div className="grid grid-cols-2 gap-4 mb-6">
             <input type="number" placeholder={t.profile.weight} className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, weight: e.target.value})} />
             <input type="number" placeholder={t.profile.height} className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, height: e.target.value})} />
             <input type="number" placeholder="Età / Age" className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, age: e.target.value})} />
             <select className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, activity: e.target.value})}>
               <option>Sedentario</option>
               <option>Attivo</option>
               <option>Sportivo</option>
             </select>
          </div>
          
          <h4 className="text-xs font-bold text-gray-400 uppercase mb-3 flex items-center gap-2 border-b border-gray-100 pb-1">
             <span className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[10px]">2</span> 
             {t.fitness.step2}: Circonferenze (cm)
          </h4>
          <div className="grid grid-cols-2 gap-4 mb-6">
             <input type="number" placeholder="Spalle / Shoulders" className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, shoulders: e.target.value})} />
             <input type="number" placeholder="Torace / Chest" className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, chest: e.target.value})} />
             <input type="number" placeholder="Braccio / Arm" className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, arm: e.target.value})} />
             <input type="number" placeholder="Vita / Waist" className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, waist: e.target.value})} />
             <input type="number" placeholder="Pancia / Belly" className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, belly: e.target.value})} />
             <input type="number" placeholder="Fianchi / Hips" className="bg-gray-50 p-3 rounded-xl text-sm outline-none" onChange={e => setStats({...stats, hip: e.target.value})} />
             <input type="number" placeholder="Coscia / Thigh" className="bg-gray-50 p-3 rounded-xl text-sm outline-none full-col" onChange={e => setStats({...stats, thigh: e.target.value})} />
          </div>

          <button onClick={analyzeBody} disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 mb-4">
              {loading ? <Loader className="animate-spin" size={20} /> : <Sparkles size={20} />}
              {loading ? t.coach.processing : t.fitness.calculate}
          </button>
          {bodyAnalysis && (
            <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 prose prose-sm text-gray-800">
               <div className="whitespace-pre-line">{bodyAnalysis}</div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'videos' && (
        <div className="space-y-4">
          {WORKOUT_VIDEOS.map(video => (
            <div key={video.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200">
               <div className="relative pb-[56.25%] h-0">
                  <iframe 
                    className="absolute top-0 left-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${video.youtubeId}`} 
                    title={video.title}
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
               </div>
               <div className="p-4 flex items-center gap-3">
                 <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600"><Play size={14} fill="currentColor"/></div>
                 <span className="font-bold text-gray-800 text-sm">{video.title}</span>
               </div>
            </div>
          ))}
          <div className="text-center mt-4">
            <p className="text-xs text-gray-400">Video Ufficiali Herbalife Nutrition</p>
          </div>
        </div>
      )}
    </div>
  );
};

const CoachScreen = ({ user, language }: any) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const t = TRANSLATIONS[language as keyof typeof TRANSLATIONS];

  const callGemini = async () => {
    if (!prompt) return;
    if (!GEMINI_API_KEY) { setResponse("⚠️ API Key Missing"); return; }
    setLoading(true); setResponse(null);
    
    const systemPrompt = `You are a Virtual Coach for "Go Active", Herbalife distributor.
    Language: ${LANGUAGES[language as keyof typeof LANGUAGES].label}.
    Topic: Products, Community, Business Opportunity.
    Tone: Enthusiastic, Friendly, use Emojis.`;
    
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: `${systemPrompt}\nUser: ${prompt}` }] }] })
      });
      const data = await res.json();
      setResponse(data.candidates?.[0]?.content?.parts?.[0]?.text || "Error");
    } catch (error) { setResponse("Connection error."); } finally { setLoading(false); setPrompt(''); }
  };

  return (
    <div className="pb-24 pt-6 px-6 animate-in fade-in duration-500 flex flex-col h-screen max-h-[85vh]">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">{t.coach.title}</h2>
          <p className="text-xs text-gray-500">{t.coach.subtitle}</p>
        </div>
        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600"><Sparkles size={20} /></div>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 pb-4">
        <div className="bg-purple-50 p-4 rounded-2xl rounded-tl-none border border-purple-100 shadow-sm">
          <p className="text-sm text-gray-700"><strong>{user.name.split(' ')[0]}</strong>! 👋 <br/>{t.coach.intro}</p>
        </div>
        {loading && <div className="text-purple-600 p-4 text-sm animate-pulse">{t.coach.processing}</div>}
        {response && <div className="bg-white p-5 rounded-2xl rounded-tl-none border border-green-100 shadow-md prose prose-sm text-gray-700 whitespace-pre-line">{response}</div>}
      </div>
      <div className="mt-2 relative">
        <input type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={t.coach.placeholder} className="w-full bg-white border border-gray-200 pl-4 pr-12 py-4 rounded-2xl shadow-lg outline-none" onKeyPress={(e) => e.key === 'Enter' && callGemini()} />
        <button onClick={callGemini} disabled={loading || !prompt} className="absolute right-2 top-2 bottom-2 bg-purple-600 text-white w-10 rounded-xl flex items-center justify-center"><Send size={18} /></button>
      </div>
    </div>
  );
};

// --- MODALE NOTIFICHE ---
const NotificationModal = ({ isOpen, onClose, t }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-black/20 backdrop-blur-sm animate-in fade-in" onClick={onClose}>
      <div className="w-full max-w-xs bg-white h-full shadow-2xl p-6 animate-in slide-in-from-right duration-300" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">{t.notif.title}</h3>
          <button onClick={onClose}><X size={24} className="text-gray-400" /></button>
        </div>
        <div className="space-y-4 overflow-y-auto max-h-[80vh]">
          {NOTIFICATIONS_DATA.length > 0 ? (
            NOTIFICATIONS_DATA.map(notif => (
              <div key={notif.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 relative hover:bg-gray-100 transition-colors cursor-pointer">
                 <div className="flex justify-between items-start mb-1">
                    <div className={`p-1.5 rounded-lg ${notif.color}`}>
                       <notif.icon size={16} />
                    </div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">{notif.date}</span>
                 </div>
                 <h4 className="font-bold text-sm text-gray-800 mb-1">{notif.title}</h4>
                 <p className="text-xs text-gray-500">{notif.text}</p>
              </div>
            ))
          ) : (
             <p className="text-sm text-gray-400 text-center py-4">{t.notif.empty}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// --- SCHERMATA HOME ---
const HomeScreen = ({ user, setActiveTab, onOpenNotif, onOpenAmbassador, language }: any) => {
  const t = TRANSLATIONS[language as keyof typeof TRANSLATIONS];
  
  // STATO PER IDRATAZIONE
  const [waterIntake, setWaterIntake] = useState(0);
  const [reminderActive, setReminderActive] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);
  const GOAL_WATER = 2500; // ml
  const GLASS_SIZE = 250; // ml

  // Caricamento e Salvataggio Idratazione
  useEffect(() => {
    const today = new Date().toDateString();
    const savedData = JSON.parse(localStorage.getItem('hydration_data') || '{}');
    
    if (savedData.date === today) {
      setWaterIntake(savedData.amount || 0);
    } else {
      setWaterIntake(0); // Reset nuovo giorno
    }
  }, []);

  const updateWater = (amount: number) => {
    const newAmount = Math.max(0, waterIntake + amount);
    setWaterIntake(newAmount);
    
    // Salva
    const today = new Date().toDateString();
    localStorage.setItem('hydration_data', JSON.stringify({ date: today, amount: newAmount }));

    // Controllo Goal
    if (newAmount >= GOAL_WATER && waterIntake < GOAL_WATER) {
      setShowCongrats(true);
      setTimeout(() => setShowCongrats(false), 5000); // Nascondi dopo 5 sec
    }
  };

  const toggleReminder = () => {
    setReminderActive(!reminderActive);
  };

  const progress = Math.min((waterIntake / GOAL_WATER) * 100, 100);

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500 relative">
      {/* CONGRATS OVERLAY */}
      {showCongrats && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center pointer-events-none">
           <PartyPopper size={200} className="text-yellow-400 animate-bounce absolute top-20" />
           <div className="bg-white/90 backdrop-blur p-6 rounded-3xl shadow-2xl text-center border-2 border-yellow-400 animate-in zoom-in duration-300">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Super! 💧</h2>
              <p className="text-gray-600">{t.home.hydr_congrats}</p>
           </div>
        </div>
      )}

      <div className="bg-white pt-6 px-6 pb-4 rounded-b-[30px] shadow-sm border-b border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <img src={LOGO_URL} alt="Logo" className="h-10 object-contain" />
          <div className="flex items-center gap-3">
             <button onClick={onOpenNotif} className="relative w-8 h-8 flex items-center justify-center bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
                <Bell size={18} className="text-gray-600"/>
                {NOTIFICATIONS_DATA.length > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
             </button>
             <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider border border-gray-200 rounded px-1.5 py-0.5">{t.login.distributor}</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800">{t.home.hello}, <span className="text-green-600">{user.name.split(' ')[0]}</span></h1>
        
        {/* Active Users Indicator */}
        <div className="flex items-center gap-2 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <p className="text-xs text-gray-500 font-medium">{ACTIVE_USERS_COUNT} {t.home.active_users}</p>
        </div>

        {/* HYDRATION WIDGET INTERATTIVO */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-5 rounded-2xl text-white shadow-lg shadow-blue-200 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-4">
               <div>
                  <h3 className="font-bold text-sm flex items-center gap-2"><Droplets size={16}/> {t.home.hydration}</h3>
                  <p className="text-[10px] text-blue-100">{t.home.hydr_goal}</p>
               </div>
               <button onClick={toggleReminder} className={`p-2 rounded-full transition-all ${reminderActive ? 'bg-white text-blue-600' : 'bg-blue-700/50 text-blue-200'}`}>
                  <AlarmClock size={16} />
               </button>
            </div>
            
            {reminderActive && <div className="text-[10px] bg-blue-800/30 inline-block px-2 py-1 rounded mb-2 animate-pulse">🔔 {t.home.hydr_remind_on}</div>}

            <div className="flex items-end gap-1 mb-2">
               <span className="text-3xl font-bold">{waterIntake}</span>
               <span className="text-sm font-medium mb-1 opacity-80">/ {GOAL_WATER} ml</span>
            </div>

            <div className="w-full bg-black/20 rounded-full h-3 mb-4 overflow-hidden">
              <div 
                className="bg-white h-full rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="flex gap-2">
               <button onClick={() => updateWater(GLASS_SIZE)} className="flex-1 bg-white text-blue-600 py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1 hover:bg-blue-50 active:scale-95 transition-all">
                  <Plus size={14} /> {t.home.hydr_add}
               </button>
               {waterIntake > 0 && (
                 <button onClick={() => updateWater(-GLASS_SIZE)} className="w-10 bg-blue-700/50 text-white py-2 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-all">
                    <Minus size={14} />
                 </button>
               )}
            </div>
          </div>
          {/* Sfondo decorativo */}
          <Droplets className="absolute -bottom-4 -right-4 text-white/10 w-32 h-32 rotate-12" />
        </div>
      </div>
      
      <div className="px-6">

        {/* --- SHOP CARD (IN EVIDENZA) --- */}
        <div 
          onClick={() => window.open(MY_SHOP_LINK, '_blank')}
          className="bg-gradient-to-r from-green-600 to-emerald-500 p-6 rounded-2xl flex items-center justify-between cursor-pointer shadow-lg shadow-green-200 mb-6 text-white relative overflow-hidden group transform transition-all hover:scale-[1.02]"
        >
          <div className="relative z-10 flex items-center gap-4">
             <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm">
                <ShoppingBag size={28} className="text-white"/>
             </div>
             <div>
               <h4 className="font-extrabold text-lg tracking-tight">{t.home.shop}</h4>
               <p className="text-sm text-green-50 font-medium">{t.home.buy}</p>
             </div>
          </div>
          <div className="bg-white/20 p-2 rounded-full">
            <ExternalLink size={20} />
          </div>
          {/* Decorative background circle */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        </div>
        
        {/* CARD AMBASSADOR */}
        <div onClick={onOpenAmbassador} className="bg-gradient-to-r from-yellow-500 to-amber-600 p-4 rounded-2xl flex items-center gap-4 cursor-pointer shadow-md mb-4 text-white relative overflow-hidden group">
          <div className="relative z-10 flex items-center gap-3">
             <Award size={24} className="text-white"/>
             <div><h4 className="font-bold text-sm">{t.home.ambassador_card}</h4><p className="text-xs text-yellow-100">{t.home.ambassador_desc}</p></div>
          </div>
          <TrendingUp className="absolute right-0 bottom-0 text-white/20 w-16 h-16 translate-x-4 translate-y-4" />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div onClick={() => setActiveTab('programs')} className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-green-100 rounded-full text-green-600 flex items-center justify-center"><CheckCircle2 size={24} /></div><span className="font-semibold text-gray-800 text-sm">{t.nav.programs}</span>
          </div>
          <div onClick={() => setActiveTab('fitness')} className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-gray-900 rounded-full text-white flex items-center justify-center"><Dumbbell size={24} /></div><span className="font-semibold text-gray-800 text-sm">{t.nav.fitness}</span>
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><Utensils size={18} className="text-orange-500" /> {t.home.recipes}</h3>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-center">
          <img src={RECIPES[0].image} alt="Shake" className="w-20 h-20 rounded-xl object-cover shadow-sm" />
          <div className="flex-1"><h4 className="font-bold text-gray-800 text-sm mb-1">{RECIPES[0].title}</h4><div className="flex gap-2 mt-2"><span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-md">{RECIPES[0].calories} kcal</span><span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-1 rounded-md">{RECIPES[0].protein}</span></div></div>
        </div>
      </div>
    </div>
  );
};

// --- SCHERMATA PROFILO ---
const ProfileScreen = ({ user, onLogout, onShowInstall, language, setLanguage }: any) => {
  const t = TRANSLATIONS[language as keyof typeof TRANSLATIONS];
  return (
    <div className="pb-24 pt-6 px-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold text-gray-800">{t.profile.title}</h2><span className="text-[9px] text-gray-400 font-bold uppercase border border-gray-200 px-2 py-1 rounded">Go Active</span></div>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-6 flex items-center gap-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl font-bold border-2 border-green-50">{user.name.charAt(0)}</div>
        <div><h3 className="font-bold text-lg">{user.name}</h3><p className="text-gray-500 text-sm">{t.profile.member}</p></div>
      </div>

      <div className="bg-white p-4 rounded-2xl mb-6 shadow-sm border border-gray-100">
        <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2"><Globe size={16}/> {t.profile.change_lang}</h4>
        <div className="flex gap-2">
           {LANGUAGE_ORDER.map(lang => (
             <button key={lang} onClick={() => setLanguage(lang)} className={`flex-1 py-2 rounded-xl text-lg border ${language === lang ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>{LANGUAGES[lang as keyof typeof LANGUAGES].flag}</button>
           ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl mb-6 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4"><Calculator className="text-green-600" /><h4 className="font-bold text-gray-800">{t.profile.bmi}</h4></div>
        <div className="flex gap-4 mb-4">
          <div className="flex-1"><label className="text-xs text-gray-500 font-medium ml-1">{t.profile.weight}</label><input type="number" className="w-full p-2 rounded-xl bg-gray-50 border-none outline-none text-center font-bold text-gray-800 shadow-sm" placeholder="0" /></div>
          <div className="flex-1"><label className="text-xs text-gray-500 font-medium ml-1">{t.profile.height}</label><input type="number" className="w-full p-2 rounded-xl bg-gray-50 border-none outline-none text-center font-bold text-gray-800 shadow-sm" placeholder="0" /></div>
        </div>
        <button className="w-full bg-green-600 text-white py-2 rounded-xl font-bold text-sm mb-4 hover:bg-green-700 transition-colors shadow-md shadow-green-200">{t.profile.calc_now}</button>
      </div>

      <div className="bg-gray-800 p-5 rounded-3xl text-white mb-8 shadow-lg relative overflow-hidden">
        <div className="relative z-10">
           <h4 className="font-bold mb-2 flex items-center gap-2"><Download size={18}/> {t.profile.install}</h4>
           <p className="text-gray-300 text-xs mb-3 pr-8">{t.profile.install_sub}</p>
           <button onClick={onShowInstall} className="bg-white text-gray-900 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-100 transition-colors">{t.profile.show_how}</button>
        </div>
        <Leaf className="absolute -right-4 -bottom-4 text-white/10 w-24 h-24" />
      </div>

      <button onClick={onLogout} className="w-full border border-red-100 text-red-500 py-3 rounded-xl font-medium hover:bg-red-50 transition-colors flex items-center justify-center gap-2 mb-8"><LogOut size={18} /> {t.profile.logout}</button>
    </div>
  );
};

// ==========================================
// --- COMPONENTE PRINCIPALE (APP) ---
// ==========================================

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState({ name: 'Guest' });
  const [language, setLanguage] = useState('fr'); // Default Francese
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [showAmbassadorModal, setShowAmbassadorModal] = useState(false);

  useEffect(() => {
    // ----------------------------------------------------
    // CARICAMENTO AUTOMATICO GRAFICA (Tailwind CSS)
    // ----------------------------------------------------
    const script = document.createElement("script");
    script.src = "https://cdn.tailwindcss.com";
    script.async = true;
    document.head.appendChild(script);

    // Controllo Sessione e LocalStorage
    const savedUserLocal = localStorage.getItem('goactive_user');
    const savedUserSession = sessionStorage.getItem('goactive_user');
    const savedLang = localStorage.getItem('goactive_lang');
    
    // Preferenza a LocalStorage (se esiste)
    if (savedUserLocal) { 
      setUser(JSON.parse(savedUserLocal)); 
      setIsLoggedIn(true); 
    } else if (savedUserSession) {
      setUser(JSON.parse(savedUserSession)); 
      setIsLoggedIn(true); 
    }

    if (savedLang) { setLanguage(savedLang); }
  }, []);

  const changeLanguage = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem('goactive_lang', lang);
  }

  const handleLogin = (name: string, rememberMe: boolean) => {
    const mockUser = { name: name || 'Stefano Esposti' }; 
    setUser(mockUser);
    setIsLoggedIn(true);

    if (rememberMe) {
      localStorage.setItem('goactive_user', JSON.stringify(mockUser));
    } else {
      sessionStorage.setItem('goactive_user', JSON.stringify(mockUser));
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('home');
    localStorage.removeItem('goactive_user');
    sessionStorage.removeItem('goactive_user');
  };

  if (!isLoggedIn) return <LoginScreen onLogin={handleLogin} language={language} setLanguage={changeLanguage} />;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 shadow-2xl overflow-hidden relative font-sans text-gray-900">
      {activeTab === 'home' && <HomeScreen user={user} setActiveTab={setActiveTab} onOpenNotif={() => setShowNotifModal(true)} onOpenAmbassador={() => setShowAmbassadorModal(true)} language={language} />}
      {activeTab === 'programs' && <ProgramsScreen language={language} />}
      {activeTab === 'fitness' && <FitnessScreen language={language} />}
      {activeTab === 'coach' && <CoachScreen user={user} language={language} />}
      {activeTab === 'profile' && <ProfileScreen user={user} onLogout={handleLogout} onShowInstall={() => setShowInstallModal(true)} setActiveTab={setActiveTab} language={language} setLanguage={changeLanguage} />}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} t={TRANSLATIONS[language as keyof typeof TRANSLATIONS]} />
      <InstallModal isOpen={showInstallModal} onClose={() => setShowInstallModal(false)} t={TRANSLATIONS[language as keyof typeof TRANSLATIONS]} />
      <NotificationModal isOpen={showNotifModal} onClose={() => setShowNotifModal(false)} t={TRANSLATIONS[language as keyof typeof TRANSLATIONS]} />
      <AmbassadorModal isOpen={showAmbassadorModal} onClose={() => setShowAmbassadorModal(false)} t={TRANSLATIONS[language as keyof typeof TRANSLATIONS]} />
    </div>
  );
}