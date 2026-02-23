import { Node, Edge } from '@xyflow/react';

export const initialNodes = [
  // --- Existing nodes ---
  {
    id: "1",
    position: { x: 200, y: 100 },
    data: { type: "COMPANY", name: "The Base" },
    type: "selectorNode"
  },
  {
    id: "2",
    position: { x: 500, y: 100 },
    data: { type: "PERSON", name: "Rinaldo Nazzaro" },
    type: "selectorNode"
  },
  {
    id: "3",
    position: { x: 800, y: 50 },
    data: { type: "ALIAS", name: "Norman Spear" },
    type: "selectorNode"
  },
  {
    id: "4",
    position: { x: 800, y: 150 },
    data: { type: "ALIAS", name: "Roman Wolf" },
    type: "selectorNode"
  },
  {
    id: "5",
    position: { x: 200, y: 300 },
    data: { type: "COMPANY", name: "Lads Society" },
    type: "selectorNode"
  },
  {
    id: "6",
    position: { x: 200, y: 500 },
    data: { type: "COMPANY", name: "United Patriots Front" },
    type: "selectorNode"
  },
  {
    id: "7",
    position: { x: 500, y: 300 },
    data: { type: "COMPANY", name: "SWAN" },
    type: "selectorNode"
  },
  {
    id: "8",
    position: { x: 800, y: 300 },
    data: { type: "PERSON", name: "David Donis" },
    type: "selectorNode"
  },
  {
    id: "9",
    position: { x: 500, y: 500 },
    data: { type: "PERSON", name: "Dean Smith" },
    type: "selectorNode"
  },
  {
    id: "10",
    position: { x: 800, y: 500 },
    data: { type: "COMPANY", name: "Pauline Hanson’s One Nation" },
    type: "selectorNode"
  },
  {
    id: "11",
    position: { x: 200, y: 700 },
    data: { type: "ALIAS", name: "Volkskrieger" },
    type: "selectorNode"
  },
  {
    id: "12",
    position: { x: 500, y: 700 },
    data: { type: "ALIAS", name: "AdvocateCannibalism" },
    type: "selectorNode"
  },
  {
    id: "13",
    position: { x: 200, y: 900 },
    data: { type: "INVESTIGATION", name: "ASIO" },
    type: "selectorNode"
  },
  {
    id: "14",
    position: { x: 500, y: 900 },
    data: { type: "INVESTIGATION", name: "AFP" },
    type: "selectorNode"
  },
  {
    id: "15",
    position: { x: 800, y: 900 },
    data: { type: "INVESTIGATION", name: "FBI" },
    type: "selectorNode"
  },
  {
    id: "16",
    position: { x: 1100, y: 100 },
    data: { type: "LOCATION", name: "Russia" },
    type: "selectorNode"
  },
  {
    id: "17",
    position: { x: 1100, y: 300 },
    data: { type: "LOCATION", name: "Perth" },
    type: "selectorNode"
  },
  {
    id: "18",
    position: { x: 1100, y: 500 },
    data: { type: "LOCATION", name: "Canberra" },
    type: "selectorNode"
  },

  // --- Newly added nodes from news articles ---
  { id: "19", position: { x: 1300, y: 100 }, data: { type: "LOCATION", name: "St Petersburg Apartment" }, type: "selectorNode" },
  { id: "20", position: { x: 1300, y: 150 }, data: { type: "LOCATION", name: "New Jersey Property" }, type: "selectorNode" },
  { id: "21", position: { x: 1300, y: 200 }, data: { type: "COMPANY", name: "Omega Solutions (NYC)" }, type: "selectorNode" },
  { id: "22", position: { x: 1300, y: 250 }, data: { type: "COMPANY", name: "Base Global (WA Land)" }, type: "selectorNode" },

  // Georgia Cell
  { id: "23", position: { x: 1300, y: 300 }, data: { type: "PERSON", name: "Luke Austin Lane" }, type: "selectorNode" },
  { id: "24", position: { x: 1450, y: 300 }, data: { type: "PERSON", name: "Michael Helterbrand" }, type: "selectorNode" },
  { id: "25", position: { x: 1600, y: 300 }, data: { type: "PERSON", name: "Jacob Kaderli" }, type: "selectorNode" },
  { id: "26", position: { x: 1750, y: 300 }, data: { type: "PERSON", name: "Patrik Mathews" }, type: "selectorNode" },

  // Targets
  { id: "27", position: { x: 1300, y: 400 }, data: { type: "VICTIM", name: "Antifa Couple" }, type: "selectorNode" },
  { id: "28", position: { x: 1450, y: 400 }, data: { type: "VICTIM", name: "Children of Target" }, type: "selectorNode" },

  // Events
  { id: "29", position: { x: 1600, y: 400 }, data: { type: "DOCUMENT", name: "Georgia Murder Plot (2020)" }, type: "selectorNode" },
  { id: "30", position: { x: 1750, y: 400 }, data: { type: "DOCUMENT", name: "Training Camp (Silver Creek, GA)" }, type: "selectorNode" },
  { id: "31", position: { x: 1900, y: 400 }, data: { type: "DOCUMENT", name: "FBI Arrests (Jan 2020)" }, type: "selectorNode" },

  // Propaganda & ideology
  { id: "32", position: { x: 1300, y: 500 }, data: { type: "DOCUMENT", name: "National Action (UK group)" }, type: "selectorNode" },
  { id: "33", position: { x: 1450, y: 500 }, data: { type: "DOCUMENT", name: "Praise for Al-Qaeda" }, type: "selectorNode" },
  { id: "34", position: { x: 1600, y: 500 }, data: { type: "DOCUMENT", name: "Putin T-shirt Propaganda" }, type: "selectorNode" },
  { id: "35", position: { x: 1750, y: 500 }, data: { type: "DOCUMENT", name: "Neo-Nazi Flag Photos" }, type: "selectorNode" },

  // Extra law enforcement
  { id: "36", position: { x: 1300, y: 600 }, data: { type: "INVESTIGATION", name: "Floyd County Police (GA)" }, type: "selectorNode" },

  // Media
  { id: "37", position: { x: 1450, y: 600 }, data: { type: "MEDIA", name: "VICE News" }, type: "selectorNode" },
  { id: "38", position: { x: 1600, y: 600 }, data: { type: "MEDIA", name: "BBC News" }, type: "selectorNode" },
  { id: "39", position: { x: 1750, y: 600 }, data: { type: "MEDIA", name: "Guardian" }, type: "selectorNode" }
] as Node[];

