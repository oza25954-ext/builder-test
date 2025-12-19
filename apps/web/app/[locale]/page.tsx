import Link from "next/link";

import { Button, PageContainer } from "@pegasus/design-system";
import { SnackbarTest } from "../components/SnackbarTest";

const Home = () => {
  return (
    <PageContainer>
      <h1>Pegasus Airlines</h1>
      <p>Hoş geldiniz!</p>
      <div style={{ marginTop: "24px", display: "flex", gap: "16px" }}>
        <Link href="/booking">
          <Button variant="contained" color="primary">
            Rezervasyonlarım
          </Button>
        </Link>
        <Link href="/profile">
          <Button variant="outlined" color="primary">
            Profilim
          </Button>
        </Link>
        <SnackbarTest />
      </div>
    </PageContainer>
  );
};

export default Home;
