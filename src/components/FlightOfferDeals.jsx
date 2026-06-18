import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import FlightCard from "./FlightCard"; 
import fly1 from "../assets/images/fly1.png";
import fly2 from "../assets/images/fly2.png";
import fly3 from "../assets/images/fly3.png";
import fly4 from "../assets/images/fly4.png";

const flightsData = [
    {
        id: 1,
        image: fly1,
        dateFrom: "09 Jun 2024",
        dateTo: "16 Jun 2024",
        fromLocation: "Denmark",
        toLocation: "New York",
        classTypeFrom: "Business",
        classTypeTo: "Business",
        priceFrom: "$288.15",
        priceTo: "$288.15",
        seatsLeft: "18 Seats left",
    },
    {
        id: 2,
        image: fly2,
        dateFrom: "09 Jun 2024",
        dateTo: "16 Jun 2024",
        fromLocation: "Denmark",
        toLocation: "New York",
        classTypeFrom: "Business",
        classTypeTo: "Business",
        priceFrom: "$288.15",
        priceTo: "$288.15",
        seatsLeft: "18 Seats left",
    },
    {
        id: 3,
        image: fly3,
        dateFrom: "09 Jun 2024",
        dateTo: "16 Jun 2024",
        fromLocation: "Denmark",
        toLocation: "New York",
        classTypeFrom: "Business",
        classTypeTo: "Business",
        priceFrom: "$288.15",
        priceTo: "$288.15",
        seatsLeft: "18 Seats left",
    },
    {
        id: 4,
        image: fly4,
        dateFrom: "09 Jun 2024",
        dateTo: "16 Jun 2024",
        fromLocation: "Denmark",
        toLocation: "New York",
        classTypeFrom: "Business",
        classTypeTo: "Business",
        priceFrom: "$288.15",
        priceTo: "$288.15",
        seatsLeft: "18 Seats left",
    },
];

const FlightOfferDeals = () => {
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
                        Flight Offer Deals
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: "#888888",
                            fontSize: { xs: "14px", md: "16px" },
                        }}
                    >
                        Competitive fares for your route-specific searches.
                    </Typography>
                </Box>
                <Grid container spacing={4}>
                    {flightsData.map((flight) => (
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FlightCard
                                key={flight.id}
                                image={flight.image}
                                dateFrom={flight.dateFrom}
                                dateTo={flight.dateTo}
                                fromLocation={flight.fromLocation}
                                toLocation={flight.toLocation}
                                classTypeFrom={flight.classTypeFrom}
                                classTypeTo={flight.classTypeTo}
                                priceFrom={flight.priceFrom}
                                priceTo={flight.priceTo}
                                seatsLeft={flight.seatsLeft}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default FlightOfferDeals;
