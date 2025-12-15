import { Link } from "react-router-dom";
import Box from "../../components/Box";
import Page from "../../components/Page";

export default function HomePage() {
  return (
    <Page>
      <Box>
        <h1 className="text-5xl">AppName</h1>
        <div className="flex gap-6 flex-col w-full">
          <Link
            to={"play"}
            className="btn btn-block text-lg rounded-xl"
            role="button"
          >
            Play!
          </Link>
          <Link
            to={"settings"}
            className="btn btn-block text-lg rounded-xl"
            role="button"
          >
            Settings
          </Link>
        </div>
      </Box>
    </Page>
  );
}
