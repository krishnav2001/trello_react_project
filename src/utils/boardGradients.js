export const BOARD_GRADIENTS = [
  {
    id: "ocean-blue",
    label: "Ocean Blue",
    trelloColor: "blue",
    gradient: "linear-gradient(135deg, #0052cc 0%, #00b8d9 100%)",
  },
  {
    id: "sunset-amber",
    label: "Sunset Amber",
    trelloColor: "orange",
    gradient: "linear-gradient(135deg, #ff512f 0%, #f09819 100%)",
  },
  {
    id: "emerald-mint",
    label: "Emerald Mint",
    trelloColor: "green",
    gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
  },
  {
    id: "royal-violet",
    label: "Royal Violet",
    trelloColor: "purple",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: "berry-rose",
    label: "Berry Rose",
    trelloColor: "pink",
    gradient: "linear-gradient(135deg, #ec008c 0%, #fc6767 100%)",
  },
  {
    id: "crimson-flame",
    label: "Crimson Flame",
    trelloColor: "red",
    gradient: "linear-gradient(135deg, #cb2d3e 0%, #ef473a 100%)",
  },
  {
    id: "midnight-slate",
    label: "Midnight Slate",
    trelloColor: "sky",
    gradient: "linear-gradient(135deg, #2b5876 0%, #4e4376 100%)",
  },
  {
    id: "graphite-mist",
    label: "Graphite Mist",
    trelloColor: "lime",
    gradient: "linear-gradient(135deg, #434343 0%, #000000 100%)",
  },
];

const STORAGE_KEY = "trello_board_gradients_v1";

export function getSavedGradients() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function saveBoardGradient(boardId, gradient) {
  const current = getSavedGradients();
  current[boardId] = gradient;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}

export function resolveBoardGradient(board, savedMap = getSavedGradients()) {
  if (board?.id && savedMap[board.id]) {
    return savedMap[board.id];
  }
  const matched = BOARD_GRADIENTS.find(
    (g) => g.trelloColor === board?.prefs?.backgroundColor,
  );
  return matched ? matched.gradient : BOARD_GRADIENTS[0].gradient;
}
