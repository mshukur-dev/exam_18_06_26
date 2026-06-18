import React, { useState, useRef } from "react";
import { Box, Container, Typography, Grid, Button, Modal } from "@mui/material";
import GridViewIcon from "@mui/icons-material/GridView";
import VideoCard from "./VideoCard";
import vid1 from "../assets/images/vid1.png";
import vid2 from "../assets/images/vid2.png";
import vid3 from "../assets/images/vid3.png";
import vid4 from "../assets/images/vid4.png";
import vid5 from "../assets/images/vid5.png";

const videosData = [
    {
        id: 1,
        image: vid1,
        videoUrl: "https://youtu.be/SYyvx6GE2UI?si=P02b7mVxgVlYqc8q",
    },
    {
        id: 2,
        image: vid2,
        videoUrl: "https://youtu.be/SYyvx6GE2UI?si=P02b7mVxgVlYqc8q",
    },
    {
        id: 3,
        image: vid3,
        videoUrl: "https://youtu.be/SYyvx6GE2UI?si=P02b7mVxgVlYqc8q",
    },
    {
        id: 4,
        image: vid4,
        videoUrl: "https://youtu.be/SYyvx6GE2UI?si=P02b7mVxgVlYqc8q",
    },
    {
        id: 5,
        image: vid5,
        videoUrl: "https://youtu.be/SYyvx6GE2UI?si=P02b7mVxgVlYqc8q",
    },
];

const VideoGallery = () => {
    const [open, setOpen] = useState(false);
    const [currentVideo, setCurrentVideo] = useState("");

    const getYouTubeEmbedUrl = (url) => {
        if (!url) return "";
        // Try to extract YouTube video id from various URL formats
        // Examples supported: https://youtu.be/VIDEO_ID, https://www.youtube.com/watch?v=VIDEO_ID
        const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
        if (shortMatch && shortMatch[1]) return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1`;
        const longMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
        if (longMatch && longMatch[1]) return `https://www.youtube.com/embed/${longMatch[1]}?autoplay=1`;
        // fallback: if url already looks like embed, ensure autoplay param
        if (url.includes("/embed/")) {
            return url.includes("?") ? `${url}&autoplay=1` : `${url}?autoplay=1`;
        }
        // otherwise return the original url (may fail)
        return url;
    };

    const videoContainerRef = useRef(null);

    const handleOpenVideo = (url) => {
        setCurrentVideo(url);
        setOpen(true);

        setTimeout(() => {
            if (videoContainerRef.current) {
                console.log(
                    "Видео-контейнер успешно смонтирован через useRef:",
                    videoContainerRef.current,
                );
            }
        }, 100);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentVideo("");
    };

    return (
        <Box
            component="section"
            sx={{ py: "80px", backgroundColor: "#0B0B0C", color: "#fff" }}
        >
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Box sx={{ textAlign: "center", mb: "48px" }}>
                    <Box
                        sx={{
                            backgroundColor: "#FEFA17",
                            color: "#000",
                            borderRadius: "20px",
                            px: "16px",
                            py: "6px",
                            width: "fit-content",
                            mx: "auto",
                            fontSize: "12px",
                            fontWeight: 700,
                            mb: "16px",
                            textTransform: "uppercase",
                        }}
                    >
                        Video Gallery
                    </Box>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "28px", md: "40px" },
                            fontWeight: 700,
                            maxWidth: "600px",
                            mx: "auto",
                            lineHeight: 1.3,
                        }}
                    >
                        Journey to the Most Beautiful Places on Earth
                    </Typography>
                </Box>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 4.5 }}>
                        <VideoCard
                            image={videosData[0].image}
                            height={{ xs: "300px", md: "524px" }}
                            onPlay={() =>
                                handleOpenVideo(videosData[0].videoUrl)
                            }
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3.5 }}>
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "24px",
                                height: "100%",
                            }}
                        >
                            <Box sx={{ flex: 1 }}>
                                <VideoCard
                                    image={videosData[1].image}
                                    height="250px"
                                    onPlay={() =>
                                        handleOpenVideo(videosData[1].videoUrl)
                                    }
                                />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <VideoCard
                                    image={videosData[3].image}
                                    height="250px"
                                    onPlay={() =>
                                        handleOpenVideo(videosData[3].videoUrl)
                                    }
                                />
                            </Box>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "24px",
                                height: "100%",
                            }}
                        >
                            <Box sx={{ flex: 1 }}>
                                <VideoCard
                                    image={videosData[2].image}
                                    height="250px"
                                    onPlay={() =>
                                        handleOpenVideo(videosData[2].videoUrl)
                                    }
                                />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <VideoCard
                                    image={videosData[4].image}
                                    height="250px"
                                    onPlay={() =>
                                        handleOpenVideo(videosData[4].videoUrl)
                                    }
                                />
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: "48px",
                    }}
                >
                    <Button
                        variant="contained"
                        startIcon={<GridViewIcon />}
                        sx={{
                            backgroundColor: "#FEFA17",
                            color: "#000",
                            borderRadius: "50px",
                            fontWeight: 700,
                            textTransform: "none",
                            px: "28px",
                            py: "12px",
                            fontSize: "14px",
                            "&:hover": { backgroundColor: "#e5e015" },
                        }}
                    >
                        Load More Tours
                    </Button>
                </Box>
                <Modal
                    open={open}
                    onClose={handleClose}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        p: "20px",
                    }}
                >
                    <Box
                        ref={videoContainerRef}
                        sx={{
                            position: "relative",
                            width: "100%",
                            maxWidth: "800px",
                            aspectRatio: "16/9",
                            backgroundColor: "#000",
                            borderRadius: "16px",
                            overflow: "hidden",
                            boxShadow: 24,
                        }}
                    >
                        {open && (
                            <iframe
                                width="100%"
                                height="100%"
                                src={getYouTubeEmbedUrl(currentVideo)}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; autoplay"
                                allowFullScreen
                            ></iframe>
                        )}
                    </Box>
                </Modal>
            </Container>
        </Box>
    );
};

export default VideoGallery;
