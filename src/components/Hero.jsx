import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import heroBg from "../assets/images/heroBg.png";
import play from "../assets/images/googlePlay.png";
import store from "../assets/images/appStore.png";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import HeaderMenuDrop from "./HeaderMenuDrop";
const Hero = () => {
    return (
        <section className="mt-10">
            <Container
                maxWidth="false"
                sx={{
                    maxWidth: "1380px",
                    background: `url(${heroBg}) no-repeat center`,
                    backgroundSize: "cover",
                    borderRadius: "16px",
                    height: { xs: "100%", md: "603px" },
                }}
            >
                <div className="flex items-center p-[70px] max-mb:p-[10px]  max-mb:py-[70px] justify-between max-mb:flex-col gap-10">
                    <div className="flex flex-col gap-5 max-w-[422px] w-full">
                        <Box
                            sx={{
                                py: "13px",
                                px: "20px",
                                background: "#FEFA17",
                                width: "fit-content",
                                borderRadius: "50px",
                            }}
                        >
                            Luxury Travel Redefined
                        </Box>
                        <Typography
                            variant="h1"
                            sx={{ fontSize: { xs: "34px", md: "48px" } }}
                        >
                            Your Passport to Global Glamour
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ fontSize: { xs: "12px", md: "14px" } }}
                        >
                            Personalized Travel Experiences Expert Destination
                            Knowledge Exceptional Customer Service
                        </Typography>
                        <div className="flex gap-3 items-center">
                            <img
                                className="cursor-pointer max-mb:w-[150px]"
                                src={play}
                                alt=""
                            />
                            <img
                                className="cursor-pointer max-mb:w-[150px]"
                                src={store}
                                alt=""
                            />
                        </div>
                    </div>
                    <div>
                        <div className="bg-white rounded-[16px] p-[30px]  w-full max-w-[600px]  ">
                            <div className="flex items-center justify-between flex-wrap gap-5 max-mb:justify-start">
                                <Button
                                    variant="contained"
                                    sx={{
                                        color: "white",
                                        fontSize: "14px",
                                        borderRadius: "50px",
                                        bgcolor: "black",
                                    }}
                                >
                                    Tours
                                </Button>
                                <Button
                                    variant="contained"
                                    sx={{
                                        color: "black",
                                        fontSize: "14px",
                                        borderRadius: "50px",
                                        bgcolor: "transparent",
                                    }}
                                >
                                    Hotels
                                </Button>
                                <Button
                                    variant="contained"
                                    sx={{
                                        color: "black",
                                        fontSize: "14px",
                                        borderRadius: "50px",
                                        bgcolor: "transparent",
                                    }}
                                >
                                    Tickets
                                </Button>
                                <Button
                                    variant="contained"
                                    sx={{
                                        color: "black",
                                        fontSize: "14px",
                                        borderRadius: "50px",
                                        bgcolor: "transparent",
                                    }}
                                >
                                    Rental
                                </Button>
                                <Button
                                    variant="contained"
                                    sx={{
                                        color: "black",
                                        fontSize: "14px",
                                        borderRadius: "50px",
                                        bgcolor: "transparent",
                                    }}
                                >
                                    Activities
                                </Button>
                            </div>
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "1fr",
                                        md: "repeat(2, 1fr)",
                                    },
                                    columnGap: "32px",
                                    rowGap: "32px",
                                    mt: "50px",
                                }}
                            >
                                <Box
                                    sx={{
                                        borderRight: "1px solid #e0e0e0",
                                        paddingRight: "32px",
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: "#888888",
                                            marginBottom: "16px",
                                            fontWeight: 500,
                                            fontSize: "14px",
                                        }}
                                    >
                                        Location
                                    </Typography>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <LocationOnOutlinedIcon
                                            sx={{
                                                color: "#888888",
                                                marginRight: "12px",
                                            }}
                                        />

                                        <HeaderMenuDrop
                                            label="New York, USA"
                                            text1="11"
                                            text2="22"
                                            text3="33"
                                        />
                                    </Box>
                                </Box>

                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: "#888888",
                                            marginBottom: "16px",
                                            fontWeight: 500,
                                            fontSize: "14px",
                                        }}
                                    >
                                        Check In
                                    </Typography>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <CalendarMonthOutlinedIcon
                                            sx={{
                                                color: "#888888",
                                                marginRight: "12px",
                                            }}
                                        />
                                        <HeaderMenuDrop
                                            label="02 January 2024"
                                            text1="11"
                                            text2="22"
                                            text3="33"
                                        />
                                    </Box>
                                </Box>

                                <Box
                                    sx={{
                                        borderRight: "1px solid #e0e0e0",
                                        paddingRight: "32px",
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: "#888888",
                                            marginBottom: "16px",
                                            fontWeight: 500,
                                            fontSize: "14px",
                                        }}
                                    >
                                        Check Out
                                    </Typography>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <CalendarMonthOutlinedIcon
                                            sx={{
                                                color: "#888888",
                                                marginRight: "12px",
                                            }}
                                        />
                                        <HeaderMenuDrop
                                            label="02 January 2024"
                                            text1="11"
                                            text2="22"
                                            text3="33"
                                        />
                                    </Box>
                                </Box>

                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: "#888888",
                                            marginBottom: "16px",
                                            fontWeight: 500,
                                            fontSize: "14px",
                                        }}
                                    >
                                        Guest
                                    </Typography>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <PersonOutlineOutlinedIcon
                                            sx={{
                                                color: "#888888",
                                                marginRight: "12px",
                                            }}
                                        />
                                        <HeaderMenuDrop
                                            label="2 adults, 2 children"
                                            text1="11"
                                            text2="22"
                                            text3="33"
                                        />
                                    </Box>
                                </Box>
                            </Box>
                            <div className="flex justify-between items-center mt-20">
                                <Button
                                    variant="contained"
                                    sx={{
                                        color: "white",
                                        fontSize: "14px",
                                        borderRadius: "50px",
                                        bgcolor: "black",
                                    }}
                                >
                                    Search
                                </Button>
                                <p className="text-gray-400 text-[12px] ">
                                    Need some help?
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default Hero;
