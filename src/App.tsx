import { HashRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Landing from "./pages/Landing";
import NavPage from "./pages/NavPage";
import CategoryPage from "./pages/Category";
import GuideDetail from "./pages/GuideDetail";
import { SearchProvider } from "./state/search";

export default function App() {
  return (
    <HashRouter>
      <SearchProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Landing />} />

          <Route path="/nav" element={<NavPage />}>
            <Route path="category/:id" element={<CategoryPage />} />
            <Route path="guide/:id" element={<GuideDetail />} />
          </Route>
        </Routes>
      </SearchProvider>
    </HashRouter>
  );
}
