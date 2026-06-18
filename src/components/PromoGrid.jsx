import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import FeatureCard from "./FeatureCard";


import airplaneBg from "../assets/images/airplaneBg.png";
import palmsBg from "../assets/images/palms.png";
import supportUser1 from "../assets/images/supportUser1.png";
import supportUser2 from "../assets/images/supportUser2.png";
import travelersImg from "../assets/images/travelersImg.png";

const PromoGrid = () => {
    return (
        <Box component="section" sx={{ py: "60px", backgroundColor: "#fff" }}>
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 3.5 }}>
                        <FeatureCard
                            bgColor="#A9B5F6"
                            title="24/7 Support"
                            subtitle="We are here to help, before, during, and even after your trip."
                            titleColor="#000"
                            subtitleColor="#333"
                        >
                            <Box
                                component="img"
                                src={supportUser1}
                                alt="Support 1"
                                sx={{
                                    width: "100%",
                                    borderRadius: "20px",
                                    height: "130px",
                                    objectFit: "cover",
                                }}
                            />
                            <Box
                                component="img"
                                src={supportUser2}
                                alt="Support 2"
                                sx={{
                                    width: "100%",
                                    borderRadius: "20px",
                                    height: "130px",
                                    objectFit: "cover",
                                }}
                            />
                        </FeatureCard>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4.5 }}>
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "32px",
                                height: "100%",
                            }}
                        >
                            <Box sx={{ flex: 1 }}>
                                <FeatureCard
                                    bgColor="#D2F4D2"
                                    title="Best Price"
                                    subtitle="Price match within 48 hours of order confirmation"
                                    hasButton={true}
                                    bgImage={airplaneBg} 
                                />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <FeatureCard
                                    bgColor="#AEE2E9"
                                    title="Explore, Book, Soar: Your Journey Awaits!"
                                    subtitle="Save your time!"
                                    hasButton={true}
                                    bgImage={palmsBg} 
                                />
                            </Box>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Box
                            sx={{
                                backgroundColor: "#FFFDF0", 
                                borderRadius: "24px",
                                height: "100%",
                                position: "relative",
                                display: "flex",
                                alignItems: "flex-end", 
                                justifyContent: "center",
                                overflow: "visible", 
                                pt: "40px",
                            }}
                        >
                            <Box
                                component="img"
                                src={travelersImg}
                                alt="Travelers"
                                sx={{
                                    width: "110%",
                                    height: "auto",
                                    zIndex: 2,
                                    position: "relative",
                                    bottom: 0,
                                }}
                            />
                            <Box
                                sx={{
                                    position: "absolute",
                                    left: "24px",
                                    bottom: "48px",
                                    width: "80px",
                                    height: "80px",
                                    backgroundColor: "#FEFA17",
                                    borderRadius: "50%",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    zIndex: 3,
                                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                                    textAlign: "center",
                                    p: "8px",
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontSize: "8px",
                                        fontWeight: 700,
                                        color: "#000",
                                        lineHeight: 1,
                                    }}
                                >
                                    SAVE 39%
                                </Typography>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontSize: "18px",
                                        fontWeight: 800,
                                        color: "#000",
                                        my: "2px",
                                    }}
                                >
                                    $899
                                </Typography>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontSize: "7px",
                                        fontWeight: 700,
                                        color: "#000",
                                        lineHeight: 1,
                                    }}
                                >
                                    BOOK NOW
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default PromoGrid;
