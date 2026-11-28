import React from "react";
import { COLORS, PATH, SAFE_SET, Color, Player, Token } from "./LudoBoardView";

// Aero jumps: 6th tile → 7th tile
export const AERO_JUMPS: Record<number, number> = {
  5: 6,
  18: 19,
  31: 32,
  44: 45,
};

interface LudoAeroBoardProps {
  players: Player[];
  tokens: Token[];
  legalMoves: { tokenId: string; destination: number | "finished" }[];
  onMoveToken: (tokenId: string, destination: number | "finished") => void;
}

export default function LudoAeroBoard({
  players,
  tokens,
  legalMoves,
  onMoveToken,
}: LudoAeroBoardProps) {
  return (
    <div style={aeroStyles.boardWrap}>
      <div style={aeroStyles.board}>
        {Array.from({ length: 15 }).map((_, r) =>
          Array.from({ length: 15 }).map((_, c) => {
            // Center
            if (r >= 6 && r <= 8 && c >= 6 && c <= 8) {
              if (r === 6 && c === 6) {
                return (
                  <div
                    key="center"
                    style={{
                      gridColumn: "7 / span 3",
                      gridRow: "7 / span 3",
                      background: "#f1e9d0",
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gridTemplateRows: "1fr 1fr",
                      gap: 4,
                      transform: "rotate(45deg)",
                      margin: "8%",
                    }}
                  >
                    <div style={{ background: COLORS.red, borderRadius: 8 }} />
                    <div style={{ background: COLORS.green, borderRadius: 8 }} />
                    <div style={{ background: COLORS.yellow, borderRadius: 8 }} />
                    <div style={{ background: COLORS.blue, borderRadius: 8 }} />
                  </div>
                );
              }
              return null;
            }

            // Homes
            const homeMap: Record<string, Color> = {
              "0-0": "green",
              "0-9": "yellow",
              "9-0": "red",
              "9-9": "blue",
            };
            const homeKey = `${r}-${c}`;
            if (homeMap[homeKey]) {
              const col = homeMap[homeKey];
              const isActiveHome = players.some((p) => p.color === col);
              const homeTokens = tokens.filter(
                (t) => t.color === col && t.position === "home"
              );

              return (
                <div
                  key={homeKey}
                  style={{
                    gridColumn: `${c + 1} / span 6`,
                    gridRow: `${r + 1} / span 6`,
                    background: isActiveHome ? COLORS[col] : "#64748b",
                    opacity: isActiveHome ? 1 : 0.4,
                    margin: "6%",
                    borderRadius: "18%",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: "70%",
                      height: "70%",
                      background: "#fffdf5",
                      borderRadius: "20%",
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gridTemplateRows: "1fr 1fr",
                      gap: "10%",
                      padding: "10%",
                    }}
                  >
                    {[0, 1, 2, 3].map((n) => (
                      <div
                        key={n}
                        style={{
                          background: isActiveHome ? COLORS[col] : "#94a3b8",
                          borderRadius: "50%",
                          position: "relative",
                        }}
                      >
                        {homeTokens[n] && (
                          <div
                            style={{
                              position: "absolute",
                              inset: "10%",
                              borderRadius: "40% 40% 48% 48%",
                              background: `linear-gradient(145deg, #fff, ${COLORS[col]})`,
                              boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            // Path cells
            const pathIndex = PATH.findIndex(([pr, pc]) => pr === r && pc === c);
            const isPath = pathIndex !== -1;
            const isSafe = SAFE_SET.has(pathIndex);
            const isAeroJump = AERO_JUMPS[pathIndex] !== undefined;

            const tokensHere = tokens.filter(
              (t) => typeof t.position === "number" && t.position === pathIndex
            );

            const canMoveHere = legalMoves.some((m) => m.destination === pathIndex);

            return (
              <div
                key={`${r}-${c}`}
                style={{
                  background: isPath ? (isSafe ? "#f7e6aa" : "#f9f6e8") : "#e2e8f0",
                  border: "1px solid #d6d0b8",
                  display: "grid",
                  placeItems: "center",
                  position: "relative",
                }}
              >
                {tokensHere.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => {
                      if (canMoveHere) {
                        const move = legalMoves.find((m) => m.tokenId === t.id);
                        if (move) onMoveToken(t.id, move.destination);
                      }
                    }}
                    style={{
                      width: "78%",
                      height: "78%",
                      borderRadius: "40% 40% 48% 48%",
                      background: `linear-gradient(145deg, #fff, ${COLORS[t.color]})`,
                      boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
                      cursor: canMoveHere ? "pointer" : "default",
                      outline: canMoveHere ? "2px solid #facc15" : "none",
                    }}
                  />
                ))}
                {isSafe && tokensHere.length === 0 && (
                  <span style={{ fontSize: 11 }}>⭐</span>
                )}
                {isAeroJump && tokensHere.length === 0 && (
                  <span style={{ fontSize: 12, color: "#f97316" }}>⚡</span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

const aeroStyles: Record<string, React.CSSProperties> = {
  boardWrap: {
    width: "100%",
    maxWidth: 380,
    margin: "0 auto",
    aspectRatio: "1",
  },
  board: {
    width: "100%",
    height: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(15, 1fr)",
    gridTemplateRows: "repeat(15, 1fr)",
    border: "6px solid #b8925a",
    borderRadius: 16,
    overflow: "hidden",
    background: "#f1e9d0",
  },
};