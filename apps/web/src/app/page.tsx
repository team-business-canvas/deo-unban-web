import { Container, Typography, Box } from "@mui/material";

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box className="flex min-h-screen flex-col items-center justify-center">
        <Typography variant="h3" component="h1" gutterBottom>
          Unban
        </Typography>
        <Typography variant="body1" className="text-gray-500">
          Welcome to Unban
        </Typography>
      </Box>
    </Container>
  );
}
