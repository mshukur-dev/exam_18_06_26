import React, { useState } from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    IconButton,
    InputBase,
    Dialog,
    Button,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import axios from "axios";
const CrudCard = ({
    isCompleted,
    deleteTodo,
    id,
    images,
    imageUrl,
    name,
    description,
    handleSubmitUpdate,
    getTodos,
    deleteImage,
}) => {
    const [openEdit, setOpenEdit] = useState(false);

    const handleSubmitUpdateWrapper = async (e) => {
        await handleSubmitUpdate(id, e);
        setOpenEdit(false);
    };

    const handleStatusChange = async () => {
        try {
            await axios.put(
                `https://to-dos-api.softclub.tj/completed?id=${id}`,
            );
            getTodos();
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeleteImage = async (imageId) => {
        await deleteImage(imageId);
    };

    return (
        <Card
            sx={{
                borderRadius: "24px",
                boxShadow: "none",
                border: "1px solid #f0f0f0",
                height: "350px",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#fff",
                p: "12px", // Внутренний отступ самой карточки, как на макете
                "&:hover": {
                    boxShadow: "0px 10px 20px rgba(0,0,0,0.04)",
                },
            }}
        >
            <Dialog
                open={openEdit} // Управляй состоянием (true/false) из родительского компонента
                onClose={() => setOpenEdit(false)}
                sx={{
                    "& .MuiDialog-paper": {
                        borderRadius: "28px",
                        p: "24px",
                        maxWidth: "500px",
                        width: "100%",
                        boxShadow: "0px 20px 40px rgba(0,0,0,0.08)",
                        backgroundColor: "#fff",
                    },
                }} // Функция закрытия модалки
                PaperProps={{
                    sx: {
                        borderRadius: "28px",
                        p: "24px",
                        maxWidth: "1000px",
                        width: "100%",
                        boxShadow: "0px 20px 40px rgba(0,0,0,0.08)",
                        backgroundColor: "#fff",
                    },
                }}
            >
                {/* Заголовок формы */}
                <Box sx={{ mb: "32px", textAlign: "center" }}>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 850,
                            color: "#000",
                            mb: "8px",
                            fontSize: "24px",
                        }}
                    >
                        Add New
                    </Typography>
                </Box>

                {/* Сама форма */}
                <Box
                    component="form"
                    noValidate
                    onSubmit={handleSubmitUpdateWrapper}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "24px",
                    }}
                >
                    {/* Поле 1: Текстовый инпут (Например, Название) */}
                    <Box>
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 700,
                                color: "#000",
                                mb: "8px",
                                fontSize: "14px",
                            }}
                        >
                            Name
                        </Typography>
                        <InputBase
                            placeholder="Name"
                            name="name"
                            defaultValue={name}
                            fullWidth
                            sx={{
                                border: "1px solid #EAEAEA",
                                borderRadius: "12px",
                                p: "10px 16px",
                                fontSize: "14px",
                                backgroundColor: "#fff",
                                "&:focus-within": { borderColor: "#000" },
                            }}
                        />
                    </Box>

                    {/* Поле 2: Текстовый инпут (Например, Количество туров) */}
                    <Box>
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 700,
                                color: "#000",
                                mb: "8px",
                                fontSize: "14px",
                            }}
                        >
                            Description
                        </Typography>
                        <InputBase
                            placeholder="Description"
                            name="description"
                            defaultValue={description}
                            fullWidth
                            sx={{
                                border: "1px solid #EAEAEA",
                                borderRadius: "12px",
                                p: "10px 16px",
                                fontSize: "14px",
                                backgroundColor: "#fff",
                                "&:focus-within": { borderColor: "#000" },
                            }}
                        />
                    </Box>

                    <Box sx={{ display: "flex", gap: "12px", mt: "16px" }}>
                        <Button
                            onClick={() => setOpenEdit(false)} // Функция закрытия
                            fullWidth
                            sx={{
                                backgroundColor: "#F4F5F6",
                                color: "#000",
                                borderRadius: "100px",
                                textTransform: "none",
                                fontWeight: 700,
                                py: "12px",
                                "&:hover": { backgroundColor: "#EAEAEA" },
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{
                                backgroundColor: "#000",
                                color: "#fff",
                                borderRadius: "100px",
                                textTransform: "none",
                                fontWeight: 700,
                                py: "12px",
                                boxShadow: "none",
                                "&:hover": {
                                    backgroundColor: "#222",
                                    boxShadow: "none",
                                },
                            }}
                        >
                            Save Details
                        </Button>
                    </Box>
                </Box>
            </Dialog>
            {/* Слайдер изображений */}
            <Box
                sx={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    height: "200px",
                    position: "relative",
                    "& .swiper": {
                        height: "100%",
                    },
                    "& .swiper-slide": {
                        position: "relative",
                    },
                    "& .swiper-slide img": {
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                    },
                }}
            >
                <Swiper
                    modules={[Navigation, Pagination]}
                    pagination={{ clickable: true }}
                    navigation
                    loop={images.length > 1}
                >
                    {images.map((image) => (
                        <SwiperSlide
                            key={image.id}
                            style={{
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            <Box
                                sx={{
                                    position: "relative",
                                    width: "100%",
                                    height: "100%",
                                    "&:hover .delete-icon": {
                                        opacity: 1,
                                    },
                                }}
                            >
                                <img
                                    src={imageUrl + image.imageName}
                                    alt={name}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }}
                                />
                                <IconButton
                                    className="delete-icon"
                                    onClick={() => handleDeleteImage(image.id)}
                                    sx={{
                                        position: "absolute",
                                        top: '30px',
                                        left: '30px',
                                        transform: "translate(-50%, -50%)",
                                        backgroundColor: "rgba(255, 0, 0, 0.8)",
                                        color: "#fff",
                                        opacity: 0,
                                        transition: "opacity 0.3s ease",
                                        "&:hover": {
                                            backgroundColor:
                                                "rgba(255, 0, 0, 1)",
                                        },
                                    }}
                                >
                                    <DeleteIcon sx={{ fontSize: "24px" }} />
                                </IconButton>
                            </Box>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Box>

            {/* Контент под картинкой */}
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
                    <div className="flex items-center gap-4 mb-5">
                        <div
                            onClick={handleStatusChange}
                            className={`w-[10px] h-[10px] rounded-full cursor-pointer ${
                                isCompleted
                                    ? "bg-green-500 shadow-[0px_0px_10px_0px_green]"
                                    : "bg-red-500 shadow-[0px_0px_10px_0px_red]"
                            }`}
                        >
                            {" "}
                        </div>
                        <p className="">Click</p>
                    </div>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            fontSize: "18px",
                            color: "#000",
                            mb: "4px",
                        }}
                    >
                        {name}
                    </Typography>

                    <Typography
                        variant="body2"
                        sx={{ color: "#888888", fontSize: "13px" }}
                    >
                        {description}
                    </Typography>
                </Box>

                {/* Круглая маленькая стрелочка */}
                <div className="flex items-center gap-4">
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
                    <IconButton
                        sx={{
                            backgroundColor: "#f5f5f5",
                            color: "#000",
                            width: "32px",
                            height: "32px",
                            "&:hover": { backgroundColor: "#e0e0e0" },
                        }}
                    >
                        <EditIcon
                            onClick={() => setOpenEdit(true)}
                            sx={{ fontSize: "16px" }}
                        />
                    </IconButton>
                    <IconButton
                        onClick={() => deleteTodo(id)}
                        sx={{
                            backgroundColor: "#f5f5f5",
                            color: "#000",
                            width: "32px",
                            height: "32px",
                            color: "red",
                            transition: "all 0.5s ease",
                            "&:hover": { backgroundColor: "#ff000021" },
                        }}
                    >
                        <DeleteIcon sx={{ fontSize: "16px" }} />
                    </IconButton>
                </div>
            </CardContent>
        </Card>
    );
};

export default CrudCard;
