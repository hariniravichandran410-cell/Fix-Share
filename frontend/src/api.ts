import type { Solution } from "./types";

const API_BASE = "http://localhost:5000/api";

export interface ApiItem {
  id: number;
  title: string;
  category: string;
  subcategory: string;
  steps: string;
  author: string;
  created_at: string;
}

export function mapApiItemToSolution(item: ApiItem): Solution {
  const parsedSteps = item.steps
    ? item.steps
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return {
    id: String(item.id),
    category: item.category || "Tech",
    subcategory: item.subcategory || "Computers",
    authorId: `api-${item.author || "member"}`,
    authorName: item.author || "Community Member",
    createdAt: item.created_at ? item.created_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
    title: item.title,
    description: parsedSteps[0] || item.title,
    steps: parsedSteps.length > 0 ? parsedSteps : [item.title],
    tags: [item.category, item.subcategory].filter(Boolean),
    workedCount: 0,
    notWorkedCount: 0,
    userVotes: {},
    translations: {}
  };
}

export async function fetchItems(): Promise<Solution[]> {
  const res = await fetch(`${API_BASE}/items`);
  if (!res.ok) {
    throw new Error(`Failed to fetch items: ${res.status}`);
  }
  const data: ApiItem[] = await res.json();
  return data.map(mapApiItemToSolution);
}

export async function createItem(payload: {
  title: string;
  category: string;
  subcategory: string;
  steps: string[];
  author: string;
}): Promise<Solution> {
  const res = await fetch(`${API_BASE}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: payload.title,
      category: payload.category,
      subcategory: payload.subcategory,
      steps: payload.steps.join("\n"),
      author: payload.author
    })
  });
  if (!res.ok) {
    throw new Error(`Failed to create item: ${res.status}`);
  }
  const created: ApiItem = await res.json();
  return mapApiItemToSolution(created);
}

export async function deleteItem(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/items/${id}`, {
    method: "DELETE"
  });
  if (!res.ok) {
    throw new Error(`Failed to delete item: ${res.status}`);
  }
}
