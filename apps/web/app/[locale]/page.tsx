import { PageContainer } from "@pegasus/design-system";

import { SnackbarTest } from "../components/SnackbarTest";

const Home = () => {
  return (
    <PageContainer>
      <h1>Pegasus Airlines</h1>
      <p>Hoş geldiniz!</p>
      <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
        <SnackbarTest />
      </div>
    </PageContainer>
  );
};

export default Home;
