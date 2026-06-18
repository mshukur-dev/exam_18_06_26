import React from "react";
import { Box, Typography } from "@mui/material";

const StatItem = ({ value, label, showDivider }) => {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                justifyContent: "center",
                
                borderRight: showDivider
                    ? { xs: "none", md: "1px solid rgba(255, 255, 255, 0.3)" }
                    : "none",
                
                borderBottom: showDivider
                    ? { xs: "1px solid rgba(255, 255, 255, 0.1)", md: "none" }
                    : "none",
                pb: showDivider ? { xs: "16px", md: 0 } : 0,
                pt: { xs: "16px", md: 0 },
            }}
        >
            <Box sx={{ textAlign: "center" }}>
                <Typography
                    variant="h3"
                    sx={{
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: { xs: "28px", md: "36px" },
                        mb: "4px",
                    }}
                >
                    {value}
                </Typography>
                <Typography
                    variant="body2"
                    sx={{
                        color: "rgba(255, 255, 255, 0.7)",
                        fontSize: "14px",
                        fontWeight: 400,
                    }}
                >
                    {label}
                </Typography>
            </Box>
        </Box>
    );
};

export default StatItem;