export const initialEdges = [
  // --- Existing edges ---
  { id: "e1-2", source: "1", target: "2", label: "founded_by" },
  { id: "e2-3", source: "2", target: "3", label: "alias" },
  { id: "e2-4", source: "2", target: "4", label: "alias" },
  { id: "e1-5", source: "1", target: "5", label: "targeted_recruits_from" },
  { id: "e5-6", source: "5", target: "6", label: "founded_by_former_members" },
  { id: "e1-7", source: "1", target: "7", label: "targeted_recruits_from" },
  { id: "e7-8", source: "7", target: "8", label: "run_by" },
  { id: "e9-10", source: "9", target: "10", label: "former_member" },
  { id: "e9-1", source: "9", target: "1", label: "attempted_to_join" },
  { id: "e1-11", source: "1", target: "11", label: "australian_recruiter" },
  { id: "e1-12", source: "1", target: "12", label: "australian_applicant" },
  { id: "e1-13", source: "1", target: "13", label: "monitored_by" },
  { id: "e1-14", source: "1", target: "14", label: "investigated_by" },
  { id: "e1-15", source: "1", target: "15", label: "infiltrated_by" },
  { id: "e2-16", source: "2", target: "16", label: "resides_in" },
  { id: "e12-17", source: "12", target: "17", label: "resides_in" },
  { id: "eUnidentified-18", source: "1", target: "18", label: "australian_applicant_resides_in" },

  // --- New edges ---
  { id: "e2-19", source: "2", target: "19", label: "resides_in" },
  { id: "e2-20", source: "2", target: "20", label: "owns_property" },
  { id: "e2-21", source: "2", target: "21", label: "founded" },
  { id: "e2-22", source: "2", target: "22", label: "linked_to" },

  // Georgia Cell
  { id: "e23-29", source: "23", target: "29", label: "plotted" },
  { id: "e24-29", source: "24", target: "29", label: "plotted" },
  { id: "e25-29", source: "25", target: "29", label: "plotted" },
  { id: "e26-29", source: "26", target: "29", label: "involved_in" },

  // Targets
  { id: "e29-27", source: "29", target: "27", label: "targeted" },
  { id: "e29-28", source: "29", target: "28", label: "discussed_targeting" },

  // Training
  { id: "e23-30", source: "23", target: "30", label: "trained_at" },
  { id: "e26-30", source: "26", target: "30", label: "trained_at" },

  // Law enforcement
  { id: "e29-15", source: "29", target: "15", label: "investigated_by" },
  { id: "e31-15", source: "31", target: "15", label: "arrests_by" },
  { id: "e31-36", source: "31", target: "36", label: "supported_by" },

  // Propaganda / ideology
  { id: "e2-32", source: "2", target: "32", label: "shared_media_from" },
  { id: "e2-33", source: "2", target: "33", label: "praised" },
  { id: "e2-34", source: "2", target: "34", label: "propaganda" },
  { id: "e2-35", source: "2", target: "35", label: "distributed" },

  // Media
  { id: "e2-37", source: "2", target: "37", label: "exposed_by" },
  { id: "e2-38", source: "2", target: "38", label: "investigated_by" },
  { id: "e2-39", source: "2", target: "39", label: "named_by" },
  { id: "e29-37", source: "29", target: "37", label: "reported_by" },
  { id: "e29-38", source: "29", target: "38", label: "reported_by" }
] as Edge[];
