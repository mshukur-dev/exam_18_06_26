import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const PromoYellowCard = () => {
    return (
        <Box
            sx={{
                backgroundColor: "#FEFA17",
                borderRadius: "24px",
                padding: "32px 24px",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "none",
                boxSizing: "border-box",
            }}
        >
            <Typography
                variant="h5"
                sx={{
                    fontWeight: 800,
                    color: "#000",
                    lineHeight: 1.3,
                    maxWidth: "200px",
                }}
            >
                Crafting Your Perfect Travel Experience
            </Typography>
            <Button
                variant="contained"
                endIcon={
                    <Box
                        sx={{
                            backgroundColor: "#fff",
                            borderRadius: "50%",
                            width: "24px",
                            height: "24px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#000",
                        }}
                    >
                        <ArrowForwardIcon sx={{ fontSize: "14px" }} />
                    </Box>
                }
                sx={{
                    backgroundColor: "#000",
                    color: "#fff",
                    borderRadius: "16px",
                    textTransform: "none",
                    p: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    boxShadow: "none",
                    "&:hover": { backgroundColor: "#222", boxShadow: "none" },
                }}
            >
                <Box sx={{ textAlign: "left" }}>
                    <Typography
                        variant="caption"
                        sx={{
                            display: "block",
                            fontSize: "11px",
                            color: "#aaa",
                            lineHeight: 1,
                        }}
                    >
                        Browse
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, fontSize: "13px" }}
                    >
                        All destinations
                    </Typography>
                </Box>
            </Button>
        </Box>
    );
};

export default PromoYellowCard;
