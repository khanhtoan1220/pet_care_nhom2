import Banner from "../../components/home/Banner";
import Categories from "../../components/home/Categories";
import FeaturedBranches from "../../components/home/FeaturedBranches";
import Promotions from "../../components/home/Promotions";
import Testimonials from "../../components/home/Testimonials";
import FeaturedServices from "../Services/FeaturedServices";
import QuickSearch from "./QuickSearch";



function Home() {
  return (
    <>
      <Banner />

      <QuickSearch />
      <Categories/>
      <FeaturedServices />
      <Promotions/>
      <FeaturedBranches/>
      <Testimonials/>
    </>
  );
}

export default Home;