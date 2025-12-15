import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Grid } from "../../components/Grid";
import { ImageContainer } from "../../components/ImageContainer";
import Modal from "../../components/Modal";
import Page from "../../components/Page";
import { PageLoader } from "../../components/PageLoader";
import { easyConfig } from "../../constants";
import { Poke, PokeResponse } from "../../types";
import { getRandomInts } from "../../util";

const whitelist = ["altered", "origin", "incarnate", "shield", "single-strike"];

// TODO: move to hook
const fetchPokemon = async () => {
  const randomIds = getRandomInts(8);
  const requests = randomIds.map((id: number) => {
    return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  });

  const responses = await Promise.all(requests);
  const responseJson = responses.map((res) => res.json());
  const responseData = await Promise.all(responseJson);

  const pokes = responseData.map(({ id, name, sprites }: PokeResponse) => {
    return {
      name,
      id,
      imageUrl: sprites.other["official-artwork"]["front_default"],
    } as Poke;
  });

  const parsedNames = pokes.map((poke: Poke) => {
    if (poke.name.includes("-")) {
      const parts = poke.name.split("-");
      if (whitelist.includes(parts[1])) {
        return parts[0];
      } else {
        return poke.name.replace("-", "");
      }
    } else {
      return poke.name;
    }
  });

  return { pokes, parsedNames };
};

export function GamePage() {
  const navigate = useNavigate();
  const [words, setWords] = useState<string[]>([]);
  const modal = useRef<HTMLDialogElement>();
  const [loading, setLoading] = useState(true);
  const [pokes, setPokes] = useState<Poke[]>([]);

  const fetchWords = async () => {
    const { pokes, parsedNames } = await fetchPokemon();
    setPokes(pokes);
    setWords(parsedNames);
    console.log(pokes);
    setLoading(false);
  };

  useEffect(() => {
    // TODO: move to parent component
    fetchWords();
  }, []);

  const handleGameComplete = () => {
    modal.current?.showModal();
  };

  const resetGame = async () => {
    setLoading(true);
    fetchWords();
  };

  return (
    <Page>
      <div className="flex gap-4 my-8 w-full md:flex-row flex-col min-h-[600px]">
        {loading ? (
          <PageLoader />
        ) : (
          <>
            <Grid
              difficultyConfig={easyConfig}
              handleGameComplete={handleGameComplete}
              words={words}
            />
            <ImageContainer pokes={pokes} />
          </>
        )}
      </div>
      <Modal
        ref={modal}
        title="Game Over!"
        dismissible={false}
        confirmAction={
          <button className="btn btn-success text-white" onClick={resetGame}>
            Play Again
          </button>
        }
        denyAction={
          <button className="btn" onClick={() => navigate("/")}>
            Close
          </button>
        }
      >
        <p className="font-semibold text-center">
          Congratulations you found all the Pokémon!
        </p>
      </Modal>
    </Page>
  );
}
