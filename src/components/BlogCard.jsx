import React from "react";
import {
    Box,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Avatar,
    Button,
    IconButton,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ChatBubbleOutlineIcon from "@mui/icons-material/Chat";
const BlogCard = ({
    category,
    image,
    date,
    readTime,
    comments,
    title,
    authorName,
    authorAvatar,
}) => {
    return (
        <Card
            sx={{
                borderRadius: "28px",
                boxShadow: "none",
                border: "1px solid #f0f0f0",
                backgroundColor: "#fff",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                p: "12px", 
            }}
        >
            <Box
                sx={{
                    position: "relative",
                    height: "220px",
                    borderRadius: "20px",
                    overflow: "hidden",
                }}
            >
                <CardMedia
                    component="img"
                    image={image}
                    alt={title}
                    sx={{ height: "100%", width: "100%", objectFit: "cover" }}
                />
                <Box
                    sx={{
                        position: "absolute",
                        top: "16px",
                        left: "16px",
                        backgroundColor: "#fff",
                        color: "#000",
                        borderRadius: "50px",
                        px: "14px",
                        py: "6px",
                        fontSize: "12px",
                        fontWeight: 700,
                    }}
                >
                    {category}
                </Box>
                <IconButton
                    sx={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        backgroundColor: "#fff",
                        color: "#000",
                        width: "36px",
                        height: "36px",
                        "&:hover": { backgroundColor: "#f0f0f0" },
                    }}
                >
                    <FavoriteBorderIcon sx={{ fontSize: "18px" }} />
                </IconButton>
            </Box>
            <CardContent
                sx={{
                    p: "20px 8px 8px 8px",
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        mb: "16px",
                        flexWrap: "wrap",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            color: "#888",
                            fontSize: "12px",
                        }}
                    >
                        <CalendarMonthIcon sx={{ fontSize: "14px" }} />
                        <Typography
                            variant="caption"
                            sx={{ color: "#666", fontWeight: 500 }}
                        >
                            {date}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            color: "#888",
                            fontSize: "12px",
                        }}
                    >
                        <AccessTimeIcon sx={{ fontSize: "14px" }} />
                        <Typography
                            variant="caption"
                            sx={{ color: "#666", fontWeight: 500 }}
                        >
                            {readTime}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            color: "#888",
                            fontSize: "12px",
                        }}
                    >
                        <ChatBubbleOutlineIcon sx={{ fontSize: "14px" }} />
                        <Typography
                            variant="caption"
                            sx={{ color: "#666", fontWeight: 500 }}
                        >
                            {comments}
                        </Typography>
                    </Box>
                </Box>
                <Typography
                    variant="h3"
                    sx={{
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "#000",
                        lineHeight: 1.4,
                        mb: "24px",
                        flexGrow: 1,
                    }}
                >
                    {title}
                </Typography>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mt: "auto",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                        }}
                    >
                        <Avatar
                            src={authorAvatar}
                            alt={authorName}
                            sx={{ width: "32px", height: "32px" }}
                        />
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 700,
                                color: "#000",
                                fontSize: "13px",
                            }}
                        >
                            {authorName}
                        </Typography>
                    </Box>

                    <Button
                        sx={{
                            backgroundColor: "#F4F5F6",
                            color: "#000",
                            borderRadius: "12px",
                            textTransform: "none",
                            fontWeight: 700,
                            fontSize: "12px",
                            px: "16px",
                            py: "6px",
                            "&:hover": { backgroundColor: "#eaeaea" },
                        }}
                    >
                        Keep Reading
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default BlogCard;
