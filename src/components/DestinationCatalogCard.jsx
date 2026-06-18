import React from "react";
import {
    Box,
    Card,
    CardMedia,
    CardContent,
    Typography,
    IconButton,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const DestinationCatalogCard = ({ image, title, tours, activities }) => {
    return (
        <Card
            sx={{
                borderRadius: "24px",
                boxShadow: "none",
                border: "1px solid #f0f0f0",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#fff",
                p: "12px", 
                "&:hover": {
                    boxShadow: "0px 10px 20px rgba(0,0,0,0.04)",
                },
            }}
        >
            <CardMedia
                component="img"
                image={image}
                alt={title}
                sx={{
                    height: "160px",
                    borderRadius: "18px",
                    objectFit: "cover",
                }}
            />
            <CardContent
                sx={{
                    p: "16px 8px 8px 8px",
                    flexGrow: 1,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                }}
            >
                <Box>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            fontSize: "18px",
                            color: "#000",
                            mb: "4px",
                        }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ color: "#888888", fontSize: "13px" }}
                    >
                        {tours}, {activities}
                    </Typography>
                </Box>
                <IconButton
                    sx={{
                        backgroundColor: "#f5f5f5",
                        color: "#000",
                        width: "32px",
                        height: "32px",
                        "&:hover": { backgroundColor: "#e0e0e0" },
                    }}
                >
                    <ArrowForwardIcon sx={{ fontSize: "16px" }} />
                </IconButton>
            </CardContent>
        </Card>
    );
};

export default DestinationCatalogCard;
