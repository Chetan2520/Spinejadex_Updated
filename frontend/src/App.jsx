import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./Components/Navbar";
import Banner from "./Pages/Home/Banner";
import HeroSection from "./Pages/Home/HeroSection";
// import Products from "./Components/Products/Products"; // Old static file
import Vs901 from "./Components/Products/Vs901";
import Vs989 from "./Components/Products/Vs989";
import Vs14 from "./Components/Products/Vs14";
import Vs444 from "./Components/Products/Vs444";
// import Vs987 from "./Components/Products/Vs987";
import ProductDetail from "./Components/Products/ProductDetail"; // New dynamic component
import Cart from "./Pages/Home/Cart";
import Checkout from "./Pages/Home/Checkout";
import LoginRegister from "./Pages/Navigation/LoginRegister";
import AdminPanel from "./AdminPanel";
import AdminLogin from "./AdminLogin";
import SupremeHybridHero from "./Pages/Home/SupremeHybridHero";
import Hero from "./Pages/Home/Hero";
import ChangeYourLifeHero from "./Pages/Home/ChangeYourLifeHero";
import Comfort from "./Pages/Home/Comfort";
import WhySpineJadex from "./Pages/Home/WhyLixo";
import ProductSlider from "./Pages/Home/ProductSlider";
import CommitmentSection from "./Pages/Home/CommitmentSection";
import TestimonialsSection from "./Pages/Home/Testimonials";
import ImpactMarqueeModern from "./Pages/Home/ImpactSection";
import PremiumBanner from "./Pages/Home/Banner";
import PremiumBlogSlider from "./Pages/Home/Blogs";
import Footer from "./Components/Footer";
import ContactSection from "./Pages/Home/ContactSection";
import PremiumFinancePage from "./Pages/Navigation/FinancePage";
import SupportPage from "./Pages/Navigation/Support";
import TicketRaisedCreative from "./Pages/Navigation/Ticket";
import ReturnPolicyPage from "./Pages/Navigation/ReturnPolicy";
import PrivacyPolicyPage from "./Pages/Navigation/PrivacyPolicy";
import TermsConditionsPage from "./Pages/Navigation/TermsConditions";
import ShippingFAQPage from "./Pages/Navigation/ShippingFAQ";
import WarrantyPremiumStack from "./Pages/Navigation/Warranty";
import DealershipCreative from "./Pages/Navigation/Dealership";
import AboutPageFixed from "./Pages/Navigation/About";
import BlogPage from "./Pages/Navigation/BlogNav";
import NavbarBottom from "./Components/NavbarBottom";

import ScrollToTop from "./Components/ScrollToTop"; // Import ScrollToTop
import WhatsAppButton from "./Components/WhatsAppButton";
import ReviewRating from "./Pages/Home/Reviews";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="flex flex-col min-h-screen">
          <ScrollToTop /> {/* Add ScrollToTop here */}
          <Navbar />
          {/* <NavbarBottom/> */}
          <main className="grow">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <SupremeHybridHero />
                    <ChangeYourLifeHero />
                    <Comfort />
                    <WhySpineJadex />
                    <ProductSlider />
                    <CommitmentSection />
                    {/* <TestimonialsSection /> */}
                    <ReviewRating/>
                    <Banner />
                    {/* <ImpactMarqueeModern /> */}
                    {/* <PremiumBlogSlider /> */}
                  </>
                }
              />

              {/* Specific Product Route - Keeping these for now if needed, or commenting out to force use of dynamic route */}
              <Route path="/products/vs-901" element={<Vs901 />} />
              <Route path="/products/vs-989" element={<Vs989 />} />
              <Route path="/products/vs-14" element={<Vs14 />} />
              <Route path="/products/vs-444" element={<Vs444 />} />
              {/* <Route path="/products/vs-987" element={<Vs987 />} /> */}

              {/* Dynamic Product Route */}
              <Route path="/products/:slug" element={<ProductDetail />} />

              <Route path="/login" element={<LoginRegister />} />
              {/* <Route path="/register" element={<Register />} /> */}
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/finance" element={<PremiumFinancePage />} />
              <Route path="/support" element={<SupportPage />} />
              <Route path="/contact" element={<ContactSection />} />
              <Route path="/ticket" element={<TicketRaisedCreative />} />
              <Route path="/return-policy" element={<ReturnPolicyPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsConditionsPage />} />
              <Route path="/shipping-faq" element={<ShippingFAQPage />} />
              <Route path="/warranty" element={<WarrantyPremiumStack />} />
              <Route path="/dealership" element={<DealershipCreative />} />
              <Route path="/about" element={<AboutPageFixed />} />
              <Route path="/blog" element={<BlogPage />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
