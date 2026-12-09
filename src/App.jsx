
import { useEffect, useRef, useState } from "react";
import GameScene from "./GameScene";
import { createGameSocket } from "./services/socket";

const API_URL =
  import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

function App() {
  const [mode, setMode] = useState("join");
  const [teamName, setTeamName] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [matchId, setMatchId] = useState("");

  const [token, setToken] = useState("");
  const [playerId, setPlayerId] = useState("");
  const [teamInfo, setTeamInfo] = useState(null);

  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const socketRef = useRef(null);

  useEffect(() => {
    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  const handleTeamAuthentication = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const endpoint =
        mode === "create" ? "/api/teams/create" : "/api/teams/join";

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          teamName,
          password,
          nickname,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Team authentication failed.");
      }

      const sessionToken =
        data.token || data.data?.token;

      if (!sessionToken) {
        throw new Error("Backend did not return a session token.");
      }

      let currentPlayerId =
        data.player?.playerId ||
        data.playerId ||
        data.data?.player?.playerId;

      let currentTeam =
        data.team || data.data?.team || null;

      // Retrieve player information if the authentication
      // response only contains the token.
      if (!currentPlayerId) {
        const meResponse = await fetch(`${API_URL}/api/teams/me`, {
          headers: {
            Authorization: `Bearer ${sessionToken}`,
          },
        });

        const meData = await meResponse.json();

        if (!meResponse.ok) {
          throw new Error(
            meData.message || "Could not retrieve your player details."
          );
        }

        currentPlayerId =
          meData.player?.playerId ||
          meData.data?.player?.playerId;

        currentTeam =
          meData.team ||
          meData.data?.team ||
          currentTeam;
      }

      if (!currentPlayerId) {
        throw new Error(
          "Player ID was not returned. Please check the backend response."
        );
      }

      setToken(sessionToken);
      setPlayerId(currentPlayerId);
      setTeamInfo(currentTeam || { name: teamName });

      sessionStorage.setItem("gameToken", sessionToken);
      sessionStorage.setItem("playerId", currentPlayerId);

      setMessage(
        `Welcome, ${nickname}! Your team session is ready.`
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEnterMatch = () => {
    if (!token || !playerId || !matchId.trim()) {
      setError("Please enter a valid match ID.");
      return;
    }

    setError("");
    setMessage("Connecting to the game server...");
    setLoading(true);

    const newSocket = createGameSocket(token, matchId.trim());

    newSocket.once("connect", () => {
      socketRef.current?.disconnect();
      socketRef.current = newSocket;

      setSocket(newSocket);
      setLoading(false);
      setMessage("");
    });

    newSocket.once("connect_error", (err) => {
      newSocket.disconnect();
      setLoading(false);
      setError(err.message || "Could not connect to the match.");
      setMessage("");
    });

    newSocket.connect();
  };

  const handleExitGame = () => {
    socketRef.current?.disconnect();
    socketRef.current = null;

    setSocket(null);
    setMessage("You disconnected from the match.");
  };

  if (socket?.connected) {
    return (
      <div className="relative h-screen w-screen">
        <GameScene socket={socket} playerId={playerId} />

        <div className="absolute left-5 top-5 z-10 rounded-xl bg-slate-950/90 px-5 py-4 text-white shadow-xl">
          <h1 className="text-xl font-bold text-blue-400">
            RCPIT BATTLE ARENA
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Team: {teamInfo?.name || teamName}
          </p>
          <p className="text-sm text-slate-300">
            Player: {nickname}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            WASD - Move | Mouse - Camera | Space - Jump
          </p>
          <button
            onClick={handleExitGame}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700"
          >
            Exit Match
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-7 shadow-2xl">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-extrabold tracking-wide text-blue-400">
            RCPIT BATTLE ARENA
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Enter the campus. Play as a team.
          </p>
        </div>

        {!token ? (
          <>
            <div className="mb-6 grid grid-cols-2 rounded-lg bg-slate-800 p-1">
              <button
                onClick={() => {
                  setMode("join");
                  setError("");
                }}
                className={`rounded-md py-2 text-sm font-semibold ${
                  mode === "join"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400"
                }`}
              >
                Join Team
              </button>

              <button
                onClick={() => {
                  setMode("create");
                  setError("");
                }}
                className={`rounded-md py-2 text-sm font-semibold ${
                  mode === "create"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400"
                }`}
              >
                Create Team
              </button>
            </div>

            <form
              onSubmit={handleTeamAuthentication}
              className="space-y-4"
            >
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Team Name
                </label>
                <input
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter team name"
                  required
                  minLength={3}
                  maxLength={24}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Shared Team Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter team password"
                  required
                  minLength={6}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Your Player Nickname
                </label>
                <input
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Enter your nickname"
                  required
                  minLength={2}
                  maxLength={16}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 py-3 font-bold transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : mode === "create"
                    ? "Create Team"
                    : "Join Team"}
              </button>
            </form>
          </>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-green-800 bg-green-950/40 p-4">
              <p className="font-semibold text-green-400">
                Team session ready
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Team: {teamInfo?.name || teamName}
              </p>
              <p className="text-sm text-slate-300">
                Player: {nickname}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Live Match ID
              </label>
              <input
                value={matchId}
                onChange={(e) => setMatchId(e.target.value)}
                placeholder="Paste match ID from organizer"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <button
              onClick={handleEnterMatch}
              disabled={loading || !matchId.trim()}
              className="w-full rounded-lg bg-green-600 py-3 font-bold hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Connecting..." : "Enter Campus"}
            </button>

            <button
              onClick={() => {
                setToken("");
                setPlayerId("");
                setTeamInfo(null);
                setPassword("");
                sessionStorage.removeItem("gameToken");
                sessionStorage.removeItem("playerId");
                setMessage("");
                setError("");
              }}
              className="w-full rounded-lg border border-slate-700 py-2 text-sm text-slate-300 hover:bg-slate-800"
            >
              Back to Team Login
            </button>
          </div>
        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-950/60 p-3 text-sm text-red-300">
            {error}
          </p>
        )}

        {message && (
          <p className="mt-4 rounded-lg bg-blue-950/60 p-3 text-sm text-blue-300">
            {message}
          </p>
        )}

        <p className="mt-7 text-center text-xs text-slate-500">
          RCPIT Multiplayer Campus Experience
        </p>
      </div>
    </div>
  );
}

export default App;
