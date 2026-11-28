import React, { useState } from "react";
import LudoBoardView, { Player, Token } from "./LudoBoardView";
import LudoAeroBoard from "./LudoAeroBoard";

type ScreenProps = {
  onNavigate: (screen: string) => void;
  players?: Player[];
  tokens?: Token[];
  legalMoves?: { tokenId: string; destination: number | "finished" }[];
  onMoveToken?: (tokenId: string, destination: number | "finished") => void;
};

const EmptyScreen = ({ onNavigate }: ScreenProps) => null;

const ClassicBoardScreen = ({
  players = [],
  tokens = [],
  legalMoves = [],
  onMoveToken = () => {},
}: ScreenProps) => (
  <LudoBoardView
    players={players}
    tokens={tokens}
    legalMoves={legalMoves}
    onMoveToken={onMoveToken}
  />
);

const AeroBoardScreen = ({
  players = [],
  tokens = [],
  legalMoves = [],
  onMoveToken = () => {},
}: ScreenProps) => (
  <LudoAeroBoard
    players={players}
    tokens={tokens}
    legalMoves={legalMoves}
    onMoveToken={onMoveToken}
  />
);

const screenMap: Record<string, React.ComponentType<ScreenProps>> = {
  splash: EmptyScreen,
  home: EmptyScreen,
  mode: EmptyScreen,
  player: EmptyScreen,
  "play-type": EmptyScreen,
  stake: EmptyScreen,
  board: ClassicBoardScreen,
  aero: AeroBoardScreen,
  results: EmptyScreen,
};

export default function CornerStar() {
  const [currentScreen, setCurrentScreen] = useState("splash");
  const ScreenComponent = screenMap[currentScreen] ?? EmptyScreen;

  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-950 text-white">
      <ScreenComponent onNavigate={setCurrentScreen} />
    </div>
  );
}