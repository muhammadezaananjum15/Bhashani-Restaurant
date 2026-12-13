import Smooth from "@/components/Smooth";
import Cursor from "@/components/Cursor";
import Banner from "@/components/Banner";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import GalleryRail from "@/components/GalleryRail";
import Dial from "@/components/Dial";
import Signature from "@/components/Signature";
import Menu from "@/components/Menu";
import Deals from "@/components/Deals";
import Visit from "@/components/Visit";
import CartUI from "@/components/CartUI";
import { CartProvider } from "@/lib/cart";

export default function Page() {
  return (
    <CartProvider>
      <main>
        <Smooth />
        <Cursor />
        <Banner />
        <Nav />
        <Hero />
        <Story />
        <GalleryRail />
        <Dial />
        <Signature />
        <Menu />
        <Deals />
        <Visit />
      </main>
      <CartUI />
    </CartProvider>
  );
}
