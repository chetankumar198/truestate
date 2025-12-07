import SalesPage from "./components/SalesPage";
import ThemeProvider from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <SalesPage />
    </ThemeProvider>
  );
}
