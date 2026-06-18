import React, { useState } from "react";
import {
    Box,
    Button,
    Container,
    Stack,
    IconButton,
    Typography,
    Link,
    Drawer,
} from "@mui/material";

import BoltIcon from "@mui/icons-material/Bolt";
import LanguageIcon from "@mui/icons-material/Language";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import AppsIcon from "@mui/icons-material/Apps";
import CloseIcon from "@mui/icons-material/Close";
import logo from "../assets/icons/logo.png";
import HeaderMenuDrop from "./HeaderMenuDrop";
const navItems = [
    {
        label: "Home",
        hasDropdown: true,
        text1: "Home",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Tours",
        hasDropdown: true,
        text1: "Tours",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Destinations",
        hasDropdown: true,
        text1: "Destinations",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Activities",
        hasDropdown: true,
        text1: "Activities",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Hotel",
        hasDropdown: true,
        text1: "Hotel",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Rental",
        hasDropdown: true,
        text1: "Rental",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Tickets",
        hasDropdown: true,
        text1: "Tickets",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Pages",
        hasDropdown: true,
        text1: "Pages",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Blog",
        hasDropdown: true,
        text1: "Blog",
        text2: "About",
        text3: "Contact",
    },
    {
        label: "Contact",
        hasDropdown: false,
        text1: "lorem",
        text2: "lorem",
        text3: "lorem",
    },
];

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const handleOpenMenu = () => setMobileMenuOpen(true);
    const handleCloseMenu = () => setMobileMenuOpen(false);

    return (
        <Box
            sx={{
                position: "sticky",
                top: 0,
                zIndex: 1100,
                width: "100%",
            }}
        >
            <Box
                component="header"
                sx={{
                    bgcolor: "#ffffff",
                    borderBottom: "1px solid #E5E7EB",
                    py: 1.5,
                    boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.03)",
                }}
            >
                <Container
                    maxWidth="false"
                    sx={{
                        maxWidth: "1890px",
                        mx: "auto",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Box component="img" src={logo} alt="Logo" />
                        <Box
                            sx={{
                                display: { xs: "none", md: "flex" },
                                gap: "16px",
                            }}
                        >
                            {navItems.map((item) => (
                                <HeaderMenuDrop
                                    key={item.label}
                                    label={item.label}
                                    text1={item.text1}
                                    text2={item.text2}
                                    text3={item.text3}
                                />
                            ))}
                        </Box>
                        <Box
                            sx={{
                                display: { xs: "none", md: "flex" },
                                alignItems: "center",
                                gap: "16px",
                            }}
                        >
                            <HeaderMenuDrop
                                startIcon={<LanguageIcon />}
                                label="EN"
                                text1="English"
                                text2="Tajik"
                                text3="Russian"
                            />
                            <HeaderMenuDrop
                                label="USD"
                                text1="USD"
                                text2="EUR"
                                text3="RUB"
                            />
                            <IconButton
                                onClick={() => setDarkMode(!darkMode)}
                                sx={{ bgcolor: "#F6F6F6" }}
                            >
                                {darkMode ? (
                                    <DarkModeIcon
                                        sx={{
                                            color: "#333333",
                                            fontSize: "26px",
                                        }}
                                    />
                                ) : (
                                    <LightModeOutlinedIcon
                                        sx={{
                                            color: "#333333",
                                            fontSize: "26px",
                                        }}
                                    />
                                )}
                            </IconButton>
                            <Button
                                sx={{
                                    color: "#000",
                                    fontSize: "18px",
                                    fontWeight: 600,
                                    bgcolor: "#F6F6F6",
                                    border: "1px solid #E5E5E5",
                                    borderRadius: "50px",
                                    padding: "2px 10px",
                                }}
                            >
                                Signin
                            </Button>
                        </Box>
                        <Box sx={{ display: { xs: "flex", md: "none" } }}>
                            <IconButton onClick={handleOpenMenu}>
                                <AppsIcon sx={{ color: "#000000" }} />
                            </IconButton>
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Drawer
                anchor="right"
                open={mobileMenuOpen}
                onClose={handleCloseMenu}
                sx={{
                    bgcolor: "#0000004f",
                    backdropFilter: 'blur(12px)',
                    "& .MuiPaper-root": {
                        width: "220px",
                        bgcolor: "#ffffff",
                        p: 3,
                        display: "flex",
                        flexDirection: "column",
                        fontSize: ''
                    },
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent=""
                    sx={{ mb: 4 }}
                >
                    <IconButton
                        onClick={handleCloseMenu}
                        sx={{ color: "#000000" }}
                    >
                        <CloseIcon />
                    </IconButton>
                </Stack>

                <Stack
                    spacing={1}
                    sx={{
                        mb: 4,
                        overflowY: "auto",
                        flexGrow: 1,
                        width: "150px",
                    }}
                >
                    {navItems.map((item) => (
                        <Button
                            key={item.label}
                            color="inherit"
                            fullWidth
                            sx={{
                                justifyContent: "space-between",
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: "18px",
                                color: "#1F2937",
                                py: 1.2,
                                px: 1,
                                borderBottom: "1px solid #F3F4F6",
                                fontFamily: '"Manrope", sans-serif',
                                "&:hover": {
                                    bgcolor: "rgba(0,0,0,0.02)",
                                    color: "#000000",
                                },
                            }}
                            onClick={handleCloseMenu}
                        >
                            {item.label}
                        </Button>
                    ))}
                </Stack>
            </Drawer>
        </Box>
    );
};

export default Header;
