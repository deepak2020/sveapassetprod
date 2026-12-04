import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import MockTestGate from '@/components/mocktest/MockTestGate';
import MockTestDay from '@/pages/MockTestDay';
import Layout from './components/Layout';
import Home from './pages/Home';
import LanguageLessons from './pages/LanguageLessons';
import LessonDetail from './pages/LessonDetail';
import TopicLessons from './pages/TopicLessons';
import CivicTopics from './pages/CivicTopics';
import TopicDetail from './pages/TopicDetail';
import ListeningTest from './pages/ListeningTest';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Onboarding from './pages/Onboarding';
import Gym from './pages/Gym';
import Ordlistor from './pages/Ordlistor';
import OrdlistorSkriv from './pages/OrdlistorSkriv';
import Speaking from './pages/Speaking';
import Tala from './pages/Tala';
import MissionPlayer from './pages/MissionPlayer';
import TalaShadowing from './pages/tala/Shadowing';
import TalaSprint from './pages/tala/WordSprint';
import TalaChunks from './pages/tala/Chunks';
import TalaDailyWorkout from './pages/tala/DailyWorkout';
import CitizenshipTest from './pages/CitizenshipTest';
import Privacy from './pages/Privacy';
import About from './pages/About';
import Contact from './pages/Contact';
import ThemeSync from './components/ThemeSync';
import XPToast from './components/shared/XPToast';
import StreakMilestoneModal from './components/shared/StreakMilestoneModal';
import WhatsNewModal from './components/shared/WhatsNewModal';
import SignupNudge from './components/shared/SignupNudge';
import Grammar from './pages/Grammar';
import GrammarTopic from './pages/GrammarTopic';
import GrammatikSubstantivD from './pages/GrammatikSubstantivD';
import SubstantivPack from './pages/SubstantivPack';
import VerbPractice from './pages/VerbPractice';
import AdminGrammar from './pages/AdminGrammar';
import AdminUsers from './pages/AdminUsers';
import AdminFeedback from './pages/AdminFeedback';
import AdminMissions from './pages/AdminMissions';
import AdminFacebook from './pages/AdminFacebook';
import Showcase from './pages/Showcase';
import Medborgarskapsprov from './pages/Medborgarskapsprov';
import Teachers from './pages/Teachers';
import MockTest from './pages/MockTest';
import MockTestHub from './pages/MockTestHub';
import Practice3C from './pages/Practice3C';
import Practice3CTopic from './pages/Practice3CTopic';
import Sfi3cFusklapp from './pages/Sfi3cFusklapp';
import WritingPractice from './pages/WritingPractice';
import SkrivguideD from './pages/SkrivguideD';
import Skriva7Steg from './pages/Skriva7Steg';
import WritingPromptPage from './pages/WritingPrompt';
import WritingErrors from './pages/WritingErrors';
import WritingMissions from './pages/WritingMissions';
import WritingMission from './pages/WritingMission';
import WritingMissionWords from './pages/WritingMissionWords';
import WritingMissionErrors from './pages/WritingMissionErrors';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated, authChecked } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors (only for truly required pages)
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    }
  }

  // Mark first-time visitors as visited so we can identify returning users later
  if (authChecked && !isAuthenticated) {
    localStorage.setItem("svenska:visited", "1");
  }
  // Render the main app
  return (
    <Routes>
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/grammatik/substantiv/paket" element={<SubstantivPack />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/language" element={<LanguageLessons />} />
        <Route path="/language/topic/:course/:topic" element={<TopicLessons />} />
        <Route path="/language/:id" element={<LessonDetail />} />
        <Route path="/civic" element={<CivicTopics />} />
        <Route path="/civic/:id" element={<TopicDetail />} />
        <Route path="/listening/:course" element={<ListeningTest />} />
        <Route path="/gym" element={<Gym />} />
        <Route path="/ordlistor" element={<Ordlistor />} />
        <Route path="/ordlistor/skriv" element={<OrdlistorSkriv />} />
        <Route path="/speaking" element={<Speaking />} />
        <Route path="/3c" element={<Practice3C />} />
        <Route path="/3c/fusklapp" element={<Sfi3cFusklapp />} />
        <Route path="/3c/:topicId" element={<Practice3CTopic />} />
        <Route path="/skrivguide" element={<SkrivguideD />} />
        <Route path="/skriva-7-steg" element={<Skriva7Steg />} />
        <Route path="/writing-practice" element={<WritingPractice />} />
        <Route path="/writing-practice/errors" element={<WritingErrors />} />
        <Route path="/writing-practice/:promptId" element={<WritingPromptPage />} />
        <Route path="/writing-missions" element={<WritingMissions />} />
        <Route path="/writing-missions/errors" element={<WritingMissionErrors />} />
        <Route path="/writing-missions/:missionId/ord" element={<WritingMissionWords />} />
        <Route path="/writing-missions/:missionId" element={<WritingMission />} />
        <Route path="/tala" element={<Tala />} />
        <Route path="/tala/mission/:id" element={<MissionPlayer />} />
        <Route path="/tala/daily" element={<TalaDailyWorkout />} />
        <Route path="/tala/shadowing" element={<TalaShadowing />} />
        <Route path="/tala/sprint" element={<TalaSprint />} />
        <Route path="/tala/chunks" element={<TalaChunks />} />
        <Route path="/grammar" element={<Grammar />} />
        <Route path="/grammar/verbs" element={<VerbPractice />} />
        <Route path="/grammar/substantiv" element={<GrammatikSubstantivD />} />
        <Route path="/grammar/:categoryId/:topicId" element={<GrammarTopic />} />
        <Route path="/admin/grammar" element={<AdminGrammar />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/feedback" element={<AdminFeedback />} />
        <Route path="/admin/missions" element={<AdminMissions />} />
        <Route path="/admin/facebook" element={<AdminFacebook />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="/citizenship-test" element={<CitizenshipTest />} />
        <Route path="/medborgarskapsprov" element={<Medborgarskapsprov />} />
        <Route path="/larare" element={<Teachers />} />
        <Route path="/mock-test" element={<MockTestGate><MockTestHub /></MockTestGate>} />
        <Route path="/mock-test/:course" element={<MockTestGate><MockTest /></MockTestGate>} />
        <Route path="/mock-test/:course/provdag" element={<MockTestGate><MockTestDay /></MockTestGate>} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <ThemeSync />
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <XPToast />
        <StreakMilestoneModal />
        <WhatsNewModal />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App