import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
export default function MenuDrop({
    label,
    text1,
    text2,
    text3,
    startIcon = "",
}) {
    const id = React.useId();
    const buttonId = `${id}-button`;
    const menuId = `${id}-menu`;
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div>
            <Button
                id={buttonId}
                aria-controls={open ? menuId : undefined}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={handleClick}
                startIcon={startIcon}
                endIcon={<KeyboardArrowDownIcon sx={{ color: "#000000" }} />}
                sx={{
                    color: "#000000",
                    fontWeight: 500,
                    fontSize: "15px",
                    backgroundColor: "#E4E6E8",
                    borderRadius: "50px",
                    padding: "8px 20px",
                    lineHeight: "1",
                }}
            >
                {label}
            </Button>
            <Menu
                id={menuId}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                    paper: {
                        sx: {
                            width: "100%",
                            maxWidth: "150px",
                            backgroundColor: "#f5f5f5",
                            mt: 1,
                        },
                    },
                    list: {
                        "aria-labelledby": buttonId,
                    },
                }}
                PaperProps={{
                    sx: {
                        backgroundColor: "#ffffff",
                        backdropFilter: "blur(10px)",
                    },
                }}
            >
                <MenuItem sx={{ fontSize: "15px" }} onClick={handleClose}>
                    {text1}
                </MenuItem>
                <MenuItem sx={{ fontSize: "15px" }} onClick={handleClose}>
                    {text2}
                </MenuItem>
                <MenuItem sx={{ fontSize: "15px" }} onClick={handleClose}>
                    {text3}
                </MenuItem>
            </Menu>
        </div>
    );
}
