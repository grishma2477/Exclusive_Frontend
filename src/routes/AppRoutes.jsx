import { Routes, Route } from "react-router-dom";
import {Home} from "../pages/Home";
import {Contact} from "../pages/Contact";
import {About} from "../pages/About";
import {SignUp} from "../pages/SignUp";
import {Login} from "../pages/Login";
import { NotFound } from "../pages/NotFound";
import { Wishlist } from "../pages/WishlList";
import { AddToCart } from "../pages/AddToCart";
import { Checkout } from "../pages/Checkout";
import { ProductDetails } from "../pages/ProductDetails";
import { MyAccount } from "../pages/MyAccount";
import { MyCancellations } from "../pages/MyCancellations";
import { MyOrders } from "../pages/MyOrders";
import { MyReviews } from "../pages/MyReviews";


// import {Cart} from "../pages/Cart";
// import {Shop} from "../pages/Shop";
// import {PrivacyPolicy} from "../pages/PrivacyPolicy";
// import {Terms} from "../pages/Terms";
// import {FAQ} from "../pages/FAQ";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About/>}></Route>
       <Route path="/wishlist" element={<Wishlist />} > </Route>
        <Route path="/cart" element={<AddToCart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/product/:id" element={<ProductDetails/>}></Route>
        <Route path="/my-account" element={<MyAccount/>}></Route>
        <Route path="/my-reviews" element={<MyReviews/>}></Route>
        <Route path="/my-cancellations" element={<MyCancellations/>}></Route>
        <Route path="/my-orders" element={<MyOrders/>}></Route>
    </Routes>
  );
};
