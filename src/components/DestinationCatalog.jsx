import React from "react";
import { Box, Container, Typography, Grid, Button } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import DestinationCatalogCard from "./DestinationCatalogCard";
import PromoYellowCard from "./PromoYellowCard";
import MenuDrop from "./MenuDrop";
import pop1 from "../assets/images/pop1.png";
import pop2 from "../assets/images/pop2.png";
import pop3 from "../assets/images/pop3.png";
import pop4 from "../assets/images/pop4.png";
import pop5 from "../assets/images/pop5.png";
import pop6 from "../assets/images/pop6.png";
import pop7 from "../assets/images/pop7.png";

const catalogData = [
    {
        id: 1,
        title: "Venice",
        tours: "356 Tours",
        activities: "248 Activities",
        image: pop1,
    },
    {
        id: 2,
        title: "Amsterdam",
        tours: "356 Tours",
        activities: "248 Activities",
        image: pop2,
    },
    {
        id: 3,
        title: "Budapest",
        tours: "356 Tours",
        activities: "248 Activities",
        image: pop3,
    },
    {
        id: 4,
        title: "Lisbon",
        tours: "356 Tours",
        activities: "248 Activities",
        image: pop4,
    },
    {
        id: 5,
        title: "London",
        tours: "356 Tours",
        activities: "248 Activities",
        image: pop5,
    },
    {
        id: 6,
        title: "Ottawa",
        tours: "356 Tours",
        activities: "248 Activities",
        image: pop6,
    },
    {
        id: 7,
        title: "Paris",
        tours: "356 Tours",
        activities: "248 Activities",
        image: pop7,
    },
];

const DestinationCatalog = () => {
    return (
        <Box component="section" sx={{ py: "60px", backgroundColor: "#fff" }}>
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Box sx={{ textAlign: "center", marginBottom: "32px" }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "28px", md: "40px" },
                            fontWeight: 700,
                            color: "#000",
                            mb: "12px",
                        }}
                    >
                        Popular Destinations
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ color: "#888888", fontSize: "15px" }}
                    >
                        Favorite destinations based on customer reviews
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        flexWrap: "wrap",
                        gap: "12px",
                        marginBottom: "48px",
                    }}
                >
                    {[
                        "Categories",
                        "Duration",
                        "Review / Rating",
                        "Price range",
                    ].map((filter, index) => (
                        <MenuDrop
                            key={index}
                            label={filter}
                            text1={"lorem"}
                            text2={"lorem"}
                            text3={"lorem"}
                            text4={"lorem"}
                        />
                    ))}
                </Box>
                <Grid container spacing={4}>
                    {catalogData.map((card, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <DestinationCatalogCard
                                key={index}
                                title={card.title}
                                tours={card.tours}
                                activities={card.activities}
                                image={card.image}
                            />
                        </Grid>
                    ))}
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <PromoYellowCard />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default DestinationCatalog;
