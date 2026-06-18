import React from "react";
import { Box, Typography, IconButton, Container } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


const DestinationCard = ({ title, tours, image }) => {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
            }}
        >
            <Box
                component="img"
                src={image}
                alt={title}
                sx={{
                    width: "100%",
                    maxWidth: "140px",
                    height: "180px",
                    borderRadius: "70px", 
                    objectFit: "cover",
                    marginBottom: "16px",
                    backgroundColor: "#f0f0f0", 
                }}
            />
            <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, color: "#000", mb: "4px" }}
            >
                {title}
            </Typography>
            <Typography variant="body2" sx={{ color: "#888888" }}>
                {tours}
            </Typography>
        </Box>
    );
};
export default DestinationCard;
