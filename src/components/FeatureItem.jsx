import React from "react";
import { Box, Typography, Link } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const FeatureItem = ({ icon, title, description }) => {
    return (
        <Box sx={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <Box
                sx={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#fff",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)",
                    flexShrink: 0,
                }}
            >
                {icon}
            </Box>
            <Box>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        fontSize: "16px",
                        color: "#000",
                        mb: "4px",
                    }}
                >
                    title
                </Typography>
                <Typography
                    variant="body2"
                    sx={{
                        color: "#666",
                        fontSize: "13px",
                        lineHeight: 1.5,
                        mb: "8px",
                        maxWidth: "260px",
                    }}
                >
                    description
                </Typography>
                <Link
                    href="#"
                    underline="none"
                    sx={{
                        color: "#000",
                        fontWeight: 600,
                        fontSize: "13px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        "&:hover": { color: "#444" },
                    }}
                >
                    Learn More <ArrowForwardIcon sx={{ fontSize: "14px" }} />
                </Link>
            </Box>
        </Box>
    );
};

export default FeatureItem;
