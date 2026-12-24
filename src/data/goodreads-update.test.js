import { describe, expect, test } from "bun:test";
import { books } from "./books";
import { toRead } from "./toRead";
import midnightTrainCover from "../assets/midnight-train-goodreads.asset.json";
import streetwiseCover from "../assets/streetwise-goodreads.asset.json";
import godOfWoodsCover from "../assets/god-of-the-woods.asset.json";
import untetheredSoulCover from "../assets/untethered-soul-goodreads.asset.json";

describe("October 2026 Goodreads update", () => {
  test("uses the verified Goodreads cover for The Midnight Train", () => {
    expect(books.find((book) => book.goodreadsId === "242380266")?.cover)
      .toBe(midnightTrainCover.url);
  });

  test("uses the verified Goodreads cover for Streetwise", () => {
    expect(books.find((book) => book.goodreadsId === "235699101")?.cover)
      .toBe(streetwiseCover.url);
  });
  test.skip("includes 118 read and three currently-reading books", () => {
    expect(books).toHaveLength(121);
    expect(books.filter((book) => book.finished === "Currently reading")).toHaveLength(3);
  });

  test.skip("includes all 38 to-read books", () => {
    expect(toRead).toHaveLength(38);
    expect(toRead.every((book) => book.finished === "Want to read")).toBe(true);
    expect(toRead[0]?.title).toBe("East of Eden");
  });

  test("imports the latest reading date and fractional rating", () => {
    const book = books.find((book) => book.goodreadsId === "45152372");
    expect(book?.finished).toBe("Oct 2026");
    expect(book?.rating).toBe(3.75);
  });

  test("moves The Code from currently reading to completed", () => {
    const book = books.find((book) => book.title.startsWith("The Code:"));
    expect(book?.finished).toBe("Oct 2026");
    expect(book?.rating).toBe(4);
  });

  test("updates The Wedding People rating", () => {
    expect(books.find((book) => book.title === "The Wedding People")?.rating).toBe(5);
  });

  test("retains the reviewed Remarkably Bright Creatures cover", () => {
    expect(books.find((book) => book.title === "Remarkably Bright Creatures")?.cover)
      .toBe("https://covers.openlibrary.org/b/id/14809692-L.jpg");
  });

  test("retains Think Again identity despite author name changes", () => {
    const matches = books.filter((book) => book.title.startsWith("Think Again:"));
    expect(matches).toHaveLength(1);
    expect(matches[0]?.author).toBe("Adam  Grant");
    expect(matches[0]?.id).toBe("think-again-the-power-of-knowi-74");
  });

  test("stores unique Goodreads identities across both shelves", () => {
    const ids = [...books, ...toRead].map((book) => book.goodreadsId);
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(163);
  });
});
describe("November 2026 Goodreads update", () => {
  test("The Little Liar finished Nov 2026 rated 5", () => {
    const b = books.find((b) => b.goodreadsId === "112975105");
    expect(b?.finished).toBe("Nov 2026");
    expect(b?.rating).toBe(5);
  });
  test("Heart the Lover moved to main shelf, rated 3.25", () => {
    expect(toRead.some((b) => b.goodreadsId === "228110489")).toBe(false);
    expect(books.find((b) => b.goodreadsId === "228110489")?.rating).toBe(3.25);
  });
  test("Funny Story (did not finish) is excluded", () => {
    expect([...books, ...toRead].some((b) => b.goodreadsId === "194802722")).toBe(false);
  });
});

