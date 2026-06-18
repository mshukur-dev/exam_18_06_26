import React from "react";
import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
    Box,
} from "@mui/material";

const CustomAccordionItem = ({
    panelId,
    expandedPanel,
    onChange,
    number,
    question,
    answer,
}) => {
    const isExpanded = expandedPanel === panelId;

    return (
        <Accordion
            expanded={isExpanded}
            onChange={onChange(panelId)}
            sx={{
                boxShadow: "none",
                border: "1px solid #e0e0e0",
                backgroundColor: isExpanded ? "#F2F4F6" : "#fff", 
                transition: "background-color 0.3s ease",
                "&:before": { display: "none" }, 
                borderRadius: isExpanded ? "20px" : "0px", 
                mb: isExpanded ? "12px" : 0,
                mt: isExpanded ? "12px" : 0,
                overflow: "hidden",
            }}
        >
            <AccordionSummary
                sx={{
                    p: { xs: "16px", md: "24px 32px" },
                    "& .MuiAccordionSummary-content": {
                        margin: 0,
                        alignItems: "center",
                    },
                }}
            >
                <Typography
                    sx={{
                        fontSize: { xs: "20px", md: "28px" },
                        fontWeight: 800,
                        color: "#000",
                        width: { xs: "40px", md: "60px" },
                        flexShrink: 0,
                    }}
                >
                    {number}
                </Typography>
                <Typography
                    sx={{
                        fontSize: { xs: "15px", md: "18px" },
                        fontWeight: 700,
                        color: "#000",
                        flexGrow: 1,
                        pr: "16px",
                    }}
                >
                    {question}
                </Typography>
                <Box
                    sx={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "6px",
                        backgroundColor: isExpanded ? "#000" : "#F1F1F1",
                        color: isExpanded ? "#fff" : "#000",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: isExpanded ? "20px" : "16px",
                        fontWeight: isExpanded ? 400 : 600,
                        transition: "all 0.2s ease",
                        flexShrink: 0,
                    }}
                >
                    {isExpanded ? "×" : "+"}
                </Box>
            </AccordionSummary>
            <AccordionDetails
                sx={{ p: { xs: "0 16px 24px 56px", md: "0 32px 32px 92px" } }}
            >
                <Typography
                    sx={{
                        color: "#666",
                        fontSize: "14px",
                        lineHeight: 1.6,
                        maxWidth: "800px",
                    }}
                >
                    {answer}
                </Typography>
            </AccordionDetails>
        </Accordion>
    );
};

export default CustomAccordionItem;
