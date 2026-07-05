import { MainLayout } from "./MainLayout";
import { AppRoutes } from "./routes/AppRoutes";

export const App = ()=>{
  return (
    <MainLayout>
      <AppRoutes/>
    </MainLayout>
  );
}
