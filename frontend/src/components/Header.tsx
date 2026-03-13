import styled from "styled-components";

const HeaderContainer = styled.header`
  padding: 24px 20px 0;
  max-width: 980px;
  margin: 0 auto;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 2rem;
`;

const Subtitle = styled.p`
  margin: 8px 0 0;
  color: var(--muted);
`;

function Header() {
  return (
    <HeaderContainer>
      <Title>Customer Management</Title>
      <Subtitle>Register a new customer and capture their signature.</Subtitle>
    </HeaderContainer>
  );
}

export default Header;