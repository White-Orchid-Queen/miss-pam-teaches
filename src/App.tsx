import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Curriculum from "./pages/Curriculum";
import Tutoring from "./pages/Tutoring";
import Coaching from "./pages/Coaching";
import Store from "./pages/Store";
import BookConsultation from "./pages/BookConsultation";
import PersuasiveWriting from "./pages/PersuasiveWriting";
import CreativeWriting from "./pages/CreativeWriting";
import StateTesting from "./pages/StateTesting";
import Grammar from "./pages/Grammar";
import MathTutoring from "./pages/MathTutoring";
import EnglishWritingPrograms from "./pages/EnglishWritingPrograms";
import SatPrep from "./pages/SatPrep";
import Debate from "./pages/Debate";
import Homeschool2027 from "./pages/Homeschool2027";
import Parents from "./pages/Parents";
import FifteenMinuteSessions from "./pages/FifteenMinuteSessions";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/tutoring" element={<Tutoring />} />
          <Route path="/coaching" element={<Coaching />} />
          <Route path="/store" element={<Store />} />
          <Route path="/shop" element={<Navigate to="/store" replace />} />
          <Route path="/persuasive-writing" element={<PersuasiveWriting />} />
          <Route path="/creative-writing" element={<CreativeWriting />} />
          <Route path="/state-testing" element={<StateTesting />} />
          <Route path="/grammar" element={<Grammar />} />
          <Route path="/math-tutoring" element={<MathTutoring />} />
          <Route
            path="/english-writing-programs"
            element={<EnglishWritingPrograms />}
          />
          <Route path="/sat-prep" element={<SatPrep />} />
          <Route path="/debate" element={<Debate />} />
          <Route path="/book-consultation" element={<BookConsultation />} />
          <Route path="/parents" element={<Parents />} />
          {/* Link for social media bios and posts. Not in the menu. */}
          <Route path="/15-minute-sessions" element={<FifteenMinuteSessions />} />
          {/* Landing page for the 2027 homeschool convention QR code. Not in the menu. */}
          <Route path="/homeschool-2027" element={<Homeschool2027 />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
