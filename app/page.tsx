import {
  Hero,
  FiveItems,
  ComboFeatures,
  WhyChooseUs,
  OrderForm,
  Footer,
} from "./components/landing";

export default function Home() {
  return (
    <div className="min-h-screen font-body text-gray-900 bg-white">
      <Hero />
      <FiveItems />
      <ComboFeatures />
      <WhyChooseUs />
      <OrderForm />
      <Footer />
    </div>
  );
}
