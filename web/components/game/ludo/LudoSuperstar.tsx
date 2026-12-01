import React from "react";
import LudoBoardView from "./LudoBoardView";

type LudoSuperstarProps = {
  playerCount: "2" | "4";
  onGameStart: (players: any) => void;
  stake: number;
};

export const LudoSuperstar = ({
  playerCount,
  onGameStart,
  stake,
}: LudoSuperstarProps) => {
  return (
    <LudoBoardView
      playerCount={playerCount}
      onGameStart={onGameStart}
      stake={stake}
    />
  );
};