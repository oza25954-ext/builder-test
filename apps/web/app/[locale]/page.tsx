import Link from "next/link";

import { Button, PageContainer } from "@pegasus/design-system";

import { SnackbarTest } from "../components/SnackbarTest";

const Home = () => {
  return (
    <PageContainer>
      <h1>Pegasus Airlines</h1>
      <p>Hoş geldiniz!</p>
      <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
        <Link href="/booking">
          <Button color="primary" variant="contained">
            Rezervasyonlarım
          </Button>
        </Link>
        <SnackbarTest />
      </div>
    </PageContainer>
  );
};

export default Home;
