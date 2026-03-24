import { useApp } from '@/contexts/AppContext';
import QrLoginScreen from '@/components/QrLoginScreen';
import AppLayout from '@/components/AppLayout';

const Index = () => {
  const { isLoggedIn } = useApp();
  return isLoggedIn ? <AppLayout /> : <QrLoginScreen />;
};

export default Index;
