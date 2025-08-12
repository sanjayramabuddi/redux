import "./App.css";
import AddHabitForm from "./components/AddHabitForm";
import { Counter } from "./components/Counter";
import { Container, Typography } from "@mui/material";

function App() {
  return (
    <>
      <Container maxWidth="md">
        <Typography component="h1" variant="h2">
          Habit Tracker
        </Typography>
        <AddHabitForm />
      </Container>
      {/* <Counter /> */}
    </>
  );
}

export default App;
