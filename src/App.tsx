import { LandingLayout } from "./layouts/LandingLayout";
import { ErrorBoundary } from "./components/common/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <LandingLayout />
    </ErrorBoundary>
  );
}

export default App;
