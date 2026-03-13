import { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import Header from "./components/Header";
import { CustomerForm } from "./components/CustomerForm";
import { CustomerList } from "./components/CustomerList";

const GlobalStyle = createGlobalStyle`
  :root {
    --background: #f4f5f7;
    --card: #ffffff;
    --text: #1f2937;
    --muted: #6b7280;
    --border: rgba(15, 23, 42, 0.12);
    --primary: #2563eb;
    --primary-contrast: #ffffff;
    --danger: #dc2626;
    --success: #16a34a;
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: var(--background);
    color: var(--text);
  }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Main = styled.main`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 24px 20px 40px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  grid-template-columns: 1fr 2fr;
`;

const Footer = styled.footer`
  padding: 10px 20px 20px;
  margin-top: auto;
  color: var(--muted);
  text-align: center;
  font-size: 13px;
`;

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleCustomerCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <AppContainer>
      <GlobalStyle />
      <Header />

      <Main>
        <CustomerForm onCustomerCreated={handleCustomerCreated} />
        <CustomerList refreshTrigger={refreshTrigger} />
      </Main>

      <Footer>
        <small>Signature is stored as a Base64 image and submitted to the API.</small>
      </Footer>
    </AppContainer>
  );
}

export default App;
