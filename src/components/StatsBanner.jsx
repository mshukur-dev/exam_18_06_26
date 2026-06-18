import React from "react";
import { Box, Container } from "@mui/material";
import StatItem from "./StatItem";

const StatsBanner = () => {
    return (
        <Box component="section" sx={{ py: "50px", backgroundColor: "#fff" }}>
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Box
                    sx={{
                        backgroundColor: "#000",
                        borderRadius: "24px",
                        padding: { xs: "24px", md: "48px 32px" },
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: { xs: "16px", md: 0 },
                    }}
                >
                    <StatItem
                        value="168k"
                        label="Happy Clients"
                        showDivider={true}
                    />

                    <StatItem
                        value="+45k"
                        label="Destinations"
                        showDivider={true}
                    />

                    <StatItem
                        value="+49"
                        label="Global Branch"
                        showDivider={true}
                    />

                    <StatItem
                        value="+26k"
                        label="Campaigns"
                        showDivider={false}
                    />
                </Box>
            </Container>
        </Box>
    );
};

export default StatsBanner;
