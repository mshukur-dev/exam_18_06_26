import React, { useState } from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import CustomAccordionItem from "./CustomAccordionItem";

const FaqSection = () => {
    
    const [expanded, setExpanded] = useState("panel1");

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    return (
        <Box component="section" sx={{ py: "80px", backgroundColor: "#fff" }}>
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Box sx={{ textAlign: "center", mb: "32px" }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "28px", md: "40px" },
                            fontWeight: 800,
                            color: "#000",
                            mb: "12px",
                        }}
                    >
                        Frequently Asked Questions
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ color: "#888888", fontSize: "15px" }}
                    >
                        You need to come at least once in your life
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "12px",
                        flexWrap: "wrap",
                        mb: "64px",
                    }}
                >
                    {[
                        "Tours Booking",
                        "Activities",
                        "Destinations",
                        "Hotels Booking",
                        "Rental Car",
                        "Property",
                        "Tickets Booking",
                    ].map((text, idx) => (
                        <Button
                            key={idx}
                            variant="outlined"
                            sx={{
                                color: "#000",
                                borderColor: "#e0e0e0",
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: "13px",
                                p: "8px 16px",
                                backgroundColor:
                                    idx === 0 ? "#fff" : "transparent", 
                            }}
                        >
                            {text}
                        </Button>
                    ))}
                </Box>
                <Box sx={{ borderTop: "1px solid #e0e0e0" }}>
                    <CustomAccordionItem
                        panelId="panel1"
                        expandedPanel={expanded}
                        onChange={handleChange}
                        number="01"
                        question="How do I make a reservation on your website?"
                        answer="Provide a step-by-step guide on how users can browse and book travel services on your platform. Include information on searching for destinations, selecting dates, choosing accommodation, and completing the booking process. Mention any special features or tools that can help users find the best deals."
                    />

                    <CustomAccordionItem
                        panelId="panel2"
                        expandedPanel={expanded}
                        onChange={handleChange}
                        number="02"
                        question="What documents do I need for my trip, and how do I obtain them?"
                        answer="Depending on your destination, you may need a valid passport, visa, or specific travel insurance. We recommend checking the official government embassy website of your destination country at least 2 months prior to your departure date."
                    />

                    <CustomAccordionItem
                        panelId="panel3"
                        expandedPanel={expanded}
                        onChange={handleChange}
                        number="03"
                        question="In the event that I need to modify or cancel my reservation, what are the policies in place?"
                        answer="Cancellation and modification policies vary by provider and rate type. Most standard bookings can be cancelled up to 24-48 hours before the scheduled date for a full refund, while promo rates might be non-refundable."
                    />

                    <CustomAccordionItem
                        panelId="panel4"
                        expandedPanel={expanded}
                        onChange={handleChange}
                        number="04"
                        question="Can you specify the types of credit/debit cards, digital wallets, or other online payment methods accepted?"
                        answer="We accept all major credit and debit cards including Visa, Mastercard, and American Express. Additionally, you can complete your payment securely using Apple Pay, Google Pay, or PayPal."
                    />

                    <CustomAccordionItem
                        panelId="panel5"
                        expandedPanel={expanded}
                        onChange={handleChange}
                        number="05"
                        question="What are the working hours, and what can I expect in terms of response times?"
                        answer="Our customer support team works 24/7 to assist you with urgent travel inquiries. For non-urgent requests submitted via email or our contact form, you can expect a comprehensive response within 2 to 4 hours."
                    />
                </Box>
            </Container>
        </Box>
    );
};

export default FaqSection;
