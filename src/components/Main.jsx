import React from "react";
import Hero from "./Hero";
import PopularDestinations from "./PopularDestinations";
import RecommendedForYou from "./RecommendedForYou";
import StatsBanner from "./StatsBanner";
import FlightOfferDeals from "./FlightOfferDeals";
import PromoGrid from "./PromoGrid";
import YouWillLoveUs from "./YouWillLoveUs";
import DestinationCatalog from "./DestinationCatalog";
import VideoGallery from "./VideoGallery";
import FaqSection from "./FaqSection";
import NewsSection from "./NewsSection";
import Crud from "./Crud";

const Main = () => {
    return (
        <main>
            <Hero />
            <PopularDestinations />
            <RecommendedForYou />
            <StatsBanner />
            <FlightOfferDeals />
            <PromoGrid />
            <YouWillLoveUs />
            <DestinationCatalog />
            <VideoGallery />
            <FaqSection />
            <NewsSection />
            <Crud />
        </main>
    );
};

export default Main;
