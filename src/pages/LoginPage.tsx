import {useState} from "react";
import {
    Avatar,
    Box,
    Button,
    CircularProgress,
    Container,
    CssBaseline,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import authApi from "../api/authApi";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const res = await authApi.login({email, password});
            localStorage.setItem("accessToken", res.token);
            setMessage(`Welcome, ${res.username}`);
        } catch (error: any) {
            if (error.response?.status === 401) {
                setMessage("Sai email hoặc mật khẩu");
            } else {
                setMessage("Lỗi kết nối server");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container component="main" maxWidth="xs">
            <CssBaseline/>
            <Paper
                elevation={6}
                sx={{
                    mt: 8,
                    p: 4,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    borderRadius: 4,
                }}
            >
                <Avatar sx={{m: 1, bgcolor: "primary.main"}}>
                    <LockOutlinedIcon/>
                </Avatar>

                <Typography component="h1" variant="h5" sx={{mb: 2}}>
                    Sign in
                </Typography>

                <Box component="form" onSubmit={handleLogin} sx={{width: "100%"}}>
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        label="Email Address"
                        autoComplete="email"
                        autoFocus
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        label="Password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        sx={{mt: 3, mb: 2}}
                    >
                        {loading ? <CircularProgress size={24}/> : "Sign In"}
                    </Button>

                    {message && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            align="center"
                            sx={{mt: 1}}
                        >
                            {message}
                        </Typography>
                    )}
                </Box>
            </Paper>
        </Container>
    );
}
