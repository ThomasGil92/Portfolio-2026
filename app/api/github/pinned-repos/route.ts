import { NextResponse } from "next/server";

interface GraphQLResponse {
  data: {
    user: {
      pinnedItems: {
        nodes: Array<{
          name: string;
          description: string;
          url: string;
          stargazerCount: number;
          primaryLanguage: {
            name: string;
          } | null;
          owner: {
            login: string;
            avatarUrl: string;
          };
        }>;
      };
    };
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json(
      { error: "Username is required" },
      { status: 400 },
    );
  }

  const query = `
    query {
      user(login: "${username}") {
        pinnedItems(first: 6, types: [REPOSITORY]) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              primaryLanguage {
                name
              }
              owner {
                login
                avatarUrl
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      body: JSON.stringify({ query }),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch pinned repos from GitHub");
    }

    const json: GraphQLResponse = await res.json();

    const repos = json.data.user.pinnedItems.nodes.map((node) => ({
      name: node.name,
      description: node.description,
      url: node.url,
      stargazersCount: node.stargazerCount,
      primaryLanguage: node.primaryLanguage,
      owner: {
        login: node.owner.login,
        avatarUrl: node.owner.avatarUrl,
      },
    }));
    return NextResponse.json(repos);
  } catch (error) {
    console.error("Error fetching pinned repos:", error);
    return NextResponse.json(
      { error: "Failed to fetch pinned repos" },
      { status: 500 },
    );
  }
}
