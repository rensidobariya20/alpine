import React, { useState } from "react";
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    Slider,
    Chip,
    Stack,
    Divider,
} from "@mui/material";

function Banquets({ isDarkMode }) {
    const [eventType, setEventType] = useState("");
    const [guests, setGuests] = useState(100);
    const [space, setSpace] = useState("");
    const [date, setDate] = useState("");
    const [experiences, setExperiences] = useState([]);

    const dark = isDarkMode;

    const bg = dark ? "#101014" : "#F7F4EE";
    const card = dark ? "#18171C" : "#FFFFFF";
    const text = dark ? "#F5F2EC" : "#211D19";
    const muted = dark ? "#AAA6AC" : "#716C64";
    const gold = "#C6A46A";

    const border = dark
        ? "rgba(255,255,255,0.12)"
        : "rgba(30,25,20,0.13)";

    const experienceList = [
        "Fine Dining",
        "Live Music",
        "Luxury Decor",
        "Photography",
        "Full Event Package",
    ];

    const toggleExperience = (item) => {
        setExperiences((previous) =>
            previous.includes(item)
                ? previous.filter((value) => value !== item)
                : [...previous, item]
        );
    };

    const getEstimate = () => {
        let price = guests * 1500;

        if (eventType === "Wedding") {
            price += 100000;
        }

        if (eventType === "Corporate") {
            price += 50000;
        }

        if (eventType === "Engagement") {
            price += 60000;
        }

        if (eventType === "Birthday") {
            price += 30000;
        }

        if (experiences.includes("Live Music")) {
            price += 40000;
        }

        if (experiences.includes("Luxury Decor")) {
            price += 60000;
        }

        if (experiences.includes("Photography")) {
            price += 35000;
        }

        if (experiences.includes("Full Event Package")) {
            price += 100000;
        }

        return price.toLocaleString("en-IN");
    };

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                backgroundColor: bg,
                color: text,
                overflowX: "hidden",
                py: {
                    xs: 6,
                    md: 11,
                },
            }}
        >
            <Container maxWidth="lg">

                {/* ================= HEADER ================= */}

                <Box
                    sx={{
                        textAlign: "center",
                        maxWidth: "800px",
                        mx: "auto",
                        mb: {
                            xs: 6,
                            md: 8,
                        },
                    }}
                >
                    <Typography
                        sx={{
                            color: gold,
                            fontSize: "10px",
                            letterSpacing: "4px",
                            fontWeight: 600,
                            mb: 2,
                        }}
                    >
                        ALPINE PRIVATE EVENTS
                    </Typography>

                    <Typography
                        component="h1"
                        sx={{
                            fontFamily:
                                "Georgia, 'Times New Roman', serif",
                            fontSize: {
                                xs: "42px",
                                sm: "54px",
                                md: "68px",
                            },
                            lineHeight: 1.05,
                            fontWeight: 400,
                            letterSpacing: "-1px",
                        }}
                    >
                        Design Your{" "}
                        <Box
                            component="span"
                            sx={{
                                color: gold,
                                fontStyle: "italic",
                            }}
                        >
                            Celebration
                        </Box>
                    </Typography>

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: "14px",
                            lineHeight: 1.8,
                            mt: 3,
                            maxWidth: "600px",
                            mx: "auto",
                        }}
                    >
                        Create your perfect Alpine experience.
                        Choose your occasion, guests, space and
                        experiences to build an event designed
                        entirely around you.
                    </Typography>
                </Box>

                {/* ================= MAIN BUILDER ================= */}

                <Box
                    sx={{
                        backgroundColor: card,
                        border: `1px solid ${border}`,
                        p: {
                            xs: 2.5,
                            sm: 4,
                            md: 6,
                        },
                    }}
                >
                    <Grid container spacing={5}>

                        {/* ================= LEFT ================= */}

                        <Grid size={{ xs: 12, md: 7 }}>

                            {/* EVENT TYPE */}

                            <Box sx={{ mb: 5 }}>
                                <Typography
                                    sx={{
                                        color: gold,
                                        fontSize: "10px",
                                        letterSpacing: "3px",
                                        mb: 2,
                                    }}
                                >
                                    01 / YOUR OCCASION
                                </Typography>

                                <FormControl fullWidth>
                                    <InputLabel>
                                        Select Event Type
                                    </InputLabel>

                                    <Select
                                        value={eventType}
                                        label="Select Event Type"
                                        onChange={(event) =>
                                            setEventType(
                                                event.target.value
                                            )
                                        }
                                        sx={{
                                            color: text,

                                            "& .MuiOutlinedInput-notchedOutline":
                                                {
                                                    borderColor:
                                                        border,
                                                },

                                            "&:hover .MuiOutlinedInput-notchedOutline":
                                                {
                                                    borderColor:
                                                        gold,
                                                },

                                            "& .MuiSvgIcon-root": {
                                                color: gold,
                                            },
                                        }}
                                    >
                                        <MenuItem value="Wedding">
                                            Wedding
                                        </MenuItem>

                                        <MenuItem value="Birthday">
                                            Birthday
                                        </MenuItem>

                                        <MenuItem value="Corporate">
                                            Corporate Event
                                        </MenuItem>

                                        <MenuItem value="Engagement">
                                            Engagement
                                        </MenuItem>

                                        <MenuItem value="Private Dinner">
                                            Private Dinner
                                        </MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>

                            {/* GUESTS */}

                            <Box sx={{ mb: 5 }}>
                                <Typography
                                    sx={{
                                        color: gold,
                                        fontSize: "10px",
                                        letterSpacing: "3px",
                                        mb: 2,
                                    }}
                                >
                                    02 / NUMBER OF GUESTS
                                </Typography>

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent:
                                            "space-between",
                                        alignItems: "center",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "Georgia, serif",
                                            fontSize: "34px",
                                        }}
                                    >
                                        {guests}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: muted,
                                            fontSize: "12px",
                                        }}
                                    >
                                        Guests
                                    </Typography>
                                </Box>

                                <Slider
                                    value={guests}
                                    min={20}
                                    max={500}
                                    step={10}
                                    onChange={(event, value) =>
                                        setGuests(value)
                                    }
                                    sx={{
                                        mt: 1,
                                        color: gold,

                                        "& .MuiSlider-thumb": {
                                            width: 18,
                                            height: 18,
                                        },
                                    }}
                                />

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent:
                                            "space-between",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: muted,
                                            fontSize: "10px",
                                        }}
                                    >
                                        20
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: muted,
                                            fontSize: "10px",
                                        }}
                                    >
                                        500+
                                    </Typography>
                                </Box>
                            </Box>

                            {/* DATE */}

                            <Box sx={{ mb: 5 }}>
                                <Typography
                                    sx={{
                                        color: gold,
                                        fontSize: "10px",
                                        letterSpacing: "3px",
                                        mb: 2,
                                    }}
                                >
                                    03 / EVENT DATE
                                </Typography>

                                <Box
                                    component="input"
                                    type="date"
                                    value={date}
                                    onChange={(event) =>
                                        setDate(
                                            event.target.value
                                        )
                                    }
                                    sx={{
                                        width: "100%",
                                        boxSizing: "border-box",
                                        padding: "16px",
                                        backgroundColor:
                                            "transparent",
                                        border: `1px solid ${border}`,
                                        color: text,
                                        fontSize: "14px",
                                        outline: "none",
                                        colorScheme: dark
                                            ? "dark"
                                            : "light",

                                        "&:focus": {
                                            borderColor: gold,
                                        },
                                    }}
                                />
                            </Box>

                            {/* SPACE */}

                            <Box sx={{ mb: 5 }}>
                                <Typography
                                    sx={{
                                        color: gold,
                                        fontSize: "10px",
                                        letterSpacing: "3px",
                                        mb: 2,
                                    }}
                                >
                                    04 / CHOOSE YOUR SPACE
                                </Typography>

                                <Stack
                                    direction="row"
                                    spacing={1}
                                    useFlexGap
                                    flexWrap="wrap"
                                >
                                    {[
                                        "Grand Ballroom",
                                        "Alpine Garden",
                                        "Private Dining",
                                    ].map((item) => {
                                        const selected =
                                            space === item;

                                        return (
                                            <Chip
                                                key={item}
                                                label={item}
                                                clickable
                                                onClick={() =>
                                                    setSpace(item)
                                                }
                                                sx={{
                                                    height: "46px",
                                                    borderRadius:
                                                        "2px",
                                                    px: 1,
                                                    color: selected
                                                        ? "#17130F"
                                                        : text,
                                                    backgroundColor:
                                                        selected
                                                            ? gold
                                                            : "transparent",
                                                    border: `1px solid ${
                                                        selected
                                                            ? gold
                                                            : border
                                                    }`,

                                                    "&:hover": {
                                                        backgroundColor:
                                                            gold,
                                                        color: "#17130F",
                                                    },
                                                }}
                                            />
                                        );
                                    })}
                                </Stack>
                            </Box>

                            {/* EXPERIENCES */}

                            <Box>
                                <Typography
                                    sx={{
                                        color: gold,
                                        fontSize: "10px",
                                        letterSpacing: "3px",
                                        mb: 2,
                                    }}
                                >
                                    05 / ADD EXPERIENCES
                                </Typography>

                                <Stack
                                    direction="row"
                                    spacing={1}
                                    useFlexGap
                                    flexWrap="wrap"
                                >
                                    {experienceList.map((item) => {
                                        const selected =
                                            experiences.includes(
                                                item
                                            );

                                        return (
                                            <Chip
                                                key={item}
                                                label={
                                                    selected
                                                        ? `✓ ${item}`
                                                        : item
                                                }
                                                clickable
                                                onClick={() =>
                                                    toggleExperience(
                                                        item
                                                    )
                                                }
                                                sx={{
                                                    height: "42px",
                                                    borderRadius:
                                                        "2px",
                                                    color: selected
                                                        ? "#17130F"
                                                        : text,
                                                    backgroundColor:
                                                        selected
                                                            ? gold
                                                            : "transparent",
                                                    border: `1px solid ${
                                                        selected
                                                            ? gold
                                                            : border
                                                    }`,

                                                    "&:hover": {
                                                        backgroundColor:
                                                            gold,
                                                        color: "#17130F",
                                                    },
                                                }}
                                            />
                                        );
                                    })}
                                </Stack>
                            </Box>
                        </Grid>

                        {/* ================= RIGHT SUMMARY ================= */}

                        <Grid size={{ xs: 12, md: 5 }}>

                            <Box
                                sx={{
                                    height: "100%",
                                    minHeight: {
                                        xs: "500px",
                                        md: "100%",
                                    },
                                    backgroundColor: dark
                                        ? "#0F0E12"
                                        : "#F1EDE5",
                                    border: `1px solid ${border}`,
                                    p: {
                                        xs: 3,
                                        md: 4,
                                    },
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: gold,
                                        fontSize: "10px",
                                        letterSpacing: "3px",
                                    }}
                                >
                                    YOUR ALPINE EXPERIENCE
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily:
                                            "Georgia, serif",
                                        fontSize: "32px",
                                        mt: 2,
                                        mb: 4,
                                    }}
                                >
                                    Your Event
                                </Typography>

                                <Divider
                                    sx={{
                                        borderColor: border,
                                        mb: 3,
                                    }}
                                />

                                <Stack spacing={2.5}>

                                    {/* OCCASION */}

                                    <Box>
                                        <Typography
                                            sx={{
                                                color: muted,
                                                fontSize: "10px",
                                                letterSpacing: "1px",
                                            }}
                                        >
                                            OCCASION
                                        </Typography>

                                        <Typography
                                            sx={{
                                                mt: 0.5,
                                                fontSize: "15px",
                                            }}
                                        >
                                            {eventType ||
                                                "Not selected"}
                                        </Typography>
                                    </Box>

                                    {/* GUESTS */}

                                    <Box>
                                        <Typography
                                            sx={{
                                                color: muted,
                                                fontSize: "10px",
                                                letterSpacing: "1px",
                                            }}
                                        >
                                            GUESTS
                                        </Typography>

                                        <Typography
                                            sx={{
                                                mt: 0.5,
                                                fontSize: "15px",
                                            }}
                                        >
                                            {guests} Guests
                                        </Typography>
                                    </Box>

                                    {/* DATE */}

                                    <Box>
                                        <Typography
                                            sx={{
                                                color: muted,
                                                fontSize: "10px",
                                                letterSpacing: "1px",
                                            }}
                                        >
                                            DATE
                                        </Typography>

                                        <Typography
                                            sx={{
                                                mt: 0.5,
                                                fontSize: "15px",
                                            }}
                                        >
                                            {date ||
                                                "Not selected"}
                                        </Typography>
                                    </Box>

                                    {/* SPACE */}

                                    <Box>
                                        <Typography
                                            sx={{
                                                color: muted,
                                                fontSize: "10px",
                                                letterSpacing: "1px",
                                            }}
                                        >
                                            SPACE
                                        </Typography>

                                        <Typography
                                            sx={{
                                                mt: 0.5,
                                                fontSize: "15px",
                                            }}
                                        >
                                            {space ||
                                                "Not selected"}
                                        </Typography>
                                    </Box>

                                    {/* EXPERIENCES */}

                                    <Box>
                                        <Typography
                                            sx={{
                                                color: muted,
                                                fontSize: "10px",
                                                letterSpacing: "1px",
                                            }}
                                        >
                                            EXPERIENCES
                                        </Typography>

                                        <Typography
                                            sx={{
                                                mt: 0.5,
                                                fontSize: "15px",
                                                lineHeight: 1.7,
                                            }}
                                        >
                                            {experiences.length > 0
                                                ? experiences.join(
                                                      ", "
                                                  )
                                                : "None selected"}
                                        </Typography>
                                    </Box>
                                </Stack>

                                {/* PRICE */}

                                <Box
                                    sx={{
                                        mt: "auto",
                                        pt: 4,
                                    }}
                                >
                                    <Divider
                                        sx={{
                                            borderColor: border,
                                            mb: 3,
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            color: muted,
                                            fontSize: "10px",
                                            letterSpacing: "2px",
                                        }}
                                    >
                                        ESTIMATED EXPERIENCE
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "Georgia, serif",
                                            fontSize: "32px",
                                            color: gold,
                                            mt: 1,
                                        }}
                                    >
                                        ₹{getEstimate()}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: muted,
                                            fontSize: "10px",
                                            mt: 1,
                                        }}
                                    >
                                        *Indicative estimate
                                    </Typography>

                                    <Button
                                        fullWidth
                                        variant="contained"
                                        sx={{
                                            mt: 3,
                                            py: 1.7,
                                            borderRadius: "2px",
                                            backgroundColor: gold,
                                            color: "#17130F",
                                            textTransform: "none",
                                            fontSize: "13px",
                                            fontWeight: 600,
                                            boxShadow: "none",

                                            "&:hover": {
                                                backgroundColor:
                                                    "#D6B980",
                                                boxShadow: "none",
                                            },
                                        }}
                                    >
                                        Request Proposal →
                                    </Button>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* FOOT NOTE */}

                <Typography
                    sx={{
                        textAlign: "center",
                        color: muted,
                        fontSize: "11px",
                        letterSpacing: "1px",
                        mt: 4,
                    }}
                >
                    Every Alpine celebration is tailored exclusively
                    for you.
                </Typography>
            </Container>
        </Box>
    );
}

export default Banquets;