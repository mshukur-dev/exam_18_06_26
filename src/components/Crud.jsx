import { Box, Button, Container, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import CrudCard from "./CrudCard";
import { Dialog, InputBase } from "@mui/material";
const image_url = "https://to-dos-api.softclub.tj/images/";

const url = "https://to-dos-api.softclub.tj/api/to-dos";
const Crud = () => {
    const [open, setOpen] = useState(false);
    const [todos, setTodos] = useState([]);
    async function getTodos() {
        try {
            const { data } = await axios.get(url);
            setTodos(data.data);
        } catch (error) {
            console.log(error);
        }
    }
    async function deleteTodo(id) {
        try {
            await axios.delete(`${url}?id=${id}`);
            getTodos();
        } catch (error) {
            console.log(error);
        }
    }
    async function deleteImage(imageId) {
        try {
            await axios.delete(`${url}/images/${imageId}`);
            getTodos();
        } catch (error) {
            console.log(error);
        }
    }
    async function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData();
        formData.append("Name", e.target.name.value);
        formData.append("Description", e.target.description.value);
        const files = e.target.image.files;
        if (files && files.length > 0) {
            for (let i = 0; i < files.length; i++) {
                formData.append("Images", files[i]);
            }
        }
        try {
            await axios.post(url, formData);
            getTodos();
            setOpen(false);
        } catch (error) {
            console.log(error);
        }
    }
    async function handleSubmitUpdate(id, e) {
        e.preventDefault();
        try {
            const updateTodo = {
                id: id,
                name: e.target.name.value,
                description: e.target.description.value,
            };
            await axios.put(url, updateTodo);
            getTodos();
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getTodos();
    }, []);
    return (
        <Box component="section" sx={{ py: "80px", backgroundColor: "#fff" }}>
            {/* РАЗМЕТКА МОДАЛКИ (ВСТАВЛЯТЬ ВНУТРЬ JSX ТВОЕГО КОМПОНЕНТА) */}
            <Dialog
                open={open} // Управляй состоянием (true/false) из родительского компонента
                onClose={() => setOpen(false)}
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
                    onSubmit={handleSubmit}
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

                    {/* Поле 3: Кастомный инпут для загрузки ФОТО в стиле макета */}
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
                            Destination Image
                        </Typography>
                        <Button
                            component="label"
                            fullWidth
                            sx={{
                                border: "2px dashed #EAEAEA",
                                borderRadius: "16px",
                                p: "32px 16px",
                                backgroundColor: "#F9F9F9",
                                color: "#666",
                                textTransform: "none",
                                display: "flex",
                                flexDirection: "column",
                                gap: "8px",
                                "&:hover": {
                                    backgroundColor: "#F4F5F6",
                                    borderColor: "#000",
                                },
                            }}
                        >
                            {/* Иконка загрузки (можно заменить на CloudUpload) */}
                            <Typography
                                variant="body2"
                                sx={{
                                    fontWeight: 600,
                                    color: "#000",
                                    fontSize: "13px",
                                }}
                            >
                                Image
                            </Typography>

                            {/* Скрытый нативный инпут файла */}
                            <input
                                type="file"
                                name="image"
                                hidden
                                accept="image/*"
                                multiple
                            />
                        </Button>
                    </Box>

                    {/* Кнопки управления внизу */}
                    <Box sx={{ display: "flex", gap: "12px", mt: "16px" }}>
                        <Button
                            onClick={() => setOpen(false)} // Функция закрытия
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
            <Container maxWidth="false" sx={{ maxWidth: "1380px" }}>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        mb: "48px",
                        flexDirection: { xs: "column", md: "row" },
                        gap: { xs: "20px", md: "0px" },
                        textAlign: { xs: "center", md: "left" },
                    }}
                >
                    <Box>
                        <Typography
                            variant="h2"
                            sx={{
                                fontSize: { xs: "32px", md: "40px" },
                                fontWeight: 800,
                                color: "#000",
                                mb: "12px",
                            }}
                        >
                            Crud
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "#888888", fontSize: "15px" }}
                        ></Typography>
                    </Box>

                    {/* Черная круглая кнопка "View More" */}
                    <Button
                        onClick={() => setOpen(true)}
                        variant="contained"
                        sx={{
                            backgroundColor: "#000",
                            color: "#fff",
                            borderRadius: "50px",
                            textTransform: "none",
                            fontWeight: 600,
                            p: "12px 28px",
                            boxShadow: "none",
                            width: { xs: "100%", md: "auto" },
                            "&:hover": {
                                backgroundColor: "#222",
                                boxShadow: "none",
                            },
                        }}
                    >
                        Add
                    </Button>
                </Box>
                <div className="grid grid-cols-3 gap-6 max-mb:grid-cols-1">
                    {todos.length > 0 ? (
                        todos.map((todo) => (
                            <CrudCard
                                isCompleted={todo.isCompleted}
                                id={todo.id}
                                deleteTodo={deleteTodo}
                                key={todo.id}
                                images={todo.images}
                                imageUrl={image_url}
                                name={todo.name}
                                description={todo.description}
                                handleSubmitUpdate={handleSubmitUpdate}
                                getTodos={getTodos}
                                deleteImage={deleteImage}
                            />
                        ))
                    ) : (
                        <h1>loading...</h1>
                    )}
                </div>
            </Container>
        </Box>
    );
};

export default Crud;
