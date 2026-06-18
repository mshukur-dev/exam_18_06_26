import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import FeatureItem from "./FeatureItem";


import GppGoodOutlinedIcon from "@mui/icons-material/GppGoodOutlined";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import StarsOutlinedIcon from "@mui/icons-material/StarsOutlined";
import willYou from "../assets/images/will.png";
const YouWillLoveUs = () => {
    return (
        <Box
            component="section"
            sx={{ py: "80px", backgroundColor: "#FFF0EC" }}
        >
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Grid
                    container
                    spacing={{
                        xs: 4,
                        md: 8,
                    }}
                    sx={{ alignItems: "center" }}
                    alignItems="center"
                >
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box
                            component="img"
                            src={willYou}
                            alt="Why you will love us"
                            sx={{
                                width: "100%",
                                height: "auto",
                                objectFit: "contain",
                                display: "block",
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Typography
                            variant="h2"
                            sx={{
                                fontSize: { xs: "32px", md: "40px" },
                                fontWeight: 800,
                                color: "#000",
                                mb: "12px",
                            }}
                        >
                            You will love us
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "#666", mb: "48px", fontSize: "15px" }}
                        >
                            Because more than 268 other customers have loved us
                            too
                        </Typography>
                        <Grid container spacing={4}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FeatureItem
                                    icon={
                                        <GppGoodOutlinedIcon
                                            sx={{ color: "#FFB300" }}
                                        />
                                    }
                                    title="Security Assurance"
                                    description="Demonstrates commitment to user data security through encryption and secure payment practices"
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <FeatureItem
                                    icon={
                                        <SupportAgentIcon
                                            sx={{ color: "#FF5252" }}
                                        />
                                    }
                                    title="Customer Support"
                                    description="Demonstrates commitment to user data security through encryption and secure payment practices"
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <FeatureItem
                                    icon={
                                        <AssignmentOutlinedIcon
                                            sx={{ color: "#4CAF50" }}
                                        />
                                    }
                                    title="Transparent Policies"
                                    description="Demonstrates commitment to user data security through encryption and secure payment practices"
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <FeatureItem
                                    icon={
                                        <StarsOutlinedIcon
                                            sx={{ color: "#00BCD4" }}
                                        />
                                    }
                                    title="Reputable Affiliations"
                                    description="Demonstrates commitment to user data security through encryption and secure payment practices"
                                />
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default YouWillLoveUs;
