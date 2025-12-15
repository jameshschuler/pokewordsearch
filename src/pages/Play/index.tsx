import { useRef } from "react";
import { FaCircleInfo } from "react-icons/fa6";
import { Link } from "react-router-dom";
import Box from "../../components/Box";
import { DifficultyInfo } from "../../components/DifficultyInfo";
import Modal from "../../components/Modal";
import Page from "../../components/Page";

export default function PlayPage() {
  const modal = useRef<HTMLDialogElement>();

  return (
    <Page>
      <Box>
        <div
          className="absolute right-4 top-4 hover:cursor-pointer text-xl"
          onClick={() => modal.current?.showModal()}
        >
          <FaCircleInfo />
        </div>
        <h1 className="text-4xl">Select Difficulty</h1>
        <div className="flex gap-4 flex-col w-3/4 mt-10">
          <Link
            to={"/play/easy"}
            role="button"
            className="btn text-lg bg-green-400 hover:bg-green-500 rounded-xl"
          >
            Easy
          </Link>
          <Link
            to={"/play/medium"}
            role="button"
            className="btn text-lg bg-yellow-400 hover:bg-yellow-500 rounded-xl"
          >
            Medium
          </Link>
          <Link
            to={"/play/hard"}
            role="button"
            className="btn text-lg bg-red-400 hover:bg-red-500 rounded-xl"
          >
            Hard
          </Link>
          <Link to={"/"} className="btn text-lg mt-4 rounded-xl" role="button">
            Back
          </Link>
        </div>
      </Box>
      <Modal ref={modal}>
        <h1 className="font-semibold text-xl">About</h1>
        <DifficultyInfo />
      </Modal>
    </Page>
  );
}
