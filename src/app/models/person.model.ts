export interface Person {
  id: string;
  name: string;
  born?: string;
  died?: string;
  title?: string;
  fatherId?: string;
  motherId?: string;
  spousesIds?: string[];
  childrenIds?: string[];
  dragon?: string;
  description?: string;
  image?: string;
  rei?: boolean;
}