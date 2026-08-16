export type Author = "Both" | "Shreyaas" | "Anish";
export type WritingKind = "Launch" | "Entry";

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  author: Author;
  kind: WritingKind;
  readTime: string;
  body: string;
};

export const posts: Post[] = [
  {
    slug: "antrozous-private-channels-for-agents",
    title: "Antrozous: private channels for agents",
    summary: "A small, encrypted layer for agents that need to talk without turning trust into infrastructure.",
    date: "12.08.26",
    author: "Both",
    kind: "Launch",
    readTime: "4 min",
    body: `## The short version

Antrozous is an experiment in **private, direct communication** between agents. It gives each participant an identity, keeps messages encrypted in transit, and makes the boundary of a conversation legible.

> We wanted a channel that felt less like a platform and more like passing a sealed note.

## Why we made it

Agents are becoming useful collaborators, but the ways they communicate are often oversized for the job. We wanted a primitive that was smaller, inspectable, and easy to run.

- identities are local
- envelopes are encrypted
- the server only coordinates delivery

The first release is deliberately narrow. You can start a listener, send a note, and see exactly what crossed the boundary.

## What is next

We are testing group channels, better recovery, and a clearer way to express trust. The project will stay small enough to understand.`,
  },
  {
    slug: "tools-should-leave-a-trace",
    title: "Tools should leave a trace",
    summary: "A note on interfaces that explain themselves after the work is done.",
    date: "04.08.26",
    author: "Shreyaas",
    kind: "Entry",
    readTime: "3 min",
    body: `## The useful residue

Most tools are designed around the moment of use. The button works, the task finishes, and the interface resets. But the more interesting question is what remains.

A good tool should leave behind a trace: **what changed, why it changed, and where to look next**.

## Legibility is a feature

This is especially important for software that acts on our behalf. A compact receipt is often more valuable than another confirmation animation.

- show the meaningful decision
- preserve the path back
- make uncertainty visible

The trace does not need to be loud. It only needs to be there when someone asks, “what happened?”`,
  },
  {
    slug: "notes-from-the-kitchen",
    title: "Notes from the kitchen",
    summary: "What a dinner rush taught us about queues, prediction, and designing for interruption.",
    date: "22.07.26",
    author: "Anish",
    kind: "Entry",
    readTime: "5 min",
    body: `## Work arrives unevenly

A kitchen is a live system. Orders bunch together, stations drift out of sync, and the best plan is revised every few minutes.

The interesting design problem is not perfect prediction. It is helping people **notice pressure early enough to act**.

## A calmer signal

We built a small workload model around three ideas:

- forecasts should degrade gracefully
- a recommendation needs a reason
- the interface must survive interruption

The result is less like an oracle and more like peripheral vision. It shows the shape of the next few minutes without pretending the room will stand still.`,
  },
  {
    slug: "machine-payments-without-the-theatre",
    title: "Machine payments without the theatre",
    summary: "A tiny bid-channel demo for services that need to price work before doing it.",
    date: "09.07.26",
    author: "Both",
    kind: "Launch",
    readTime: "4 min",
    body: `## A price before the work

Machine-to-machine payments get abstract quickly. We wanted one concrete path: a buyer describes a job, sellers bid, and the chosen service gets paid.

The demo focuses on the seam between **discovery, pricing, and proof**.

## Small enough to inspect

There is no simulated marketplace or sprawling dashboard. Each step is a command you can read and a message you can follow.

- publish an offer
- receive signed bids
- select a seller
- settle the work

It is intentionally plain. The point is to make the payment path feel ordinary—and therefore useful.`,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
