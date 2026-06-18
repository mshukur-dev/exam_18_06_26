import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import RecommendationCard from "./RecommendationCard";
import dest1 from "../assets/images/dest1.png";
import dest2 from "../assets/images/dest2.png";
import dest3 from "../assets/images/dest3.png";

const cardsData = [
    {
        id: 1,
        label: "Top Rated",
        labelBg: "#fff4e5",
        title: "California Sunset/Twilight Boat Cruise",
        days: "2 days 3 nights",
        guests: "4-6 guest",
        price: "$48.25",
        image: dest1,
    },
    {
        id: 2,
        label: "Best Sale",
        labelBg: "#e5f6fd",
        title: "NYC: Food Tastings and Culture Tour",
        days: "3 days 3 nights",
        guests: "4-6 guest",
        price: "$17.32",
        image: dest2,
    },
    {
        id: 3,
        label: "25% Off",
        labelBg: "#e5fbf1",
        title: "Grand Canyon Horseshoe Bend 2 days",
        days: "7 days 6 nights",
        guests: "4-6 guest",
        price: "$15.63",
        image: dest3,
    },
    {
        id: 4,
        label: "Top Rated",
        labelBg: "#fff4e5",
        title: "California Sunset/Twilight Boat Cruise",
        days: "2 days 3 nights",
        guests: "4-6 guest",
        price: "$48.25",
        image: dest1,
    },
    {
        id: 5,
        label: "Best Sale",
        labelBg: "#e5f6fd",
        title: "NYC: Food Tastings and Culture Tour",
        days: "3 days 3 nights",
        guests: "4-6 guest",
        price: "$17.32",
        image: dest2,
    },
    {
        id: 6,
        label: "25% Off",
        labelBg: "#e5fbf1",
        title: "Grand Canyon Horseshoe Bend 2 days",
        days: "7 days 6 nights",
        guests: "4-6 guest",
        price: "$15.63",
        image: dest3,
    },
];

const RecommendedForYou = () => {
    return (
        <Box component="section" sx={{ py: "60px", backgroundColor: "#fff" }}>
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Box sx={{ textAlign: "center", marginBottom: "48px" }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "28px", md: "36px" },
                            fontWeight: 700,
                            color: "#000",
                            mb: "12px",
                        }}
                    >
                        Recommended For You
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: "#888888",
                            fontSize: { xs: "14px", md: "16px" },
                        }}
                    >
                        The best booking platform you can trust
                    </Typography>
                </Box>
                <Grid container spacing={4}>
                    {cardsData.map((card) => (
                        <Grid size={{ xs: 12, md: 4 }}>
                            <RecommendationCard
                                label={card.label}
                                labelBg={card.labelBg}
                                title={card.title}
                                days={card.days}
                                guests={card.guests}
                                price={card.price}
                                image={card.image}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default RecommendedForYou;
