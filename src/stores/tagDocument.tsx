import { create } from 'zustand';
import { SAMPLE_TEXT, TEST_ENTITES, TEST_RELATIONSHIP, TEST_TITLE, TEST_AUTHOR, TEST_CREATED_TIME } from "../data/sampleText";

export type DocumentState = {
  title: string;
  ID: string;
  author: string;
  createdDate: string;
  text: string;
  entities: Object;
  relationships: Object;
};

const useDocumentStore = create<DocumentState>((set, get) => ({
  title: TEST_TITLE,
  setTitle: (title: string) => {
    set({ title });
  },
  ID:'',
  setdocumentID: (ID: string) => {
    set({ ID });
  },
  author: TEST_AUTHOR,
  setAuthor: (author: string) => {
    set({ author });
  },
  createdDate: TEST_CREATED_TIME,
  setCreatedDate: (createdDate: string) => {
    set({ createdDate });
  },
  text:SAMPLE_TEXT,
  setText: ( text: string ) => {
    set({ text });
  },
  entities: TEST_ENTITES,
  setEntities: ( entities: Object ) => {
    set({ entities });
  },
  relationships: TEST_RELATIONSHIP,
  setRelationships: ( relationships: Object ) => {
    set({ relationships });
  },
}));

export default useDocumentStore;
