import React from "react";
import { Box, Card, CardMedia, IconButton } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

const VideoCard = ({ image, height, onPlay }) => {
    return (
        <Card
            onClick={onPlay}
            sx={{
                borderRadius: "24px",
                boxShadow: "none",
                position: "relative",
                height: height,
                cursor: "pointer",
                overflow: "hidden",
                "&:hover Box": { transform: "scale(1.1)" }, 
                "&:hover .play-btn": {
                    backgroundColor: "#FEFA17",
                    color: "#000",
                },
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    height: "100%",
                    transition: "transform 0.4s ease",
                }}
            >
                <CardMedia
                    component="img"
                    image={image}
                    alt="Nature preview"
                    sx={{ height: "100%", width: "100%", objectFit: "cover" }}
                />
            </Box>
            <Box
                sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0,0,0,0.2)",
                }}
            />
            <IconButton
                className="play-btn"
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    backgroundColor: "#fff",
                    color: "#000",
                    width: { xs: "45px", md: "55px" },
                    height: { xs: "45px", md: "55px" },
                    transition: "all 0.3s ease",
                    "&:hover": { backgroundColor: "#FEFA17" },
                }}
            >
                <PlayArrowIcon sx={{ fontSize: { xs: "24px", md: "32px" } }} />
            </IconButton>
        </Card>
    );
};

export default VideoCard;
