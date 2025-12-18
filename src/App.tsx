import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Router } from './components/Router';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Header />
        <div className="pt-16">
          <Router />
        </div>
      </div>
    </AuthProvider>
  );
}

export default App;
