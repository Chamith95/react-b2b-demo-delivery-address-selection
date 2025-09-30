import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { CheckoutAddress } from './pages/CheckoutAddress';
import { theme } from './theme';
import './App.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CheckoutAddress />
    </ThemeProvider>
  );
}

export default App;