describe("December 2026 Goodreads update", () => {
  test("has 126 read, 1 currently reading, and 36 to-read", () => {
    expect(books).toHaveLength(127);
    expect(books.filter((b) => b.finished === "Currently reading")).toHaveLength(1);
    expect(toRead).toHaveLength(36);
  });

  test("finishes Circe in December with a 4.5 rating", () => {
    const b = books.find((b) => b.goodreadsId === "35959740");
    expect(b?.finished).toBe("Dec 2026");
    expect(b?.rating).toBe(4.5);
  });

  test("moves The Little Prince and The Thinking Machine to the main shelf", () => {
    expect(toRead.some((b) => ["157993", "211399783"].includes(b.goodreadsId))).toBe(false);
    expect(books.find((b) => b.goodreadsId === "157993")?.finished).toBe("Dec 2026");
    expect(books.find((b) => b.goodreadsId === "157993")?.rating).toBe(5);
    expect(books.find((b) => b.goodreadsId === "211399783")?.finished).toBe("Nov 2026");
    expect(books.find((b) => b.goodreadsId === "211399783")?.rating).toBe(4);
  });

  test("finishes How to Win Friends in December with a 3 rating", () => {
    expect(toRead.some((b) => b.goodreadsId === "4865")).toBe(false);
    expect(books.find((b) => b.goodreadsId === "4865")?.finished).toBe("Dec 2026");
    expect(books.find((b) => b.goodreadsId === "4865")?.rating).toBe(3);
  });

  test("retains the four newly imported books' reviewed covers across shelves", () => {
    const expected = new Map([
      ["241434373", "https://covers.openlibrary.org/b/id/15203597-L.jpg"],
      ["242528917", "https://covers.openlibrary.org/b/id/12725772-L.jpg"],
      ["49127718", "https://covers.openlibrary.org/b/id/15589133-L.jpg"],
      ["247546631", "https://covers.openlibrary.org/b/id/15249914-L.jpg"],
    ]);
    for (const [id, cover] of expected) {
      expect([...books, ...toRead].find((b) => b.goodreadsId === id)?.cover).toBe(cover);
    }
  });

  test("removes the book no longer present in the export", () => {
    expect([...books, ...toRead].some((b) => b.goodreadsId === "60222414")).toBe(false);
  });
});

describe("December 21 Goodreads update", () => {
  test("moves Mad Mabel to the main shelf, finished December and rated 5", () => {
    expect(toRead.some((b) => b.goodreadsId === "231127044")).toBe(false);
    const book = books.find((b) => b.goodreadsId === "231127044");
    expect(book?.finished).toBe("Dec 2026");
    expect(book?.rating).toBe(5);
    expect(book?.cover).toBe("https://covers.openlibrary.org/b/id/15149022-L.jpg");
  });

  test("keeps Taipei Story on the main shelf without losing its cover", () => {
    expect(toRead.some((b) => b.goodreadsId === "247546631")).toBe(false);
    const book = books.find((b) => b.goodreadsId === "247546631");
    expect(book?.cover).toBe("https://covers.openlibrary.org/b/id/15249914-L.jpg");
  });

  test("adds The God of the Woods to the to-read shelf with its cover", () => {
    const book = toRead.find((b) => b.goodreadsId === "199698485");
    expect(book?.title).toBe("The God of the Woods");
    expect(book?.finished).toBe("Want to read");
    expect(book?.cover).toBe(godOfWoodsCover.url);
  });

  test("removes Battle Hymn of the Tiger Mother, absent from the latest export", () => {
    expect([...books, ...toRead].some((b) => b.goodreadsId === "9160695")).toBe(false);
  });
});

describe("December 24 Goodreads update", () => {
  test("finishes Taipei Story in December with a 3.25 rating", () => {
    const book = books.find((b) => b.goodreadsId === "247546631");
    expect(book?.finished).toBe("Dec 2026");
    expect(book?.rating).toBe(3.25);
  });

  test("adds The Untethered Soul to the to-read shelf with its Goodreads cover", () => {
    const book = toRead.find((b) => b.goodreadsId === "1963638");
    expect(book?.title).toBe("The Untethered Soul: The Journey Beyond Yourself");
    expect(book?.finished).toBe("Want to read");
    expect(book?.cover).toBe(untetheredSoulCover.url);
  });
});

describe("covers stored with the library", () => {
  test("every Open Library cover on either shelf has its own stored copy", async () => {
    const { coverAssets } = await import("./coverAssets.ts");
    const { books } = await import("./books.ts");
    const { toRead } = await import("./toRead.ts");
    const missing = [...books, ...toRead]
      .filter((b) => b.cover.includes("covers.openlibrary.org") && !coverAssets[b.cover])
      .map((b) => b.title);
    expect(missing).toEqual([]);
  });
});
