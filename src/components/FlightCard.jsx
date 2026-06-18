import React from "react";
import {
    Box,
    Card,
    CardMedia,
    CardContent,
    IconButton,
    Button,
    Typography,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SyncAltIcon from "@mui/icons-material/SyncAlt";

const FlightCard = ({
    image,
    dateFrom,
    dateTo,
    fromLocation,
    toLocation,
    classTypeFrom,
    classTypeTo,
    priceFrom,
    priceTo,
    seatsLeft,
}) => {
    return (
        <Card
            sx={{
                borderRadius: "24px",
                boxShadow: "none",
                border: "1px solid #f0f0f0",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" }, 
                overflow: "hidden",
                height: {xs:"100%", md:"340px"},
                backgroundColor: "#fff",
            }}
        >
            <Box
                sx={{
                    position: "relative",
                    width: { xs: "100%", sm: "40%" },
                    height: { xs: "200px", sm: "auto" },
                }}
            >
                <CardMedia
                    component="img"
                    image={image}
                    alt={toLocation}
                    sx={{ height: "100%", width: "100%", objectFit: "cover" }}
                />
                <IconButton
                    sx={{
                        position: "absolute",
                        top: "16px",
                        left: "16px",
                        backgroundColor: "rgba(255,255,255,0.8)",
                        "&:hover": { backgroundColor: "#fff" },
                        width: "34px",
                        height: "34px",
                    }}
                >
                    <FavoriteBorderIcon
                        sx={{ fontSize: "18px", color: "#000" }}
                    />
                </IconButton>
            </Box>
            <CardContent
                sx={{
                    p: "24px",
                    width: { xs: "100%", sm: "60%" },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        mb: "8px",
                    }}
                >
                    <Typography
                        variant="caption"
                        sx={{ color: "#888888", fontSize: "12px" }}
                    >
                        {dateFrom}
                    </Typography>
                    <Box
                        component="span"
                        sx={{
                            width: "12px",
                            height: "1px",
                            backgroundColor: "#888888",
                        }}
                    />
                    <Typography
                        variant="caption"
                        sx={{ color: "#888888", fontSize: "12px" }}
                    >
                        {dateTo}
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        mb: "16px",
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            fontSize: "20px",
                            color: "#000",
                        }}
                    >
                        {fromLocation}
                    </Typography>
                    <SyncAltIcon sx={{ color: "#000", fontSize: "18px" }} />
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            fontSize: "20px",
                            color: "#000",
                        }}
                    >
                        {toLocation}
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "16px",
                        mb: "24px",
                        borderLeft: "1px solid #f0f0f0",
                        pl: "12px",
                    }}
                >
                    <Box>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "#888888",
                                display: "block",
                                mb: "4px",
                            }}
                        >
                            {classTypeFrom}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                fontSize: "18px",
                                color: "#000",
                            }}
                        >
                            {priceFrom}
                        </Typography>
                    </Box>
                    <Box sx={{ borderLeft: "1px solid #f0f0f0", pl: "16px" }}>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "#888888",
                                display: "block",
                                mb: "4px",
                            }}
                        >
                            {classTypeTo}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                fontSize: "18px",
                                color: "#000",
                            }}
                        >
                            {priceTo}
                        </Typography>
                    </Box>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mt: "auto",
                    }}
                >
                    <Typography
                        variant="body2"
                        sx={{ color: "#888888", fontSize: "13px" }}
                    >
                        {seatsLeft}
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: "#f1f1f1",
                            color: "#000",
                            boxShadow: "none",
                            borderRadius: "50px",
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "13px",
                            px: "20px",
                            "&:hover": {
                                backgroundColor: "#e2e2e2",
                                boxShadow: "none",
                            },
                        }}
                    >
                        Book Now
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default FlightCard;
