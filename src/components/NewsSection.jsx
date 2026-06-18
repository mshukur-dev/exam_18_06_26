import React from "react";
import { Box, Container, Typography, Grid, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BlogCard from "./BlogCard";
import news1 from "../assets/images/news1.png";
import news2 from "../assets/images/news2.png";
import news3 from "../assets/images/news3.png";
import jimmy from "../assets/images/jimmy.png";


const newsData = [
    {
        id: 1,
        image: news1,
        category: "Cultural",
        date: "18 Sep 2024",
        readTime: "6 mins",
        comments: "38 comments",
        title: "Ultimate Travel Planning Guide: 10 Tips for a Seamless Journey",
        authorName: "Jimmy Dave",
        authorAvatar: jimmy,
    },
    {
        id: 2,
        image: news2,
        category: "Travel",
        date: "18 Sep 2024",
        readTime: "6 mins",
        comments: "38 comments",
        title: "Top 10 Travel Hacks for Budget-Conscious Adventurers",
        authorName: "Jimmy Dave",
        authorAvatar: jimmy,
    },
    {
        id: 3,
        image: news3,
        category: "Discovery",
        date: "18 Sep 2024",
        readTime: "6 mins",
        comments: "38 comments",
        title: "Discovering Hidden Gems: 10 Off-the-Beaten-Path Travel Tips",
        authorName: "Jimmy Dave",
        authorAvatar: jimmy,
    },
];

const NewsSection = () => {
    return (
        <Box component="section" sx={{ py: "80px", backgroundColor: "#fff" }}>
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        mb: "48px",
                        flexDirection: { xs: "column", md: "row" },
                        gap: { xs: "20px", md: "0px" },
                        textAlign: { xs: "center", md: "left" },
                    }}
                >
                    <Box>
                        <Typography
                            variant="h2"
                            sx={{
                                fontSize: { xs: "32px", md: "40px" },
                                fontWeight: 800,
                                color: "#000",
                                mb: "12px",
                            }}
                        >
                            News, Tips & Guides
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "#888888", fontSize: "15px" }}
                        >
                            Favorite destinations based on customer reviews
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: "16px" }} />}
                        sx={{
                            backgroundColor: "#000",
                            color: "#fff",
                            borderRadius: "50px",
                            textTransform: "none",
                            fontWeight: 600,
                            p: "12px 28px",
                            boxShadow: "none",
                            width: { xs: "100%", md: "auto" },
                            "&:hover": {
                                backgroundColor: "#222",
                                boxShadow: "none",
                            },
                        }}
                    >
                        View More
                    </Button>
                </Box>
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <BlogCard
                            category={newsData[0].category}
                            image={newsData[0].image}
                            date={newsData[0].date}
                            readTime={newsData[0].readTime}
                            comments={newsData[0].comments}
                            title={newsData[0].title}
                            authorName={newsData[0].authorName}
                            authorAvatar={newsData[0].authorAvatar}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <BlogCard
                            category={newsData[1].category}
                            image={newsData[1].image}
                            date={newsData[1].date}
                            readTime={newsData[1].readTime}
                            comments={newsData[1].comments}
                            title={newsData[1].title}
                            authorName={newsData[1].authorName}
                            authorAvatar={newsData[1].authorAvatar}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <BlogCard
                            category={newsData[2].category}
                            image={newsData[2].image}
                            date={newsData[2].date}
                            readTime={newsData[2].readTime}
                            comments={newsData[2].comments}
                            title={newsData[2].title}
                            authorName={newsData[2].authorName}
                            authorAvatar={newsData[2].authorAvatar}
                        />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default NewsSection;
